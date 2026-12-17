import { HOTELS } from './content';
import { BAY, COAST, ROADS, ROADS_MAIN, RUNWAY } from './coast-paths';

/** Each hotel stands at its true place along the shore. */
export default function Coast() {
  return (
    <nav className="coast" aria-label="Choose your stay">
      <div className="coast-in">
        <svg className="coast-map" viewBox="0 0 1000 660" aria-hidden="true">
          <defs>
            <linearGradient id="inland" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0.2" stopColor="#000" />
              <stop offset="0.34" stopColor="#fff" />
            </linearGradient>
            <linearGradient id="bay" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="285" y2="360">
              <stop offset="0" stopColor="#0d4a50" stopOpacity="0" />
              <stop offset="1" stopColor="#0d4a50" />
            </linearGradient>
            <mask id="fade" maskUnits="userSpaceOnUse" x="-60" y="-20" width="1460" height="720">
              <rect x="-60" y="-20" width="1460" height="720" fill="url(#inland)" />
            </mask>
          </defs>
          <g mask="url(#fade)">
            <path className="road" d={ROADS} />
            <path className="road main" d={ROADS_MAIN} />
          </g>
          <path fill="url(#bay)" d={BAY} />
          <path className="sea" d={`${COAST}L760 760L-60 760Z`} />
          <path className="runway" d={RUNWAY} />
          <path className="shore" d={COAST} pathLength={1} />
          <text x="300" y="624">Seminyak Beach</text>
          <text x="436" y="594">Legian Beach</text>
          <text x="580" y="606">Kuta Beach</text>
        </svg>
        {HOTELS.map((h) => (
          <a key={h.name} className={h.href === '#top' ? 'pin here' : 'pin'} href={h.href} style={{ '--x': h.x, '--y': h.y } as React.CSSProperties}>
            <span><img src={`/img/hotel-${h.img}.webp`} width={720} height={720} loading="lazy" decoding="async" alt="" /></span>
            <b><em>GrandMas </em>{h.name}</b>
            <i />
          </a>
        ))}
      </div>
    </nav>
  );
}
