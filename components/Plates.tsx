'use client';
import { useState } from 'react';
import { PLATES } from './content';

/** Four photo shutters: the one you point at, tap or tab to opens wide. */
export default function Plates() {
  const [i, setI] = useState(0);
  return (
    <div className="plates">
      {PLATES.map((p, k) => (
        <button key={p.img} type="button" className="plate" aria-pressed={k === i}
          onClick={() => setI(k)} onFocus={() => setI(k)} onPointerEnter={(e) => e.pointerType === 'mouse' && setI(k)}>
          <span className="plate-img">
            <img src={`/img/${p.img}-${p.sw}.webp`} srcSet={`/img/${p.img}-${p.sw}.webp ${p.sw}w, /img/${p.img}-${p.w}.webp ${p.w}w`}
              sizes="(max-width: 900px) 90vw, 50vw" width={p.w} height={p.h} alt={p.alt} loading="lazy" decoding="async" style={{ objectPosition: p.pos }} />
          </span>
          <span className="plate-cap">{p.cap}</span>
        </button>
      ))}
    </div>
  );
}
