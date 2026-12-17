'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);

const header = () => document.querySelector<HTMLElement>('.bar')?.offsetHeight ?? 72;

/** Smooth scrolling, screen-by-screen settling, anchor navigation and scroll choreography. */
export default function Motion() {
  useEffect(() => {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const screens = gsap.utils.toArray<HTMLElement>('[data-screen]');
    let lenis: Lenis | undefined;
    let settle = 0;
    const cleanup: (() => void)[] = [];

    const go = (id: string, push = true) => {
      const target = document.getElementById(id);
      if (!target) return;
      const top = target.getBoundingClientRect().top + scrollY - header();
      clearTimeout(settle);
      if (lenis) lenis.scrollTo(top, { duration: 1.25, easing: (x) => 1 - Math.pow(1 - x, 4), lock: true });
      else scrollTo({ top, behavior: 'auto' });
      if (push) history.pushState(null, '', `#${id}`);
      target.focus({ preventScroll: true });
    };
    const click = (e: MouseEvent) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = (e.target as Element).closest?.('a[href^="#"]');
      if (!a) return;
      e.preventDefault();
      go(a.getAttribute('href')!.slice(1));
    };
    const pop = () => go(location.hash.slice(1) || 'top', false);
    document.addEventListener('click', click);
    addEventListener('popstate', pop);
    cleanup.push(() => {
      document.removeEventListener('click', click);
      removeEventListener('popstate', pop);
    });

    if (!calm) {
      lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1 });
      lenis.on('scroll', ScrollTrigger.update);
      const tick = (time: number) => lenis!.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      cleanup.push(() => {
        gsap.ticker.remove(tick);
        lenis!.destroy();
      });

      // On wheel devices the page comes to rest with exactly one section in view.
      if (matchMedia('(pointer: fine) and (min-width: 900px)').matches) {
        const onWheel = (e: WheelEvent) => {
          if (e.ctrlKey) return;
          const dir = Math.sign(e.deltaY);
          clearTimeout(settle);
          settle = window.setTimeout(() => {
            const room = innerHeight - header();
            // Judge from where the wheel is heading, leaning towards the direction of travel.
            const heading = lenis!.targetScroll;
            const aim = heading + dir * room * 0.32;
            let best = Infinity;
            let stop = heading;
            for (const s of screens) {
              if (s.offsetHeight > room + 4) return;
              const top = s.getBoundingClientRect().top + scrollY - header();
              if (Math.abs(top - aim) < best) {
                best = Math.abs(top - aim);
                stop = top;
              }
            }
            if (Math.abs(stop - heading) > 2)
              lenis!.scrollTo(stop, { duration: 0.85, easing: (x) => 1 - Math.pow(1 - x, 3) });
          }, 150);
        };
        addEventListener('wheel', onWheel, { passive: true });
        cleanup.push(() => removeEventListener('wheel', onWheel));
      }
    }

    const ctx = gsap.context(() => {
      if (calm) return;

      // Headings rise line by line out of their own baseline.
      document.fonts.ready.then(() =>
        ctx.add(() => {
          gsap.utils.toArray<HTMLElement>('[data-lines]').forEach((el) => {
            SplitText.create(el, {
              type: 'lines',
              mask: 'lines',
              autoSplit: true,
              onSplit: (self) =>
                gsap.from(self.lines, {
                  yPercent: 105,
                  duration: 1,
                  ease: 'expo.out',
                  stagger: 0.09,
                  scrollTrigger: { trigger: el, start: 'top 88%', once: true },
                }),
            });
          });
        }),
      );

      // Photos open from the folded leaf of the logo to their full frame.
      gsap.utils.toArray<HTMLElement>('[data-leaf]').forEach((el) => {
        const end = getComputedStyle(el).getPropertyValue('--open').trim() || '4px 56px 4px 56px';
        gsap.fromTo(
          el,
          { clipPath: 'inset(16% 22% 16% 22% round 4px 220px 4px 220px)' },
          {
            clipPath: `inset(0% 0% 0% 0% round ${end})`,
            ease: 'none',
            scrollTrigger: { trigger: el.closest('[data-screen]'), start: 'top 85%', end: 'top 18%', scrub: 0.5 },
          },
        );
        const img = el.querySelector('img');
        if (img)
          gsap.fromTo(img, { scale: 1.22 }, {
            scale: 1,
            ease: 'none',
            scrollTrigger: { trigger: el.closest('[data-screen]'), start: 'top 85%', end: 'top 10%', scrub: 0.5 },
          });
      });

      // Terraces from the bedroom mural draw themselves across the ground.
      gsap.utils.toArray<SVGPathElement>('.terraces path').forEach((p, n) => {
        const i = n % 6; // six bands per section
        gsap.fromTo(p, { strokeDashoffset: 1 }, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: { trigger: p.closest('[data-screen]'), start: `top ${95 - i * 6}%`, end: `top ${25 - i * 4}%`, scrub: 0.6 },
        });
      });

      // The four ways to spend a day fill with colour in turn.
      gsap.fromTo('.days li', { '--fill': '0%' }, {
        '--fill': '100%',
        stagger: 0.35,
        ease: 'none',
        scrollTrigger: { trigger: '#stay', start: 'top 62%', end: 'top 12%', scrub: 0.5 },
      });

      gsap.from('.comfort', {
        autoAlpha: 0,
        scale: 0.82,
        duration: 0.6,
        ease: 'back.out(1.5)',
        stagger: { each: 0.035, from: 'start', grid: 'auto' },
        scrollTrigger: { trigger: '.comforts-grid', start: 'top 82%', once: true },
      });

      gsap.from('.plate', {
        clipPath: 'inset(100% 0% 0% 0%)',
        duration: 1.1,
        ease: 'expo.out',
        stagger: 0.1,
        scrollTrigger: { trigger: '.plates', start: 'top 85%', once: true },
        clearProps: 'clipPath',
      });

      // The coast swings up from the horizon, its shoreline is drawn, then the hotels are planted on it.
      gsap.fromTo('.coast-map', { rotateX: 62 }, {
        rotateX: 0,
        transformPerspective: 900,
        transformOrigin: '50% 100%',
        ease: 'none',
        scrollTrigger: { trigger: '#contact', start: 'top 80%', end: 'top 14%', scrub: 0.5 },
      });
      gsap.fromTo('.shore', { strokeDashoffset: 1 }, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: { trigger: '#contact', start: 'top 60%', end: 'top 12%', scrub: 0.6 },
      });
      gsap.from('.pin', {
        yPercent: -24,
        autoAlpha: 0,
        duration: 0.9,
        ease: 'expo.out',
        stagger: 0.12,
        scrollTrigger: { trigger: '#contact', start: 'top 30%', once: true },
      });

      gsap.from('.award', {
        rotateY: -75,
        autoAlpha: 0,
        transformOrigin: '0% 50%',
        duration: 1.1,
        ease: 'expo.out',
        stagger: 0.12,
        scrollTrigger: { trigger: '.awards', start: 'top 85%', once: true },
      });
    });

    const t = window.setTimeout(() => {
      ScrollTrigger.refresh();
      if (location.hash) go(location.hash.slice(1), false);
    }, 60);

    return () => {
      clearTimeout(t);
      clearTimeout(settle);
      ctx.revert();
      cleanup.forEach((f) => f());
    };
  }, []);
  return null;
}
