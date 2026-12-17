'use client';
import { useEffect, useRef } from 'react';

/**
 * Photographic 3D. Each photo has a depth map estimated from the photo itself.
 * The fragment shader marches a camera ray through that relief, so leaves pass
 * in front of the courtyard floor and beds stand out from their walls.
 */
export type Plate = { img: string; small?: string; depth: string; pos: [number, number]; alt: string };

type Props = {
  plates: Plate[];
  active?: number;
  sway?: boolean;
  /** 0..1, how far the camera has travelled into the picture */
  travel?: React.RefObject<number>;
  strength?: number;
  priority?: boolean;
  /** pixel width of the `small` files, and how wide the photo is shown */
  smallWidth?: number;
  sizes?: string;
};

const VERT = `attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;
const FRAG = `precision highp float;
varying vec2 v;
uniform sampler2D a,da,b,db;
uniform vec2 ra,rb,pa,pb,cam;
uniform float R,z,t,time,sway,amp;
vec3 look(sampler2D img,sampler2D dep,float I,vec2 pos,out float d){
  vec2 s=R>I?vec2(1.,I/R):vec2(R/I,1.);
  vec2 c=.5+(1.-s)*(vec2(pos.x,1.-pos.y)-.5);
  vec2 q=(v-.5)*s/1.07;
  float l=1.,prev=1.,dp=0.;vec2 u=c+q;
  const float N=40.;
  for(float i=0.;i<=N;i++){
    l=1.-i/N;
    u=c+(q-cam*amp*(l-.28))/(1.+z*(l*.9+.1));
    d=texture2D(dep,u).r;
    if(d>=l)break;
    prev=l;dp=d;
  }
  float e1=d-l,e0=prev-dp;
  float k=clamp(e0/(e0+e1+1e-4),0.,1.);
  l=mix(prev,l,k);
  u=c+(q-cam*amp*(l-.28))/(1.+z*(l*.9+.1));
  vec3 col=texture2D(img,u).rgb;
  if(sway>0.){
    float g=smoothstep(.02,.16,col.g-max(col.r*.92,col.b));
    float w=sin(time*.9+u.x*9.+u.y*6.)+.6*sin(time*1.7+u.x*21.-u.y*13.);
    col=texture2D(img,u+vec2(w,w*.4)*.0016*g*(.35+l*1.6)).rgb;
  }
  return col;
}
void main(){
  float d1,d2;
  vec3 c=look(a,da,ra.x/ra.y,pa,d1);
  if(t>0.){
    vec3 n=look(b,db,rb.x/rb.y,pb,d2);
    float m=smoothstep(0.,.22,t*1.25-d1*.95-.02);
    c=mix(c,n,m);
  }
  gl_FragColor=vec4(c,1.);
}`;

export default function DepthScene({ plates, active = 0, sway = false, travel, strength = 0.05, priority, smallWidth = 960, sizes = '(max-width: 900px) 100vw, 60vw' }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const want = useRef(active);
  const wake = useRef<() => void>(() => {});

  useEffect(() => {
    want.current = active;
    wake.current();
  }, [active]);

  useEffect(() => {
    const el = host.current!;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!gl) return;

    const prog = gl.createProgram()!;
    for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      gl.attachShader(prog, sh);
    }
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = (n: string) => gl.getUniformLocation(prog, n);
    const u = Object.fromEntries(
      ['a', 'da', 'b', 'db', 'ra', 'rb', 'pa', 'pb', 'cam', 'R', 'z', 't', 'time', 'sway', 'amp'].map((n) => [n, U(n)]),
    );
    ['a', 'da', 'b', 'db'].forEach((n, i) => gl.uniform1i(u[n], i));
    gl.uniform1f(u.sway, sway ? 1 : 0);
    gl.uniform1f(u.amp, strength);

    type Tex = { c: WebGLTexture; d: WebGLTexture; w: number; h: number };
    const tex: (Tex | undefined)[] = [];
    let dead = false;
    // Decoding happens off the main thread so scrolling never waits for a photo.
    const pull = async (src: string): Promise<[WebGLTexture, number, number]> => {
      const blob = await (await fetch(src)).blob();
      const im = await createImageBitmap(blob, { imageOrientation: 'flipY' });
      if (dead) throw new Error('unmounted');
      const x = gl.createTexture()!;
      gl.activeTexture(gl.TEXTURE4);
      gl.bindTexture(gl.TEXTURE_2D, x);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
      for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
      for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR);
      const { width, height } = im;
      im.close();
      return [x, width, height];
    };
    const small = innerWidth < 900;
    const load = async (i: number) => {
      const p = plates[i];
      const [[c, w, h], [d]] = await Promise.all([pull(small && p.small ? p.small : p.img), pull(p.depth)]);
      tex[i] = { c, d, w, h };
      kick();
    };

    let shown = want.current;
    let next = -1;
    let t = 0;
    let visible = false;
    let raf = 0;
    let last = 0;
    let clock = 0;
    let stirred = 0;
    const cam = { x: 0, y: 0, tx: 0, ty: 0, z: sway ? 0.34 : 0.18 };
    const bind = (slot: number, x: Tex) => {
      gl.activeTexture(gl.TEXTURE0 + slot);
      gl.bindTexture(gl.TEXTURE_2D, x.c);
      gl.activeTexture(gl.TEXTURE1 + slot);
      gl.bindTexture(gl.TEXTURE_2D, x.d);
    };
    const size = () => {
      const r = Math.min(devicePixelRatio || 1, small ? 1.5 : 1.35);
      canvas.width = Math.round(el.clientWidth * r);
      canvas.height = Math.round(el.clientHeight * r);
      gl.viewport(0, 0, canvas.width, canvas.height);
      kick();
    };

    const frame = (now: number) => {
      raf = 0;
      if (!visible || dead) return;
      const A = tex[shown];
      if (!A) return;
      const dt = Math.min((now - (last || now)) / 1000, 0.05);
      last = now;
      if (!stirred) stirred = now;
      // Ambient movement rests five seconds after the last input, then the loop stops.
      const energy = Math.max(0, Math.min(1, (5000 - (now - stirred)) / 1200));
      clock += dt * energy;
      if (next < 0 && want.current !== shown && tex[want.current]) next = want.current;
      if (next >= 0) {
        t = Math.min(1, t + dt / 1.05);
        if (t >= 1) {
          shown = next;
          next = -1;
          t = 0;
        }
      }
      const S = tex[shown]!;
      const B = next >= 0 ? tex[next]! : S;
      const ease = 1 - Math.pow(0.02, dt);
      const s = clock;
      cam.x += (cam.tx + Math.sin(s * 0.35) * 0.22 - cam.x) * ease * 0.6;
      cam.y += (cam.ty + Math.cos(s * 0.27) * 0.16 - cam.y) * ease * 0.6;
      const goal = (travel?.current ?? 0) * 0.42 + (next >= 0 ? Math.sin(t * Math.PI) * 0.1 : 0);
      cam.z += (goal - cam.z) * ease * 0.75;

      bind(0, S);
      bind(2, B);
      gl.uniform2f(u.ra, S.w, S.h);
      gl.uniform2f(u.rb, B.w, B.h);
      gl.uniform2f(u.pa, ...plates[shown].pos);
      gl.uniform2f(u.pb, ...plates[next >= 0 ? next : shown].pos);
      gl.uniform2f(u.cam, cam.x, cam.y);
      gl.uniform1f(u.R, canvas.width / canvas.height);
      gl.uniform1f(u.z, cam.z);
      gl.uniform1f(u.t, next >= 0 ? t * t * (3 - 2 * t) : 0);
      gl.uniform1f(u.time, s % 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!canvas.dataset.on) canvas.dataset.on = '1';
      const still = Math.abs(cam.z - goal) < 0.0008;
      if (energy > 0 || next >= 0 || !still) kick();
      else last = 0;
    };
    const kick = () => {
      if (!raf && visible && !dead) raf = requestAnimationFrame(frame);
    };
    const stir = () => {
      stirred = performance.now();
      kick();
    };
    wake.current = stir;

    const move = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const r = el.getBoundingClientRect();
      cam.tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
      cam.ty = Math.max(-1, Math.min(1, -((e.clientY - r.top) / r.height - 0.5) * 2));
      stir();
    };
    addEventListener('pointermove', move, { passive: true });
    addEventListener('scroll', stir, { passive: true });

    let begun = false;
    const begin = async () => {
      if (begun) return;
      begun = true;
      try {
        await load(want.current);
        for (let i = 0; i < plates.length; i++) if (!tex[i]) await load(i);
      } catch {
        /* the still photo underneath stays in place */
      }
    };
    const near = new IntersectionObserver(([e]) => e.isIntersecting && begin(), { rootMargin: '60% 0px' });
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      last = 0;
      stir();
    });
    const ro = new ResizeObserver(size);
    el.appendChild(canvas);
    near.observe(el);
    io.observe(el);
    ro.observe(el);

    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      removeEventListener('pointermove', move);
      removeEventListener('scroll', stir);
      near.disconnect();
      io.disconnect();
      ro.disconnect();
      canvas.remove();
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="scene" ref={host}>
      {plates.map((p, i) => (
        <img
          key={p.img}
          src={p.img}
          srcSet={p.small ? `${p.small} ${smallWidth}w, ${p.img} 1920w` : undefined}
          sizes={sizes}
          alt={i === active ? p.alt : ''}
          hidden={i !== active}
          width={1200}
          height={800}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority && i === 0 ? 'high' : 'auto'}
          decoding="async"
          style={{ objectPosition: `${p.pos[0] * 100}% ${p.pos[1] * 100}%` }}
        />
      ))}
    </div>
  );
}
