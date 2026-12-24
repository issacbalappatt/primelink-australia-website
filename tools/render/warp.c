// Moves the colours of rendered key frames to another moment, using the exact 3D position of every pixel.
// gcc -O3 -march=native -ffast-math -fopenmp -shared -fPIC warp.c -o warp.so -lm
#include <math.h>
#include <stdint.h>
#include <stdlib.h>
#include <string.h>
#define W 1600
#define H 900
static inline void cr(float t, float *w){ float t2=t*t,t3=t2*t; w[0]=-0.5f*t3+t2-0.5f*t; w[1]=1.5f*t3-2.5f*t2+1.f; w[2]=-1.5f*t3+2.f*t2+0.5f*t; w[3]=0.5f*t3-0.5f*t2; }
static inline int ci(int v,int hi){ return v<0?0:(v>hi?hi:v); }
static void cubic(const uint8_t *im,float x,float y,float *o){
  int ix=(int)floorf(x), iy=(int)floorf(y); float wx[4],wy[4]; cr(x-ix,wx); cr(y-iy,wy); o[0]=o[1]=o[2]=0;
  for(int j=0;j<4;j++){ const uint8_t *r=im+(long)ci(iy-1+j,H-1)*W*3; float a[3]={0,0,0};
    for(int i=0;i<4;i++){ const uint8_t *q=r+ci(ix-1+i,W-1)*3; a[0]+=wx[i]*q[0]; a[1]+=wx[i]*q[1]; a[2]+=wx[i]*q[2]; }
    o[0]+=wy[j]*a[0]; o[1]+=wy[j]*a[1]; o[2]+=wy[j]*a[2]; } }
static void linear(const uint8_t *im,float x,float y,float *o){
  int ix=(int)floorf(x), iy=(int)floorf(y); float fx=x-ix,fy=y-iy; int x0=ci(ix,W-1),x1=ci(ix+1,W-1),y0=ci(iy,H-1),y1=ci(iy+1,H-1);
  for(int c=0;c<3;c++){ float a=im[((long)y0*W+x0)*3+c]*(1-fx)+im[((long)y0*W+x1)*3+c]*fx, b=im[((long)y1*W+x0)*3+c]*(1-fx)+im[((long)y1*W+x1)*3+c]*fx; o[c]=a*(1-fy)+b*fy; } }
// out: 0 at an edge between objects, 1 where 3x3 pixels show one object, 2 where 7x7 do.
// Two objects that touch and move together count as one, so the shadow at their joint is kept.
void clean_map(const uint8_t *id,const uint8_t *lut,const float *pos,uint8_t *out){
  #pragma omp parallel for schedule(dynamic,16)
  for(int y=0;y<H;y++)for(int x=0;x<W;x++){ long p=(long)y*W+x; uint8_t v=id[p]; const float *P=pos+p*3; int r=0;
    for(int k=1;k<=3;k+=2){ int ok=1; for(int j=-k;j<=k&&ok;j++)for(int i=-k;i<=k;i++){ long h=(long)ci(y+j,H-1)*W+ci(x+i,W-1); if(id[h]==v) continue;
        const float *R=pos+h*3; float d=(R[0]-P[0])*(R[0]-P[0])+(R[1]-P[1])*(R[1]-P[1])+(R[2]-P[2])*(R[2]-P[2]);
        if(lut[id[h]]!=lut[v]||d>0.0225f){ok=0;break;} } if(!ok)break; r++; }
    out[p]=r; } }
// removes the steps on slanted edges (after FXAA, T. Lottes)
static inline float lum(const float *c){ return 0.299f*c[0]+0.587f*c[1]+0.114f*c[2]; }
void smooth_edges(const float *in,float *out){
  long NP=(long)W*H; float *l=malloc(NP*4); 
  #pragma omp parallel for
  for(long p=0;p<NP;p++) l[p]=lum(in+p*3);
  #pragma omp parallel for schedule(dynamic,16)
  for(int y=0;y<H;y++)for(int x=0;x<W;x++){ long p=(long)y*W+x; for(int c=0;c<3;c++) out[p*3+c]=in[p*3+c];
    if(x<2||y<2||x>W-3||y>H-3) continue; float m=l[p],n=l[p-W],s=l[p+W],e=l[p+1],w=l[p-1]; float hi=fmaxf(m,fmaxf(fmaxf(n,s),fmaxf(e,w))),lo=fminf(m,fminf(fminf(n,s),fminf(e,w))),rg=hi-lo;
    if(rg<fmaxf(8.f,hi*0.10f)) continue;
    float nw=l[p-W-1],ne=l[p-W+1],sw=l[p+W-1],se=l[p+W+1];
    float eh=fabsf(nw+sw-2*w)+2*fabsf(n+s-2*m)+fabsf(ne+se-2*e), ev=fabsf(nw+ne-2*n)+2*fabsf(w+e-2*m)+fabsf(sw+se-2*s); int hz=eh>=ev;
    long st=hz?W:1, al=hz?1:W; float l1=l[p-st],l2=l[p+st]; float g1=fabsf(l1-m),g2=fabsf(l2-m); long sgn=g1>=g2?-st:st; float g=0.25f*fmaxf(g1,g2), la=0.5f*((g1>=g2?l1:l2)+m);
    int dn=0,dp=0; float en=0,ep=0; int lim=12;
    for(int k=1;k<=lim;k++){ int q=hz?x-k:y-k; if(q<1) break; long h=p-al*k; en=0.5f*(l[h]+l[h+sgn])-la; dn=k; if(fabsf(en)>=g) break; }
    for(int k=1;k<=lim;k++){ int q=hz?x+k:y+k; if(q>(hz?W-2:H-2)) break; long h=p+al*k; ep=0.5f*(l[h]+l[h+sgn])-la; dp=k; if(fabsf(ep)>=g) break; }
    int dm=dn<dp?dn:dp; float ed=dn<dp?en:ep; float off=((m<la)!=(ed<0))? 0.5f-(float)dm/(dn+dp) : 0.f;
    float av=(2*(n+s+e+w)+nw+ne+sw+se)/12.f, sb=fminf(1.f,fabsf(av-m)/rg); sb=(-2*sb+3)*sb*sb; sb=sb*sb*0.55f; if(sb>off) off=sb; if(off<=0) continue;
    for(int c=0;c<3;c++) out[p*3+c]=in[p*3+c]*(1-off)+in[(p+sgn)*3+c]*off; }
  free(l); }
// smooth fill of the studio backdrop where no key frame shows it
static void fill(float *c,float *w,int cw,int ch){
  if(cw<4||ch<4){ return; }
  int hw=(cw+1)/2,hh=(ch+1)/2; float *c2=calloc((long)hw*hh*3,4),*w2=calloc((long)hw*hh,4);
  for(int y=0;y<ch;y++)for(int x=0;x<cw;x++){ long p=(long)y*cw+x,q=(long)(y/2)*hw+x/2; float a=w[p]; if(a>0){ for(int k=0;k<3;k++) c2[q*3+k]+=c[p*3+k]*a; w2[q]+=a; } }
  for(long q=0;q<(long)hw*hh;q++) if(w2[q]>0){ for(int k=0;k<3;k++) c2[q*3+k]/=w2[q]; w2[q]=fminf(1.f,w2[q]); }
  fill(c2,w2,hw,hh);
  #pragma omp parallel for
  for(int y=0;y<ch;y++)for(int x=0;x<cw;x++){ long p=(long)y*cw+x; if(w[p]>=1.f) continue; float u=(x+0.5f)/2-0.5f,v=(y+0.5f)/2-0.5f; int ix=(int)floorf(u),iy=(int)floorf(v); float fx=u-ix,fy=v-iy;
    int x0=ci(ix,hw-1),x1=ci(ix+1,hw-1),y0=ci(iy,hh-1),y1=ci(iy+1,hh-1);
    for(int k=0;k<3;k++){ float a=c2[((long)y0*hw+x0)*3+k]*(1-fx)+c2[((long)y0*hw+x1)*3+k]*fx,b=c2[((long)y1*hw+x0)*3+k]*(1-fx)+c2[((long)y1*hw+x1)*3+k]*fx; float e=a*(1-fy)+b*fy; c[p*3+k]=w[p]>0?c[p*3+k]*w[p]+e*(1-w[p]):e; }
    w[p]=1.f; }
  free(c2); free(w2); }
// Things that stand on the floor and move over it: the shade on the floor near a thing moves with the thing.
// rep: one object of each thing. near: maps a point to the thing's own plan, dist: distance to its footprint there, in metres.
#define GN 320
long warp(const uint8_t *id,const float *pos,int nk,const uint8_t **im,const uint8_t **kid,const uint8_t **kclean,const float **kpos,const float *wt,const float *A,const float *B,int no,int cyc,int ng,const int *rep,const float *near,const float *dist,float reach,float *out){
  long holes=0; long NP=(long)W*H; float *bc=calloc(NP*3,4),*bw=calloc(NP,4); float *oc=calloc(NP*3,4); uint8_t *on=calloc(NP,1),*nc=calloc(NP,1);
  #pragma omp parallel for schedule(dynamic,8) reduction(+:holes)
  for(int y=0;y<H;y++)for(int x=0;x<W;x++){ long p=(long)y*W+x; float back[3]={0,0,0}; int nb=0;
    for(int s=0;s<4;s++){ long q=(long)(y*2+(s>>1))*(W*2)+x*2+(s&1); int o=id[q]; if(!o) { nc[p]++; continue; } const float *P=pos+q*3;
      if(o==cyc) nc[p]++;
      float c1[3]={0,0,0},w1=0,c2[3]={0,0,0},w2=0,c3[3]={0,0,0},w3=0;
      float gw[24]; int gi[24],gn=0; if(o==cyc) for(int g=0;g<ng;g++){ const float *n=near+g*8; float gu=n[0]*P[0]+n[1]*P[1]+n[2]*P[2]+n[3],gv=n[4]*P[0]+n[5]*P[1]+n[6]*P[2]+n[7];
        if(gu<0||gv<0||gu>GN-1.001f||gv>GN-1.001f) continue; int gx=(int)gu,gy=(int)gv; float fx=gu-gx,fy=gv-gy; const float *d=dist+(long)g*GN*GN+(long)gy*GN+gx;
        float dd=((d[0]*(1-fx)+d[1]*fx)*(1-fy)+(d[GN]*(1-fx)+d[GN+1]*fx)*fy); float r=1.f-dd/reach; if(r<=0) continue; gw[gn]=r*r/((dd+0.03f)*(dd+0.03f)); gi[gn++]=g; }
      for(int k=0;k<nk;k++){ const float *a=A+((k*no+o-1)*12); float w=a[8]*P[0]+a[9]*P[1]+a[10]*P[2]+a[11]; if(w<=0) continue; float iw=1.f/w;
        float u=(a[0]*P[0]+a[1]*P[1]+a[2]*P[2]+a[3])*iw-0.5f, v=(a[4]*P[0]+a[5]*P[1]+a[6]*P[2]+a[7])*iw-0.5f;
        if(u<-0.5f||v<-0.5f||u>W-0.5f||v>H-0.5f) continue;
        int nx=ci((int)lrintf(u),W-1), ny=ci((int)lrintf(v),H-1); long g=(long)ny*W+nx;
        int far=wt[k]<1e-3f;
        if(o==cyc&&gn){ if(far) continue; float e[3];
          for(int t=-1;t<gn;t++){ float wf=t<0?1.2f:gw[t]; float uu=u,vv=v; if(t>=0){ const float *f=A+((k*no+rep[gi[t]]-1)*12); float fw=f[8]*P[0]+f[9]*P[1]+f[10]*P[2]+f[11]; if(fw<=0) continue; uu=(f[0]*P[0]+f[1]*P[1]+f[2]*P[2]+f[3])/fw-0.5f; vv=(f[4]*P[0]+f[5]*P[1]+f[6]*P[2]+f[7])/fw-0.5f; }
            if(uu<0||vv<0||uu>W-1||vv>H-1) continue; long h=(long)lrintf(vv)*W+(long)lrintf(uu);
            if(kid[k][h]==cyc&&kclean[k][h]){ linear(im[k],uu,vv,e); float m=wt[k]*wf; if(kclean[k][h]>1){ for(int c=0;c<3;c++) c1[c]+=m*e[c]; w1+=m; } else { for(int c=0;c<3;c++) c2[c]+=m*e[c]; w2+=m; } continue; }
            float best=1e9f; long bh=-1; int nx=(int)lrintf(uu),ny=(int)lrintf(vv); for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){ int X=nx+i,Y=ny+j; if(X<0||Y<0||X>=W||Y>=H) continue; long hh=(long)Y*W+X; if(kid[k][hh]!=cyc||!kclean[k][hh]) continue; float d=(X-uu)*(X-uu)+(Y-vv)*(Y-vv); if(d<best){best=d;bh=hh;} }
            if(bh>=0){ const uint8_t *q2=im[k]+bh*3; float m=wt[k]*wf*0.2f; for(int c=0;c<3;c++) c2[c]+=m*q2[c]; w2+=m; } }
          continue; }
        if(o==cyc){ if(far) continue; float e[3];
          if(kid[k][g]==cyc&&kclean[k][g]){ linear(im[k],u,v,e); if(kclean[k][g]>1){ for(int c=0;c<3;c++) c1[c]+=wt[k]*e[c]; w1+=wt[k]; } else { for(int c=0;c<3;c++) c2[c]+=wt[k]*e[c]; w2+=wt[k]; } continue; }
          float best=1e9f; long bh=-1; for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){ int X=nx+i,Y=ny+j; if(X<0||Y<0||X>=W||Y>=H) continue; long h=(long)Y*W+X; if(kid[k][h]!=cyc||!kclean[k][h]) continue; float d=(X-u)*(X-u)+(Y-v)*(Y-v); if(d<best){best=d;bh=h;} }
          if(bh>=0){ const uint8_t *q2=im[k]+bh*3; float m=wt[k]*0.2f; for(int c=0;c<3;c++) c2[c]+=m*q2[c]; w2+=m; }
          continue; }
        const float *b=B+((k*no+o-1)*12); float Q[3]; for(int r=0;r<3;r++) Q[r]=b[r*4]*P[0]+b[r*4+1]*P[1]+b[r*4+2]*P[2]+b[r*4+3];
        float tol=0.0018f*w+0.008f, tt=tol*tol;
        #define NEAR(h) ({ const float *R=kpos[k]+(h)*3; (R[0]-Q[0])*(R[0]-Q[0])+(R[1]-Q[1])*(R[1]-Q[1])+(R[2]-Q[2])*(R[2]-Q[2]); })
        if(kid[k][g]==o && kclean[k][g] && NEAR(g)<tt){ float e[3]; cubic(im[k],u,v,e); if(far){ for(int c=0;c<3;c++) c3[c]+=wt[k]*e[c]; w3+=wt[k]; } else { for(int c=0;c<3;c++) c1[c]+=wt[k]*e[c]; w1+=wt[k]; } continue; }
        // at an edge: take the colour from the nearest pixel that shows this object alone, else from the object's own pixel
        float best=1e9f; long bh=-1; for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){ int X=nx+i,Y=ny+j; if(X<0||Y<0||X>=W||Y>=H) continue; long h=(long)Y*W+X; if(kid[k][h]!=o) continue; if(NEAR(h)>tt*9) continue; float d=(X-u)*(X-u)+(Y-v)*(Y-v)+(kclean[k][h]?0.f:9.f); if(d<best){best=d;bh=h;} }
        if(bh>=0){ const uint8_t *e=im[k]+bh*3; float m=wt[k]*(best<9.f?1.f:0.05f); if(far){ for(int c=0;c<3;c++) c3[c]+=0.1f*m*e[c]; w3+=0.1f*m; } else { for(int c=0;c<3;c++) c2[c]+=m*e[c]; w2+=m; } } }
      if(gn){ float q=w1+w2; if(q>0){ for(int c=0;c<3;c++){ c1[c]/=q; c2[c]/=q; } w1/=q; w2/=q; } }
      if(o==cyc&&(gn?w1<0.25f*w2:w1<0.02f)){ for(int c=0;c<3;c++) c1[c]+=c2[c]; w1+=w2; w2=0; }
      if(w1>0){ if(o==cyc){ for(int c=0;c<3;c++) back[c]+=c1[c]/w1; nb++; } else { for(int c=0;c<3;c++) oc[p*3+c]+=c1[c]/w1; on[p]++; } }
      else if(w2>0){ for(int c=0;c<3;c++) oc[p*3+c]+=c2[c]/w2; on[p]++; } 
      else if(w3>0){ for(int c=0;c<3;c++) oc[p*3+c]+=c3[c]/w3; on[p]++; }
      else if(o!=cyc) holes++; }
    if(nb){ for(int c=0;c<3;c++) bc[p*3+c]=back[c]/nb; bw[p]=1.f; } }
  fill(bc,bw,W,H);
  #pragma omp parallel for
  for(long p=0;p<NP;p++){ int n=on[p]+nc[p]; if(!n){ for(int c=0;c<3;c++) out[p*3+c]=-1; continue; } for(int c=0;c<3;c++) out[p*3+c]=(oc[p*3+c]+nc[p]*bc[p*3+c])/n; }
  // the few points that no key frame shows: average of the finished neighbours
  for(int y=0;y<H;y++)for(int x=0;x<W;x++){ long p=(long)y*W+x; if(out[p*3]>=0) continue; float a[3]={0,0,0}; int n=0; for(int r=1;r<12&&!n;r++) for(int j=-r;j<=r;j++)for(int i=-r;i<=r;i++){ int X=x+i,Y=y+j; if(X<0||Y<0||X>=W||Y>=H) continue; long h=(long)Y*W+X; if(on[h]+nc[h]==0) continue; for(int c=0;c<3;c++) a[c]+=out[h*3+c]; n++; } for(int c=0;c<3;c++) out[p*3+c]=n?a[c]/n:128; }
  free(bc); free(bw); free(oc); free(on); free(nc); return holes; }
