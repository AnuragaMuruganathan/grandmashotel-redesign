'use client';
import { useState } from 'react';

export function PromoCode() {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="code"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText('SPECIALOFFER');
          setDone(true);
          setTimeout(() => setDone(false), 2200);
        } catch {
          /* the code is readable on the button itself */
        }
      }}
    >
      <strong translate="no">SPECIALOFFER</strong>
      <span aria-live="polite">{done ? 'Copied' : 'Copy code'}</span>
    </button>
  );
}
