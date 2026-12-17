'use client';
import { useState } from 'react';
import DepthScene from './DepthScene';
import { OFFER_URL, ROOMS } from './content';

/** Every room type has its own painted wall, so the rooms are chosen by their murals. */
export default function Rooms() {
  const [i, setI] = useState(0);
  const room = ROOMS[i];
  return (
    <section id="rooms" tabIndex={-1} data-screen data-room={i} className="screen rooms" style={{ '--ground': room.ground } as React.CSSProperties}>
      <div className="rooms-head">
        <h2 data-lines>Our rooms</h2>
        <p className="rooms-intro">Simple home comforts, functional furnishings and a quirky painted wall. Choose your color.</p>
      </div>
      <DepthScene plates={ROOMS} active={i} strength={0.045} />
      <div className="rooms-detail">
        <div className="room-copy" aria-live="polite">
          {ROOMS.map((r, k) => (
            <div key={r.key} className={k === i ? 'on' : ''} aria-hidden={k !== i}>
              <p className="room-size">{r.size}<small>m²</small></p>
              <p>{r.copy}</p>
            </div>
          ))}
        </div>
        <a className="btn white" href={OFFER_URL} target="_blank" rel="noopener">Book a {room.name}</a>
      </div>
      <div className="walls" role="group" aria-label="Choose a room">
        {ROOMS.map((r, k) => (
          <button key={r.key} type="button" aria-pressed={k === i} onClick={() => setI(k)} style={{ '--paint': r.ground } as React.CSSProperties}>
            <span><em>Cozy </em>{r.name.replace('Cozy ', '')}</span>
            <small>{r.size}&nbsp;m²</small>
            <img src={`/img/mural-${r.key}.webp`} width={480} height={360} loading="lazy" decoding="async" alt="" />
          </button>
        ))}
      </div>
    </section>
  );
}
