/**
 * Home page stage: a packaged HVAC unit that opens when the visitor scrolls to it,
 * then lets them zoom to one group of parts and add parts to a request.
 *
 * The opening is a film of 2.8 seconds at 60 pictures a second, made from the 3D model.
 * Scrolling only gives the start signal, so an uneven scroll wheel cannot make the movement
 * jerk. The film starts when the whole file is in memory, so it cannot stop to load. The
 * browser plays it and moves it outside the main thread, so a busy page cannot slow it down.
 * A canvas under it draws the sharp still pictures before and after the film.
 * With reduced motion, data saving or no JavaScript, the page keeps the
 * static layout: the closed unit, then the open unit with links.
 */
interface Group { slug: string; crop: [number, number, number, number]; label: [number, number]; to: [number, number] }
interface Rect { s: number; x: number; y: number }

type Pic = ImageBitmap | HTMLImageElement | HTMLCanvasElement;

const FW = 1600;
const FH = 900;
/** Length of the film in seconds. The way back plays faster. */
const LONG = 2.8;
const BACK = 1.6;
/** Share of the pinned scroll distance that starts the opening and the closing. */
const START = { wide: [0.2, 0.1], phone: [0.05, 0.01] };
/** Best first. Each file holds the same film. */
const FILMS = [
  { file: 'av1', type: 'video/mp4; codecs="av01.0.09M.10"' },
  { file: 'hevc', type: 'video/mp4; codecs="hvc1.2.4.L123.B0"' },
  { file: 'h264', type: 'video/mp4; codecs="avc1.64002A"' },
];
/**
 * Outline of the unit at 13 moments of the film: centre x, centre y, width and height, as shares of the
 * picture. It comes from the 3D model, so the view can follow the parts and keep them in the window.
 */
const OUTLINE = [
  [0.7075, 0.5275, 0.515, 0.605], [0.7025, 0.529, 0.5116, 0.6022], [0.6948, 0.5304, 0.5097, 0.599], [0.6888, 0.5281, 0.5186, 0.6023],
  [0.6846, 0.5205, 0.5424, 0.6145], [0.6769, 0.5089, 0.5837, 0.6323], [0.6613, 0.4964, 0.6401, 0.6503], [0.6339, 0.4847, 0.7113, 0.6653],
  [0.6009, 0.4758, 0.7764, 0.6765], [0.57, 0.4733, 0.8149, 0.6961], [0.54, 0.4811, 0.8344, 0.7333], [0.5144, 0.4942, 0.8497, 0.7623],
  [0.501, 0.503, 0.858, 0.775],
];
/** Steps of the camera path over the film. */
const STEPS = 84;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const ease = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2);
const soft = (k: number) => k * k * (3 - 2 * k);

/** Load a picture and unpack it away from the main thread, so that drawing it never stops the page. */
const loadPic = async (src: string): Promise<Pic> => {
  if ('createImageBitmap' in window) {
    try {
      const r = await fetch(src);
      if (r.ok) return await createImageBitmap(await r.blob());
    } catch {
      /* use the plain way below */
    }
  }
  const im = new Image();
  im.src = src;
  await im.decode();
  return im;
};
const picW = (p: Pic) => (p instanceof HTMLImageElement ? p.naturalWidth : p.width);
const picH = (p: Pic) => (p instanceof HTMLImageElement ? p.naturalHeight : p.height);

/** The film file that this device plays best: decoded by its video chip if possible. */
const pickFilm = async (w: number, h: number) => {
  const probe = document.createElement('video');
  let plain = '';
  for (const f of FILMS) {
    if (!probe.canPlayType(f.type)) continue;
    plain = f.file;
    try {
      const i = await navigator.mediaCapabilities.decodingInfo({ type: 'file', video: { contentType: f.type, width: w, height: h, bitrate: 5e6, framerate: 60 } });
      if (i.supported && i.smooth && i.powerEfficient) return f.file;
    } catch {
      /* the browser cannot say */
    }
  }
  return plain;
};

export function initStage(root: HTMLElement) {
  const canvas = root.querySelector<HTMLCanvasElement>('canvas')!;
  const ctx = canvas.getContext('2d', { alpha: false });
  const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  if (!ctx || saver || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const groups: Group[] = JSON.parse(root.dataset.groups!);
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

  // ---- pictures and films
  const size = () => (phone.matches ? 1120 : 1600);
  let closedPic: Pic | undefined;
  let openPic: Pic | undefined;
  const crops: Record<string, Pic> = {};
  const again = () => {
    dirty = true;
    wake();
  };
  // The poster has a srcset. Draw a plain copy of the file that the browser chose. It comes from the cache.
  const loadClosed = () => void loadPic(poster.currentSrc || poster.src).then((p) => { closedPic = p; cutEdges(p); again(); }).catch(() => {});
  let openAsked = false;
  let openLost = false;
  const loadOpen = () => {
    if (openAsked) return;
    openAsked = true;
    loadPic(`/img/unit/open-${phone.matches ? 1600 : 2880}.webp`).then((p) => { openPic = p; cutEdges(p); again(); }).catch(() => { openLost = true; again(); });
  };

  interface Film { video: HTMLVideoElement; ready: boolean }
  /** The film layer: a reel that moves, with the films and the studio backdrop on their four sides. */
  const layer = root.querySelector<HTMLElement>('.stage-films')!;
  const reel = layer.appendChild(document.createElement('div'));
  /** Backdrop at the top, bottom, left and right, first as it is at the start of the film, then as it is at the end. */
  const backs = [0, 1].map(() => [0, 1, 2, 3].map(() => reel.appendChild(document.createElement('canvas'))));
  const films: { open?: Film; close?: Film } = {};
  const asked = { open: false, close: false };
  let kind: Promise<string> | undefined;
  const loadFilm = async (way: 'open' | 'close') => {
    if (asked[way]) return;
    asked[way] = true;
    try {
      const w = size();
      const file = await (kind ??= pickFilm(w, (w * 9) / 16));
      if (!file) return;
      const r = await fetch(`/img/unit/film/${way}-${w}-${file}.mp4`);
      if (!r.ok) return;
      const video = document.createElement('video');
      video.muted = true;
      video.playsInline = true;
      video.preload = 'auto';
      video.disableRemotePlayback = true;
      reel.append(video);
      const f: Film = { video, ready: false };
      video.addEventListener('canplaythrough', () => { f.ready = true; again(); }, { once: true });
      video.addEventListener('ended', () => { if (films[way] === f) filmDone = true; wake(); });
      video.src = URL.createObjectURL(await r.blob());
      video.load();
      films[way] = f;
    } catch {
      /* without a film the two still pictures blend */
    }
  };
  let started = false;
  const loadAll = () => {
    if (started) return;
    started = true;
    const slow = (navigator as Navigator & { connection?: { effectiveType?: string } }).connection?.effectiveType;
    loadOpen();
    if (!slow || !slow.includes('2g')) loadFilm('open');
  };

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
    setPath();
    dirty = true;
  };
  /** One value of the outline at moment k, on a smooth curve through the 13 moments. */
  const outlineAt = (k: number, v: number) => {
    const last = OUTLINE.length - 1;
    const i = Math.min(Math.floor(k * last), last - 1);
    const f = k * last - i;
    const [a, b, c, d] = [i - 1, i, i + 1, i + 2].map((n) => OUTLINE[clamp(n, 0, last)][v]);
    return b + 0.5 * f * (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a)));
  };
  /** Place of the picture at every step of the film: beside the text at the start, in the middle at the end. */
  let path: Rect[] = [];
  const setPath = () => {
    const small = phone.matches;
    const at = Array.from({ length: STEPS + 1 }, (_, i) => {
      const k = i / STEPS;
      const e = soft(k);
      const [cx, cy, w, h] = [0, 1, 2, 3].map((v) => outlineAt(k, v));
      const wide = mix(small ? 0.92 : 0.49, small ? 0.97 : 0.95, e) * W;
      const high = mix(small ? 0.92 * H : 0.84 * H, small ? 0.94 * H : H - 84, e);
      return { cx, cy, s: Math.min(wide / (w * FW), high / (h * FH)), x: small ? W / 2 : mix(0.735, 0.5, e) * W, y: mix(0.51 * H, small ? H / 2 : H / 2 + 14, e) };
    });
    // Zoom in one direction only: never larger than what still fits later (or did fit before), then smoothed.
    const s = at.map((p) => p.s);
    if (s[STEPS] >= s[0]) for (let i = STEPS - 1; i >= 0; i--) s[i] = Math.min(s[i], s[i + 1]);
    else for (let i = 1; i <= STEPS; i++) s[i] = Math.min(s[i], s[i - 1]);
    path = at.map((p, i) => {
      const n = Math.min(6, i, STEPS - i);
      const near = s.slice(i - n, i + n + 1);
      const zoomed = near.reduce((sum, v) => sum + v, 0) / near.length;
      return { s: zoomed, x: p.x - p.cx * FW * zoomed, y: p.y - p.cy * FH * zoomed };
    });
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
  type Phase = 'closed' | 'opening' | 'open' | 'closing';
  let phase: Phase = 'closed';
  /** Where the scroll position says the unit should be. */
  let goal: 'closed' | 'open' = 'closed';
  let goalAt = 0;
  /** Place in the opening, 0 closed to 1 open. */
  let t = 0;
  /** The film that plays now, or a blend of two still pictures when there is no film. */
  let playing: Film | null = null;
  let filmDone = false;
  /** The film layer is visible. */
  let onScreen = false;
  /** The movement of the film layer and the change of its backdrop. */
  let moves: Animation[] = [];
  let blend = false;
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

  const progress = () => {
    const top = parseFloat(getComputedStyle(stick).top) || 0;
    const range = track.offsetHeight - stick.offsetHeight;
    return clamp((top - track.getBoundingClientRect().top) / Math.max(1, range));
  };

  /** What the canvas shows: a base, and a second picture that fades in over it. */
  let base: Pic | undefined;
  let over: Pic | undefined;
  let overA = 0;

  /** The four edges of a picture, averaged to a few colours: top, bottom, left, right. */
  const strips = new WeakMap<Pic, HTMLCanvasElement[]>();
  const cutEdges = (p: Pic) => {
    let set = strips.get(p);
    if (!set) {
      set = [[48, 4], [48, 4], [4, 48], [4, 48]].map(([w, h]) => Object.assign(document.createElement('canvas'), { width: w, height: h }));
      strips.set(p, set);
    }
    const iw = picW(p);
    const ih = picH(p);
    const n = Math.max(2, Math.round(ih * 0.012));
    [[0, 0, iw, n], [0, ih - n, iw, n], [0, 0, n, ih], [iw - n, 0, n, ih]].forEach(([x, y, w, h], i) => {
      const c = set![i];
      const g = c.getContext('2d')!;
      g.imageSmoothingQuality = 'high';
      g.drawImage(p, x, y, w, h, 0, 0, c.width, c.height);
    });
    return set;
  };
  /** Draw a picture and carry its studio backdrop out to the edges of the canvas. */
  const paint = (p: Pic, r: Rect, alpha: number) => {
    const [tp, b, le, ri] = strips.get(p) ?? cutEdges(p);
    const w = FW * r.s;
    const h = FH * r.s;
    const right = r.x + w;
    const bottom = r.y + h;
    ctx.globalAlpha = alpha;
    if (r.x > 0) ctx.drawImage(le, 1, 0, 2, 48, 0, r.y, r.x + 1, h);
    if (right < W) ctx.drawImage(ri, 1, 0, 2, 48, right - 1, r.y, W - right + 1, h);
    const rows: [HTMLCanvasElement, number, number][] = [];
    if (r.y > 0) rows.push([tp, 0, r.y + 1]);
    if (bottom < H) rows.push([b, bottom - 1, H - bottom + 1]);
    rows.forEach(([strip, y, height]) => {
      ctx.drawImage(strip, 0, 1, 48, 2, r.x, y, w, height);
      if (r.x > 0) ctx.drawImage(strip, 0, 1, 1, 2, 0, y, r.x + 1, height);
      if (right < W) ctx.drawImage(strip, 47, 1, 1, 2, right - 1, y, W - right + 1, height);
    });
    ctx.drawImage(p, r.x, r.y, w, h);
    ctx.globalAlpha = 1;
  };
  /** Where the picture is at moment k of the film. */
  const restAt = (k: number): Rect => {
    const i = Math.min(Math.floor(k * STEPS), STEPS - 1);
    const f = k * STEPS - i;
    const [a, b] = [path[i], path[i + 1]];
    return { s: mix(a.s, b.s, f), x: mix(a.x, b.x, f), y: mix(a.y, b.y, f) };
  };
  /** Start the movement of the film layer at moment ms. The browser's animation engine runs it. */
  const startMoves = (way: 'open' | 'close', ms: number, rate: number) => {
    const all = { duration: LONG * 1000, fill: 'both' as const };
    const steps = path.map((r) => ({ transform: `translate(${r.x.toFixed(2)}px, ${r.y.toFixed(2)}px) scale(${r.s.toFixed(5)})` }));
    if (way === 'close') steps.reverse();
    const fade = [{ opacity: 0 }, { opacity: 1 }];
    moves.forEach((m) => m.cancel());
    if (way === 'close') fade.reverse();
    moves = [reel.animate(steps, all), ...backs[1].map((c) => c.animate(fade, all))];
    moves.forEach((m) => {
      m.currentTime = ms;
      m.playbackRate = rate;
    });
  };
  /**
   * The backdrop on the four sides of the film, from the edges of the still pictures. The films end in the
   * same colours at their edges (tools/render/feather.py), and each side fades out over the first part of the
   * film, so no line shows. It has no detail, so one dot for 8 units of the film is enough.
   */
  const setBacks = () => {
    const dot = 8;
    const fade = 6;
    // How far the window reaches beyond the film, in dots, at any moment of the movement.
    const most = (far: (r: Rect) => number) => Math.ceil(Math.max(0, ...path.map((r) => far(r) / r.s)) / dot);
    const top = most((r) => r.y);
    const bottom = most((r) => H - r.y - FH * r.s);
    const left = most((r) => r.x);
    const right = most((r) => W - r.x - FW * r.s);
    const fw = FW / dot;
    const fh = Math.ceil(FH / dot);
    // For each side: the size of the picture, its place, and the length of the opaque part.
    const sides = [
      { w: left + fw + right, h: top + fade, x: -left, y: -top, far: top },
      { w: left + fw + right, h: bottom + fade, x: -left, y: FH / dot - fade, far: bottom },
      { w: left + fade, h: fh, x: -left, y: 0, far: left },
      { w: right + fade, h: fh, x: fw - fade, y: 0, far: right },
    ];
    [closedPic ?? openPic, openPic ?? closedPic].forEach((p, n) => {
      if (!p) return;
      const set = strips.get(p) ?? cutEdges(p);
      sides.forEach(({ w, h, x, y, far }, i) => {
        const c = backs[n][i];
        c.hidden = far === 0;
        if (!far) return;
        c.width = w;
        c.height = h;
        Object.assign(c.style, { left: `${x * dot}px`, top: `${y * dot}px`, width: `${w * dot}px`, height: `${h * dot}px` });
        const g = c.getContext('2d')!;
        if (i < 2) {
          if (left) g.drawImage(set[i], 0, 1, 1, 2, 0, 0, left, h);
          if (right) g.drawImage(set[i], 47, 1, 1, 2, left + fw, 0, right, h);
          g.drawImage(set[i], 0, 1, 48, 2, left, 0, fw, h);
        } else g.drawImage(set[i], 1, 0, 2, 48, 0, 0, w, h);
        // Fade out towards the film.
        const [x0, y0, x1, y1] = [[0, far, 0, h], [0, fade, 0, 0], [far, 0, w, 0], [fade, 0, 0, 0]][i];
        const soften = g.createLinearGradient(x0, y0, x1, y1);
        soften.addColorStop(0, '#000');
        soften.addColorStop(1, 'transparent');
        g.globalCompositeOperation = 'destination-in';
        g.fillStyle = soften;
        g.fillRect(0, 0, w, h);
      });
    });
  };

  let rect: Rect = { s: 1, x: 0, y: 0 };
  const draw = () => {
    let r = restAt(t);
    if (zoom > 0 && shown >= 0) {
      const to = cropRect(groups[shown]);
      r = between(from ?? r, to, ease(zoom));
    }
    rect = r;
    if (base) paint(base, r, 1);
    if (over && overA > 0) paint(over, r, overA);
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
    if (base && !root.classList.contains('has-canvas')) root.classList.add('has-canvas');
  };

  // ---- labels follow the image
  const ready = () => phase === 'open' && (openPic ? base === openPic : openLost);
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

  // ---- opening and closing the unit
  const hideFilm = () => {
    layer.classList.remove('is-next', 'is-on');
    playing?.video.classList.remove('is-on');
    playing = null;
    onScreen = false;
    moves.forEach((m) => m.cancel());
    moves = [];
  };
  const go = (way: 'open' | 'close') => {
    phase = way === 'open' ? 'opening' : 'closing';
    root.classList.toggle('is-away', way === 'open');
    const old = playing;
    old?.video.pause();
    moves.forEach((m) => m.pause());
    filmDone = blend = onScreen = false;
    const f = films[way];
    const still = way === 'open' ? openPic : closedPic;
    const blendStills = () => {
      hideFilm();
      if (!still) return;
      blend = true;
      over = still;
      overA = 0;
    };
    if (!f?.ready) return blendStills();
    playing = f;
    const v = f.video;
    const rate = way === 'open' ? 1 : BACK;
    if (!old) setBacks();
    v.playbackRate = rate;
    v.currentTime = (way === 'open' ? t : 1 - t) * LONG;
    layer.classList.add('is-next');
    // Show the film when its first picture is ready. Until then the last picture stays.
    const show = () => {
      if (playing !== f) return;
      startMoves(way, v.currentTime * 1000, rate);
      old?.video.classList.remove('is-on');
      v.classList.add('is-on');
      layer.classList.add('is-on');
      onScreen = true;
      wake();
    };
    if ('requestVideoFrameCallback' in v) v.requestVideoFrameCallback(show);
    else (v as HTMLVideoElement).addEventListener('timeupdate', show, { once: true });
    v.play().catch(() => {
      // The device does not allow it, for example in low power mode.
      if (playing !== f) return;
      films[way] = undefined;
      v.remove();
      blendStills();
      wake();
    });
  };
  const arrive = (end: 'open' | 'closed') => {
    phase = end;
    t = end === 'open' ? 1 : 0;
    over = undefined;
    overA = 0;
    blend = false;
    dirty = true;
    const still = end === 'open' ? openPic : closedPic;
    if (still) base = still;
    // The film keeps its last picture on top until the sharp still picture is drawn under it.
    // The film back is needed only by visitors who opened the unit.
    if (end === 'open') setTimeout(() => loadFilm('close'), 600);
  };

  // ---- loop: runs only while something changes
  const tick = (now: number) => {
    raf = 0;
    const dt = Math.min(0.05, (now - before) / 1000 || 0.016);
    before = now;
    let busy = false;

    if (!base) base = phase === 'open' ? openPic : closedPic;
    if (goal === 'open' && phase === 'closed' && base) {
      // Wait a moment for the film. After that, blend the still pictures.
      if (films.open?.ready || (openPic && now - goalAt > 2200)) go('open');
      else busy = true;
    } else if (goal === 'closed' && (phase === 'open' || (phase === 'opening' && !blend))) {
      if (active < 0 && zoom < 0.02) go('close');
      else busy = true;
    } else if (goal === 'open' && phase === 'closing' && !blend) go('open');

    if (playing) {
      busy = true;
      const still = phase === 'open' ? openPic : phase === 'closed' ? closedPic : undefined;
      if (still && base === still) {
        // The still picture was drawn in the last step, so the film can go.
        hideFilm();
      } else if (still) {
        base = still;
        dirty = true;
      } else if (filmDone) {
        arrive(phase === 'opening' ? 'open' : 'closed');
      } else if (openLost && phase === 'open') {
        // The sharp picture did not arrive: the last film picture stays.
        playing = null;
      } else if (onScreen) {
        const ms = playing.video.currentTime * 1000;
        const at = clamp(ms / 1000 / LONG);
        t = phase === 'opening' ? at : 1 - at;
        moves.forEach((m) => {
          if (Math.abs(Number(m.currentTime) - ms) > 90) m.currentTime = ms;
        });
      }
    } else if (blend) {
      busy = dirty = true;
      overA = Math.min(1, overA + dt / 0.8);
      t = phase === 'opening' ? Math.max(t, soft(overA)) : Math.min(t, 1 - soft(overA));
      if (overA === 1) arrive(phase === 'opening' ? 'open' : 'closed');
    } else if (phase === 'open' || phase === 'closed') {
      // A still picture that arrived late.
      const still = phase === 'open' ? openPic : closedPic;
      if (still && base !== still) {
        over = still;
        overA = Math.min(1, overA + dt * 3.4);
        busy = dirty = true;
        if (overA === 1) {
          base = still;
          over = undefined;
          overA = 0;
        }
      }
    } else if (!playing && !blend) {
      // A picture was missing when the movement began.
      go(phase === 'opening' ? 'open' : 'close');
      busy = true;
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
    if (p > 0.001) loadAll();
    const [on, off] = phone.matches ? START.phone : START.wide;
    const next = p > on ? 'open' : p < off ? 'closed' : goal;
    if (next !== goal) {
      goal = next;
      goalAt = performance.now();
      if (goal === 'closed' && active >= 0) close(false);
      wake();
    }
  };

  // ---- opening and closing one group
  const open = (i: number, focus = true) => {
    if (!ready()) {
      toOpenView('smooth');
      const until = performance.now() + 6000;
      const wait = () => {
        if (ready()) open(i, focus);
        else if (performance.now() < until) requestAnimationFrame(wait);
      };
      requestAnimationFrame(wait);
      return;
    }
    const g = groups[i];
    if (!crops[g.slug]) loadPic(`/img/unit/close/${g.slug}${phone.matches ? '-1200' : ''}.webp`).then((p) => { crops[g.slug] = p; again(); }).catch(() => {});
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
    scrollTo({ top: top + range * 0.6, behavior });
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
    loadAll();
    toOpenView('smooth');
  }));
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && active >= 0) close();
  });

  addEventListener('scroll', onScroll, { passive: true });
  new ResizeObserver(() => {
    measure();
    if (playing && onScreen) {
      setBacks();
      startMoves(phase === 'closing' ? 'close' : 'open', playing.video.currentTime * 1000, playing.video.playbackRate);
    }
    onScroll();
  }).observe(media);
  if (poster.complete && poster.naturalWidth) loadClosed();
  else poster.addEventListener('load', loadClosed, { once: true });
  // Fetch the film once the page has settled, or as soon as the visitor scrolls.
  const later = () => ('requestIdleCallback' in window ? requestIdleCallback(loadAll, { timeout: 1500 }) : setTimeout(loadAll, 600));
  if (document.readyState === 'complete') later();
  else addEventListener('load', later, { once: true });

  measure();
  onScroll();
  if ((goal as string) === 'open') {
    // The visitor came back to this place in the page: show the open unit at once.
    phase = 'open';
    t = 1;
    root.classList.add('is-away');
    loadOpen();
  }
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
