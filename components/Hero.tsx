'use client';
import { useEffect, useRef, useState } from 'react';
import DepthScene from './DepthScene';
import { BOOKING, PROPERTY } from './content';

const iso = (d: Date) => new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
const plus = (s: string, n: number) => {
  const d = new Date(`${s}T12:00`);
  d.setDate(d.getDate() + n);
  return iso(d);
};
const dmy = (s: string) => s.split('-').reverse().join('-');

function Booking() {
  const [today, setToday] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [promo, setPromo] = useState('');
  useEffect(() => {
    const t = iso(new Date());
    setToday(t);
    setFrom(t);
    setTo(plus(t, 1));
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = new URLSearchParams({ checkin: dmy(from), checkout: dmy(to), id: PROPERTY, promo: promo.trim() });
    window.open(`${BOOKING}?${q}`, '_blank', 'noopener');
  };

  return (
    <form className="booking" onSubmit={submit} aria-label="Book your stay">
      <label>
        <span>Check in</span>
        <input
          type="date"
          name="checkin"
          required
          autoComplete="off"
          min={today}
          value={from}
          onChange={(e) => {
            const v = e.target.value;
            setFrom(v);
            if (v && (!to || to <= v)) setTo(plus(v, 1));
          }}
        />
      </label>
      <label>
        <span>Check out</span>
        <input type="date" name="checkout" required autoComplete="off" min={from ? plus(from, 1) : undefined} value={to} onChange={(e) => setTo(e.target.value)} />
      </label>
      <label>
        <span>Promo code</span>
        <input type="text" name="promo" autoComplete="off" spellCheck={false} placeholder="SPECIALOFFER" value={promo} onChange={(e) => setPromo(e.target.value)} />
      </label>
      <button type="submit" className="btn lime">Book now</button>
    </form>
  );
}

const PLATES = [
  {
    img: '/img/courtyard-1920.webp',
    small: '/img/courtyard-1350.webp',
    depth: '/img/courtyard-depth.webp',
    pos: [0.5, 0.5] as [number, number],
    alt: 'Looking down past green leaves into the vine-covered courtyard restaurant of Grandmas Plus Hotel Legian',
  },
];

export default function Hero() {
  const travel = useRef(0);
  useEffect(() => {
    const on = () => {
      travel.current = Math.min(1, scrollY / innerHeight);
    };
    on();
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);

  return (
    <section id="top" tabIndex={-1} data-screen className="screen hero">
      <DepthScene plates={PLATES} sway travel={travel} strength={0.026} smallWidth={1350} sizes="100vw" priority />
      <div className="hero-copy">
        <h1>Kick back in&nbsp;Legian</h1>
      </div>
      <Booking />
    </section>
  );
}
