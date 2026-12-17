'use client';
import { useEffect, useRef, useState } from 'react';
import { NAV } from './content';

export default function Header() {
  const [here, setHere] = useState('top');
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setHere(e.target.id)),
      { rootMargin: '-50% 0px -49% 0px' },
    );
    document.querySelectorAll('[data-screen]').forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      toggle.current?.focus();
    };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, [open]);

  const close = () => setOpen(false);
  return (
    <header className="bar">
      <a href="#top" className="brand" onClick={close}>
        <img src="/img/logo.webp" width={456} height={160} alt="GrandMas Hotel Legian, back to top" />
      </a>
      <nav id="menu" className={open ? 'links open' : 'links'} aria-label="Main">
        {NAV.map((n) => (
          <a key={n.id} href={`#${n.id}`} aria-current={here === n.id ? 'true' : undefined} onClick={close}>
            {n.label}
          </a>
        ))}
      </nav>
      <a href="#contact" className="btn lime" onClick={close}>Book direct</a>
      <button ref={toggle} type="button" className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Menu'}
      </button>
    </header>
  );
}
