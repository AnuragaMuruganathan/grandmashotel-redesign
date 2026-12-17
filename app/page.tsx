import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Rooms from '@/components/Rooms';
import Plates from '@/components/Plates';
import Coast from '@/components/Coast';
import Motion from '@/components/Motion';
import { PromoCode } from '@/components/Forms';
import { COMFORTS, MAP, OFFER_URL, WHATSAPP } from '@/components/content';

const hotel = {
  '@context': 'https://schema.org',
  '@type': 'Hotel',
  name: 'Grandmas Plus Hotel Legian',
  url: 'https://www.grandmashotel.com/legian',
  telephone: '+62361754149',
  email: 'reservation.legian@grandmashotel.com',
  checkinTime: '15:00',
  checkoutTime: '12:00',
  petsAllowed: false,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Jl. Sriwijaya No. 368',
    addressLocality: 'Legian, Kuta',
    addressRegion: 'Bali',
    addressCountry: 'ID',
  },
};

/** The sweeping rice terraces from the red bedroom mural, redrawn as ground. */
function Terraces() {
  return (
    <svg className="terraces" viewBox="0 0 1440 820" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path
          key={i}
          pathLength={1}
          d={`M ${-60 + i * 128} 900 C ${40 + i * 124} ${560 - i * 18}, ${250 + i * 150} ${300 - i * 22}, 1560 ${40 + i * 128}`}
        />
      ))}
    </svg>
  );
}

export default function Page() {
  return (
    <>
      <a className="skip" href="#stay">Skip to content</a>
      <Header />
      <main>
        <Hero />

        <section id="stay" tabIndex={-1} data-screen className="screen stay">
          <Terraces />
          <h2 data-lines>Comfortable, cozy, and stylish</h2>
          <figure className="photo stay-photo" data-leaf>
            <img
              src="/img/team-800.webp"
              srcSet="/img/team-800.webp 800w, /img/team-1600.webp 1600w"
              sizes="(max-width: 900px) 92vw, 52vw"
              width={1600}
              height={1067}
              loading="lazy"
              decoding="async"
              alt="The Grandmas team in lime and green uniforms, greeting guests with joined palms under hanging vines"
            />
          </figure>
          <div className="stay-side">
            <p>
              The place to kick back and enjoy non-stop holiday action in the vicinity of Bali’s world-famous Kuta Beach.
              This is where it all happens.
            </p>
            <ul className="days">
              <li>Shop until you drop</li>
              <li>Soak up surf culture</li>
              <li>Sip a beer at sunset</li>
              <li>Party the night away</li>
            </ul>
            <p className="stay-note">We’re compact, so there is no pool. The beach is an easy walk instead.</p>
          </div>
        </section>

        <Rooms />

        <section id="comforts" tabIndex={-1} data-screen className="screen comforts">
          <div className="comforts-head">
            <h2 data-lines>Simple home comforts</h2>
            <p>The signature Healthy Bed™ with microfiber pillow, and everything else you need to feel totally at ease.</p>
          </div>
          <figure className="photo comforts-photo" data-leaf>
            <img
              src="/img/twin-960.webp"
              width={960}
              height={639}
              loading="lazy"
              decoding="async"
              alt="Healthy Beds made up in white linen in a twin room, with a blue mural above the desk"
            />
          </figure>
          <ul className="comforts-grid">
            {COMFORTS.map(([icon, label]) => (
              <li key={icon} className="comfort">
                <i aria-hidden="true" style={{ '--i': `url(/icons/${icon}.webp)` } as React.CSSProperties} />
                {label}
              </li>
            ))}
          </ul>
        </section>

        <section id="dining" tabIndex={-1} data-screen className="screen dining">
          <div className="dining-head">
            <h2 data-lines>Courtyard Restaurant</h2>
            <div>
              <h3>Start your day with a delightful breakfast</h3>
              <p>
                Indonesian and Western favorites, freshly prepared to make your morning more enjoyable, with fusion food to
                indulge every craving.
              </p>
            </div>
          </div>
          <Plates />
        </section>

        <section id="spa" tabIndex={-1} data-screen className="screen spa">
          <div className="spa-copy">
            <img className="spa-logo" src="/img/rehat-logo.webp" width={386} height={360} loading="lazy" alt="Rehat Massage & Reflexology" />
            <h2 data-lines>Unwind, head to toe</h2>
            <p>
              Your senses will be lulled into a state of deep relaxation to balance the effects of modern living, so that you
              will emerge feeling totally refreshed.
            </p>
            <a className="btn white" href="http://rehatbali.com" target="_blank" rel="noopener">Explore Rehat</a>
          </div>
          <figure className="photo spa-main" data-leaf>
            <img
              src="/img/rehat-800.webp"
              srcSet="/img/rehat-800.webp 800w, /img/rehat-1600.webp 1600w"
              sizes="(max-width: 900px) 92vw, 60vw"
              width={1600}
              height={1068}
              loading="lazy"
              decoding="async"
              alt="Two guests on a leather sofa choosing oils with a Rehat therapist, red velvet curtains behind"
            />
          </figure>
          <figure className="photo spa-second" data-leaf>
            <img
              src="/img/rehat-desk-700.webp"
              srcSet="/img/rehat-desk-700.webp 700w, /img/rehat-desk-1200.webp 1200w"
              sizes="(max-width: 900px) 60vw, 40vw"
              width={1200}
              height={801}
              loading="lazy"
              decoding="async"
              alt="Smiling Rehat receptionist on the phone beside orchids and warm lamps"
            />
          </figure>
          <img className="spa-rank" src="/img/rank1.webp" width={323} height={360} loading="lazy" alt="Tripadvisor ranked number 1 spa at Legian" />
        </section>

        <section id="contact" tabIndex={-1} data-screen className="screen finale">
          <div id="offer" tabIndex={-1} className="offer">
            <Terraces />
            <h2 data-lines>Book directly and get our best rate guaranteed*</h2>
            <div className="awards">
              <img className="award" src="/img/award-2022.webp" width={382} height={450} loading="lazy" alt="Tripadvisor Travelers’ Choice 2022" />
              <img className="award" src="/img/award-2023.webp" width={360} height={450} loading="lazy" alt="Tripadvisor Travelers’ Choice 2023" />
            </div>
            <div className="offer-act">
              <PromoCode />
              <a className="btn dark" href={OFFER_URL} target="_blank" rel="noopener">Book now</a>
              <p className="fine">*Terms &amp; conditions apply.</p>
            </div>
          </div>
          <div className="contact">
            <div className="contact-text">
              <h2 data-lines>Come and find us in Legian</h2>
              <address>Jl. Sriwijaya No. 368 Legian, Kuta</address>
              <div className="contact-act">
                <a className="btn lime" href={MAP} target="_blank" rel="noopener">Get directions</a>
                <a className="btn line" href={WHATSAPP} target="_blank" rel="noopener">Chat on WhatsApp</a>
              </div>
            </div>
            <Coast />
            <a className="credit" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a>
          </div>
        </section>
      </main>
      <Motion />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(hotel) }} />
    </>
  );
}
