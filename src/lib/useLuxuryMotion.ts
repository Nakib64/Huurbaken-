'use client';

import { useEffect, type DependencyList, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Shared Dribbble-inspired GSAP + ScrollTrigger luxury motion system:
 * - Hero: subtle frame scale settle + rack-focus (blur -> sharp) headline & frosted card rise
 * - Scroll sections: lens focus-pull headlines, staggered card/row cascades,
 *   frosted panel glides, scrubbed architectural image parallax, and tabular counter roll-ups.
 */
export function useLuxuryMotion(
  rootRef: RefObject<HTMLElement | null>,
  deps: DependencyList = [],
) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // 1. Hero rounded container subtle open & scroll compression
        const heroFrames = gsap.utils.toArray<HTMLElement>('[data-hero-frame]', root);
        heroFrames.forEach((frame) => {
          gsap.from(frame, {
            scale: 0.985,
            y: 14,
            opacity: 0.9,
            duration: 1.0,
            ease: 'power3.out',
            clearProps: 'transform',
          });

          // Subtle scroll compression matching reference video hero exit
          gsap.to(frame, {
            scale: 0.975,
            ease: 'none',
            scrollTrigger: {
              trigger: frame,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.8,
            },
          });
        });

        // 2. Hero background architectural image zoom settle + scrub parallax (independent transforms)
        const heroBgs = gsap.utils.toArray<HTMLElement>('[data-hero-bg]', root);
        heroBgs.forEach((bg) => {
          const triggerEl = bg.closest('[data-hero-frame]') ?? bg;
          gsap.fromTo(
            bg,
            { scale: 1.09 },
            { scale: 1.0, duration: 1.45, ease: 'power3.out' },
          );
          gsap.to(bg, {
            yPercent: 9,
            ease: 'none',
            scrollTrigger: {
              trigger: triggerEl,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        });

        // 3. Hero text rack-focus (blur -> sharp) staggered reveal
        const heroFocusEls = gsap.utils.toArray<HTMLElement>('[data-hero-focus]', root);
        if (heroFocusEls.length > 0) {
          gsap.from(heroFocusEls, {
            y: 24,
            opacity: 0,
            filter: 'blur(12px)',
            duration: 0.95,
            stagger: 0.1,
            delay: 0.08,
            ease: 'power4.out',
            clearProps: 'filter,transform',
          });
        }

        // 4. Hero floating card / media strip / oversized wordmark upward glide
        const heroFloats = gsap.utils.toArray<HTMLElement>('[data-hero-float]', root);
        heroFloats.forEach((el, idx) => {
          gsap.from(el, {
            y: 38,
            scale: 0.97,
            opacity: 0,
            filter: 'blur(8px)',
            duration: 1.0,
            delay: 0.22 + idx * 0.1,
            ease: 'power4.out',
            clearProps: 'filter,transform',
          });
        });

        // 5. Scrubbed word-by-word gray -> black statement reveal (and reverse on scroll up)
        const wordScrubBlocks = gsap.utils.toArray<HTMLElement>('[data-word-scrub]', root);
        wordScrubBlocks.forEach((block) => {
          const words = gsap.utils.toArray<HTMLElement>('[data-scrub-word]', block);
          if (words.length === 0) return;

          gsap.fromTo(
            words,
            { color: '#C4C2BC' },
            {
              color: '#141615',
              ease: 'none',
              stagger: 0.08,
              scrollTrigger: {
                trigger: block,
                start: 'top 80%',
                end: 'center 42%',
                scrub: 0.35,
              },
            },
          );
        });

        // 6. Below-hero section headlines & statements: lens focus-pull reveal
        const focusEls = gsap.utils.toArray<HTMLElement>('[data-reveal-focus]', root);
        focusEls.forEach((el) => {
          gsap.from(el, {
            y: 26,
            opacity: 0,
            filter: 'blur(12px)',
            duration: 0.95,
            ease: 'power4.out',
            clearProps: 'filter,transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          });
        });

        // 6. Staggered card / row / metric / FAQ groups
        const staggerGroups = gsap.utils.toArray<HTMLElement>('[data-stagger-group]', root);
        staggerGroups.forEach((group) => {
          const items = gsap.utils.toArray<HTMLElement>('[data-stagger-item]', group);
          if (items.length === 0) return;

          gsap.from(items, {
            y: 26,
            opacity: 0,
            filter: 'blur(6px)',
            duration: 0.8,
            stagger: 0.085,
            ease: 'power3.out',
            clearProps: 'filter,transform',
            scrollTrigger: {
              trigger: group,
              start: 'top 85%',
              once: true,
            },
          });
        });

        // 7. Frosted glass panels & elevated cards upward glide
        const floatPanels = gsap.utils.toArray<HTMLElement>('[data-float-panel]', root);
        floatPanels.forEach((panel) => {
          gsap.from(panel, {
            y: 34,
            scale: 0.975,
            opacity: 0,
            filter: 'blur(8px)',
            duration: 0.95,
            ease: 'power4.out',
            clearProps: 'filter,transform',
            scrollTrigger: {
              trigger: panel,
              start: 'top 86%',
              once: true,
            },
          });
        });

        // 8. Architectural photo scrubbed vertical parallax inside rounded frames
        const parallaxImgs = gsap.utils.toArray<HTMLElement>('[data-parallax-img]', root);
        parallaxImgs.forEach((img) => {
          const wrapper = img.parentElement ?? img;
          gsap.fromTo(
            img,
            { yPercent: -5, scale: 1.08 },
            {
              yPercent: 5,
              scale: 1.08,
              ease: 'none',
              scrollTrigger: {
                trigger: wrapper,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          );
        });

        // 9. Clean tabular numeric count-up on single numeric metrics (e.g. "0%", "100%", "16")
        const counters = gsap.utils.toArray<HTMLElement>('[data-counter]', root);
        counters.forEach((el) => {
          const raw = (el.getAttribute('data-counter') || '').trim();
          const match = raw.match(/^(\d+)(%?)$/);
          if (!match) return;

          const targetVal = parseInt(match[1] ?? '0', 10);
          const suffix = match[2] ?? '';
          const state = { val: 0 };

          gsap.to(state, {
            val: targetVal,
            duration: 1.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
            onUpdate: () => {
              el.textContent = `${Math.round(state.val)}${suffix}`;
            },
          });
        });
      }, root);

      return () => ctx.revert();
    });

    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/**
 * Imperative lens-blur glide transition for interactive tabs, process steps, and expanded cards.
 */
export function animateFocusSwap(el: HTMLElement | null) {
  if (!el) return;
  if (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return;
  }

  gsap.fromTo(
    el,
    { y: 12, opacity: 0, filter: 'blur(6px)' },
    {
      y: 0,
      opacity: 1,
      filter: 'blur(0px)',
      duration: 0.48,
      ease: 'power3.out',
      clearProps: 'filter,transform',
    },
  );
}
