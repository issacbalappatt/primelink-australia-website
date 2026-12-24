/**
 * Home page stage: a packaged HVAC unit that opens as the visitor scrolls,
 * then lets them zoom to one group of parts and add parts to a request.
 *
 * The images are pre-rendered frames, so no 3D engine runs in the browser.
 * With reduced motion, data saving or no JavaScript, the page keeps the
 * static layout: the closed unit, then the open unit with links.
 */
interface Group { slug: string; crop: [number, number, number, number]; label: [number, number]; to: [number, number] }
interface Rect { s: number; x: number; y: number }

const FW = 1600;
const FH = 900;
// Unit outline in the closed and open frames, as shares of the frame.
const CLOSED = { cx: 0.7075, cy: 0.5275, w: 0.515, h: 0.605 };
const OPEN = { cx: 0.501, cy: 0.503, w: 0.858, h: 0.775 };

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const ease = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2);

export function initStage(root: HTMLElement) {
  const canvas = root.querySelector<HTMLCanvasElement>('canvas')!;
  const ctx = canvas.getContext('2d', { alpha: false });
  const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  if (!ctx || saver || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const groups: Group[] = JSON.parse(root.dataset.groups!);
  const total = Number(root.dataset.frames);
  const track = root.querySelector<HTMLElement>('.stage-track')!;
  const stick = root.querySelector<HTMLElement>('.stage-stick')!;
  const media = root.querySelector<HTMLElement>('.stage-media')!;
  const poster = root.querySelector<HTMLImageElement>('.stage-closed img')!;
  const labels = Array.from(root.querySelectorAll<HTMLAnchorElement>('[data-group]'));
  const lines = Array.from(root.querySelectorAll<SVGLineElement>('.stage-lines line'));
  const dots = Array.from(root.querySelectorAll<SVGCircleElement>('.stage-lines circle'));
  const panels = Array.from(root.querySelectorAll<HTMLElement>('[data-panel]'));
  const marks = Array.from(root.querySelectorAll<HTMLElement>('[data-marks]'));
  const pins = Array.from(root.querySelectorAll<HTMLElement>('[data-pin]'));
  /** Labels in each close-up: wanted place as a share of the close-up, the label and its line. */
  const notes = marks.map((m) => {
    const ends = Array.from(m.querySelectorAll('line'));
    return Array.from(m.querySelectorAll<HTMLElement>('.mark')).map((el, i) => ({ el, line: ends[i], x: parseFloat(el.style.left) / 100 }));
  });
  const phone = matchMedia('(max-width: 899px)');

  root.classList.add('is-live');

  // ---- images
  const dir = () => (phone.matches ? '1120' : '1600');
  const last = total - 1;
  // The cover lifts fast, so the start uses every frame. After that every second frame is enough:
  // neighbours are blended while the page moves.
  const keys = Array.from({ length: last + 1 }, (_, i) => i).filter((i) => i <= 16 || i % 2 === 0 || i === last);
  const frames: (HTMLImageElement | undefined)[] = new Array(total);
  const load = (src: string) =>
    new Promise<HTMLImageElement>((ok, no) => {
      const im = new Image();
      im.decoding = 'async';
      im.onload = () => ok(im);
      im.onerror = no;
      im.src = src;
    });
  let started = false;
  const loadFrames = async () => {
    if (started) return;
    started = true;
    // First and last, then halves, so every scroll position soon has a near frame.
    const order = [0, last];
    for (let gap = keys.length; gap >= 1; gap = Math.floor(gap / 2)) {
      for (let i = 0; i < keys.length; i += gap) if (!order.includes(keys[i])) order.push(keys[i]);
    }
    let next = 0;
    const worker = async () => {
      while (next < order.length) {
        const i = order[next++];
        try {
          frames[i] = await load(`/img/unit/seq/${dir()}/${String(i).padStart(3, '0')}.webp`);
          dirty = true;
          wake();
        } catch {
          /* a missing frame is covered by its neighbours */
        }
      }
    };
    await Promise.all([worker(), worker(), worker(), worker()]);
  };
  // The poster has a srcset, and then its natural size is not its pixel size. Draw a plain copy
  // of the file that the browser chose. It comes from the cache.
  let closedImage: HTMLImageElement | undefined;
  const loadClosed = () => {
    load(poster.currentSrc || poster.src).then((im) => {
      closedImage = im;
      dirty = true;
      wake();
    }).catch(() => {});
  };
  let openImage: HTMLImageElement | undefined;
  let openAsked = false;
  const loadOpen = () => {
    if (openAsked) return;
    openAsked = true;
    load(`/img/unit/open-${phone.matches ? 1600 : 2880}.webp`).then((im) => {
      openImage = im;
      dirty = true;
      wake();
    }).catch(() => {});
  };
  const crops: Record<string, HTMLImageElement> = {};

  // ---- layout
  let W = 0;
  let H = 0;
  let panelW = 0;
  let labelW: number[] = labels.map(() => 0);
  const measure = () => {
    W = media.clientWidth;
    H = media.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    labelW = labels.map((l) => l.offsetWidth);
    panelW = phone.matches ? 0 : (panels[0]?.offsetWidth || 416);
    dirty = true;
  };
  const place = (o: typeof OPEN, s: number, px: number, py: number): Rect => ({ s, x: px - o.cx * FW * s, y: py - o.cy * FH * s });
  const closedRect = () => {
    const s = phone.matches
      ? Math.min((0.92 * W) / (CLOSED.w * FW), (0.92 * H) / (CLOSED.h * FH))
      : Math.min((0.49 * W) / (CLOSED.w * FW), (0.84 * H) / (CLOSED.h * FH));
    return place(CLOSED, s, phone.matches ? W / 2 : 0.735 * W, H * 0.51);
  };
  const openRect = () => {
    const s = phone.matches
      ? Math.min((0.97 * W) / (OPEN.w * FW), (0.94 * H) / (OPEN.h * FH))
      : Math.min((0.95 * W) / (OPEN.w * FW), (H - 84) / (OPEN.h * FH));
    return place(OPEN, s, W / 2, phone.matches ? H / 2 : H / 2 + 14);
  };
  const cropRect = (g: Group): Rect => {
    const [x0, y0, x1, y1] = g.crop;
    const aw = W - panelW;
    const s = Math.max(aw / ((x1 - x0) * FW), H / ((y1 - y0) * FH));
    return { s, x: panelW + aw / 2 - ((x0 + x1) / 2) * FW * s, y: H / 2 - ((y0 + y1) / 2) * FH * s };
  };
  /** Zoom between two placements about their common fixed point. */
  const between = (a: Rect, b: Rect, k: number): Rect => {
    if (Math.abs(a.s - b.s) < 1e-4) return { s: a.s, x: mix(a.x, b.x, k), y: mix(a.y, b.y, k) };
    const s = a.s * (b.s / a.s) ** k;
    const q = (s - a.s) / (b.s - a.s);
    return { s, x: mix(a.x, b.x, q), y: mix(a.y, b.y, q) };
  };

  // ---- state
  let target = 0;
  let cur = 0;
  let active = -1;
  let shown = -1;
  let zoom = 0;
  let zoomFrom = 0;
  let zoomTo = 0;
  let zoomT = 1;
  let from: Rect | null = null;
  let cropFade = 0;
  let dirty = true;
  let raf = 0;
  let before = 0;
  let rest = 0;

  const progress = () => {
    const top = parseFloat(getComputedStyle(stick).top) || 0;
    const range = track.offsetHeight - stick.offsetHeight;
    return clamp((top - track.getBoundingClientRect().top) / Math.max(1, range));
  };

  /** Frame i. The first and last frames also exist as sharp still images. */
  const frameAt = (i: number) => {
    if (i === 0 && closedImage) return closedImage;
    if (i === last && openImage) return openImage;
    return frames[i];
  };
  /** The loaded frames on both sides of position c, and how far c is between them. */
  const around = (c: number): [HTMLImageElement | undefined, HTMLImageElement | undefined, number] => {
    let lo = -1;
    let hi = -1;
    for (const k of keys) {
      if (!frameAt(k)) continue;
      if (k <= c + 0.001) lo = k;
      else if (hi < 0) hi = k;
    }
    if (lo < 0) return [hi < 0 ? undefined : frameAt(hi), undefined, 0];
    // A wide gap means the frames between are still loading: show the nearer one, not a double image.
    if (hi < 0 || hi - lo > 4) return [hi >= 0 && hi - c < c - lo ? frameAt(hi) : frameAt(lo), undefined, 0];
    return [frameAt(lo), frameAt(hi), (c - lo) / (hi - lo)];
  };

  /** The four edges of a frame, averaged to a few colours: top, bottom, left, right. */
  const strips = new WeakMap<HTMLImageElement, HTMLCanvasElement[]>();
  const edges = (im: HTMLImageElement) => {
    let set = strips.get(im);
    if (!set) {
      const iw = im.naturalWidth;
      const ih = im.naturalHeight;
      const n = Math.max(2, Math.round(ih * 0.012));
      const cut = (sx: number, sy: number, sw: number, sh: number, w: number, h: number) => {
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        c.getContext('2d')!.drawImage(im, sx, sy, sw, sh, 0, 0, w, h);
        return c;
      };
      set = [cut(0, 0, iw, n, 48, 4), cut(0, ih - n, iw, n, 48, 4), cut(0, 0, n, ih, 4, 48), cut(iw - n, 0, n, ih, 4, 48)];
      strips.set(im, set);
    }
    return set;
  };
  /** Draw a frame and carry its studio backdrop out to the edges of the canvas. */
  const paint = (im: HTMLImageElement, r: Rect, alpha: number) => {
    const w = FW * r.s;
    const h = FH * r.s;
    const right = r.x + w;
    const bottom = r.y + h;
    const [t, b, le, ri] = edges(im);
    ctx.globalAlpha = alpha;
    // The strips reach one pixel under the frame, so its soft edge never shows the canvas behind.
    if (r.x > 0) ctx.drawImage(le, 1, 0.5, 2, 47, 0, r.y, r.x + 1, h);
    if (right < W) ctx.drawImage(ri, 1, 0.5, 2, 47, right - 1, r.y, W - right + 1, h);
    const rows: [HTMLCanvasElement, number, number][] = [];
    if (r.y > 0) rows.push([t, 0, r.y + 1]);
    if (bottom < H) rows.push([b, bottom - 1, H - bottom + 1]);
    rows.forEach(([strip, y, height]) => {
      ctx.drawImage(strip, 0.5, 1, 47, 2, r.x, y, w, height);
      if (r.x > 0) ctx.drawImage(strip, 0, 1, 1, 2, 0, y, r.x + 1, height);
      if (right < W) ctx.drawImage(strip, 47, 1, 1, 2, right - 1, y, W - right + 1, height);
    });
    ctx.drawImage(im, r.x, r.y, w, h);
    ctx.globalAlpha = 1;
  };

  let rect: Rect = { s: 1, x: 0, y: 0 };
  const draw = () => {
    const k = 1 - (1 - cur / last) ** 2.6;
    let r = between(closedRect(), openRect(), k);
    if (zoom > 0 && shown >= 0) {
      const to = cropRect(groups[shown]);
      r = between(from ?? r, to, ease(zoom));
    }
    rect = r;
    const [im, next, blend] = around(cur);
    if (im) {
      paint(im, r, 1);
      if (next && blend > 0.01) paint(next, r, blend);
    }
    if (shown >= 0 && cropFade > 0) {
      const g = groups[shown];
      const c = crops[g.slug];
      if (c) {
        const [x0, y0, x1, y1] = g.crop;
        ctx.globalAlpha = cropFade;
        ctx.drawImage(c, r.x + x0 * FW * r.s, r.y + y0 * FH * r.s, (x1 - x0) * FW * r.s, (y1 - y0) * FH * r.s);
        ctx.globalAlpha = 1;
      }
    }
    if (im && !root.classList.contains('has-canvas')) root.classList.add('has-canvas');
  };

  // ---- labels follow the image
  const ready = () => cur > total - 2.2;
  const setLabels = () => {
    const on = ready() && zoom < 0.02;
    root.classList.toggle('is-open', on);
    if (!phone.matches) {
      groups.forEach((g, i) => {
        const ax = rect.x + g.label[0] * FW * rect.s;
        const ay = rect.y + g.label[1] * FH * rect.s;
        // Keep the whole label inside the window.
        const lx = Math.min(rect.x + g.to[0] * FW * rect.s, W - labelW[i] - 4);
        const ly = rect.y + g.to[1] * FH * rect.s;
        labels[i].style.transform = `translate(${lx.toFixed(1)}px, ${ly.toFixed(1)}px)`;
        lines[i].setAttribute('x1', ax.toFixed(1));
        lines[i].setAttribute('y1', ay.toFixed(1));
        lines[i].setAttribute('x2', lx.toFixed(1));
        lines[i].setAttribute('y2', ly.toFixed(1));
        dots[i].setAttribute('cx', ax.toFixed(1));
        dots[i].setAttribute('cy', ay.toFixed(1));
      });
    }
    if (phone.matches) {
      groups.forEach((g, i) => {
        pins[i].style.transform = `translate(${(rect.x + g.label[0] * FW * rect.s).toFixed(1)}px, ${(rect.y + g.label[1] * FH * rect.s).toFixed(1)}px)`;
      });
    }
    if (shown >= 0) {
      const [x0, y0, x1, y1] = groups[shown].crop;
      const m = marks[shown];
      m.style.transform = `translate(${(rect.x + x0 * FW * rect.s).toFixed(1)}px, ${(rect.y + y0 * FH * rect.s).toFixed(1)}px)`;
      const mw = (x1 - x0) * FW * rect.s;
      m.style.width = `${mw.toFixed(1)}px`;
      if (!phone.matches) {
        const left = rect.x + x0 * FW * rect.s;
        notes[shown].forEach((n) => {
          const px = Math.min(Math.max(n.x * mw, panelW - left + 26), W - left - n.el.offsetWidth);
          n.el.style.left = `${px.toFixed(1)}px`;
          n.line.setAttribute('x2', px.toFixed(1));
        });
      }
      m.style.height = `${((y1 - y0) * FH * rect.s).toFixed(1)}px`;
      m.classList.toggle('is-on', active === shown && zoom > 0.98 && cropFade > 0.5);
    }
  };

  // ---- loop: runs only while something changes
  const tick = (now: number) => {
    raf = 0;
    const dt = Math.min(0.05, (now - before) / 1000 || 0.016);
    before = now;
    let busy = false;
    if (Math.abs(target - cur) > 0.01) {
      cur += (target - cur) * (1 - Math.exp(-dt * 11));
      if (Math.abs(target - cur) <= 0.01) cur = target;
      busy = dirty = true;
    }
    if (zoomT < 1) {
      zoomT = Math.min(1, zoomT + dt / 0.85);
      zoom = mix(zoomFrom, zoomTo, zoomT);
      busy = dirty = true;
      if (zoomT === 1 && zoomTo === 0) {
        shown = -1;
        from = null;
        cropFade = 0;
      }
    }
    const want = shown >= 0 && active === shown && zoom > 0.55 && crops[groups[shown].slug] ? 1 : 0;
    if (cropFade !== want) {
      cropFade = want ? Math.min(1, cropFade + dt * 3.2) : Math.max(0, cropFade - dt * 5);
      busy = dirty = true;
    }
    if (dirty) {
      dirty = false;
      draw();
      setLabels();
    }
    if (busy || dirty) wake();
  };
  const wake = () => {
    if (!raf) raf = requestAnimationFrame(tick);
  };

  const onScroll = () => {
    const p = progress();
    if (p > 0.001) loadFrames();
    if (p > 0.45) loadOpen();
    target = clamp(p / 0.88) * last;
    // When the page stops, settle on a whole frame so the picture is sharp.
    clearTimeout(rest);
    rest = window.setTimeout(() => {
      const loaded = keys.filter((n) => frameAt(n));
      if (loaded.length) target = loaded.reduce((a, b) => (Math.abs(b - target) < Math.abs(a - target) ? b : a));
      wake();
    }, 140);
    if (active >= 0 && target < total - 3) close(false);
    wake();
  };

  // ---- opening and closing one group
  const open = (i: number, focus = true) => {
    if (!ready()) {
      toOpenView('smooth');
      const wait = () => (cur > total - 1.2 ? open(i, focus) : requestAnimationFrame(wait));
      requestAnimationFrame(wait);
      return;
    }
    const g = groups[i];
    if (!crops[g.slug]) load(`/img/unit/close/${g.slug}${phone.matches ? '-1200' : ''}.webp`).then((im) => { crops[g.slug] = im; dirty = true; wake(); }).catch(() => {});
    marks.forEach((m) => m.classList.remove('is-on'));
    cropFade = 0;
    from = active >= 0 || zoom > 0 ? { ...rect } : null;
    zoomFrom = 0;
    zoom = 0.0001;
    zoomTo = 1;
    zoomT = 0;
    active = shown = i;
    root.classList.add('is-zoomed');
    panels.forEach((p, n) => (p.hidden = n !== i));
    labels.forEach((l, n) => l.setAttribute('aria-expanded', String(n === i)));
    dirty = true;
    wake();
    if (focus) panels[i].querySelector<HTMLElement>('h3')?.focus({ preventScroll: true });
  };
  const close = (focus = true) => {
    if (active < 0) return;
    const was = active;
    active = -1;
    from = null;
    zoomFrom = zoom;
    zoomTo = 0;
    zoomT = 0;
    root.classList.remove('is-zoomed');
    labels[was].setAttribute('aria-expanded', 'false');
    panels[was].hidden = true;
    marks[was].classList.remove('is-on');
    dirty = true;
    wake();
    if (focus) labels[was].focus({ preventScroll: true });
  };
  const toOpenView = (behavior: ScrollBehavior) => {
    const range = track.offsetHeight - stick.offsetHeight;
    const top = track.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(stick).top) || 0);
    scrollTo({ top: top + range * 0.93, behavior });
  };

  labels.forEach((l, i) => {
    l.setAttribute('role', 'button');
    l.setAttribute('aria-expanded', 'false');
    l.setAttribute('aria-controls', panels[i].id);
    l.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey) return;
      e.preventDefault();
      open(i);
    });
    l.addEventListener('keydown', (e) => {
      if (e.key === ' ') {
        e.preventDefault();
        open(i);
      }
    });
    l.addEventListener('focus', () => {
      if (l.matches(':focus-visible') && !ready() && active < 0) toOpenView('auto');
    });
  });
  root.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => close()));
  root.querySelectorAll<HTMLElement>('[data-go]').forEach((b) => b.addEventListener('click', () => open(Number(b.dataset.go))));
  root.querySelectorAll('[data-see-parts]').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    loadFrames();
    loadOpen();
    toOpenView('smooth');
  }));
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && active >= 0) close();
  });

  addEventListener('scroll', onScroll, { passive: true });
  new ResizeObserver(() => {
    measure();
    onScroll();
  }).observe(media);
  if (poster.complete && poster.naturalWidth) loadClosed();
  else poster.addEventListener('load', loadClosed, { once: true });
  // Fetch the sequence once the page has settled, or as soon as the visitor scrolls.
  const later = () => ('requestIdleCallback' in window ? requestIdleCallback(loadFrames, { timeout: 2500 }) : setTimeout(loadFrames, 1200));
  if (document.readyState === 'complete') later();
  else addEventListener('load', later, { once: true });

  measure();
  onScroll();
  cur = target;
  wake();
}

/** Parts ticked in any panel, shown as one request. Works without the 3D stage. */
export function initRequest(root: HTMLElement) {
  const boxes = Array.from(root.querySelectorAll<HTMLInputElement>('input[name="line"]'));
  const tray = root.querySelector<HTMLElement>('[data-tray]')!;
  const count = tray.querySelector<HTMLElement>('[data-count]')!;
  const update = () => {
    const n = boxes.filter((b) => b.checked).length;
    tray.hidden = n === 0;
    count.textContent = n === 1 ? '1 part in your request' : `${n} parts in your request`;
  };
  boxes.forEach((b) => b.addEventListener('change', update));
  addEventListener('pageshow', update);
  update();
}
