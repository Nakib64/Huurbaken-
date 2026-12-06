'use client';

import { useEffect, type DependencyList, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Shared GSAP + ScrollTrigger luxury motion system:
 * - Desktop (>= 1024px): Rack-focus blur reveals, hero scroll compression, scrubbed parallax, and word-by-word reveal
 * - Mobile (< 1024px): Crisp, lightweight GPU transform reveals without heavy blur filters for 60fps smoothness
 */
export function useLuxuryMotion(
  rootRef: RefObject<HTMLElement | null>,
  deps: DependencyList = [],
) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    // Shared motion logic safe across mobile & desktop (transforms + opacity + word color scrub)
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const isDesktop = window.matchMedia('(min-width: 1024px)').matches;

      const ctx = gsap.context(() => {
        // 1. Hero rounded container subtle open (and desktop-only scroll compression)
        const heroFrames = gsap.utils.toArray<HTMLElement>('[data-hero-frame]', root);
        heroFrames.forEach((frame) => {
          gsap.from(frame, {
            scale: isDesktop ? 0.985 : 0.992,
            y: isDesktop ? 14 : 8,
            opacity: 0.92,
            duration: isDesktop ? 1.0 : 0.7,
            ease: 'power3.out',
            clearProps: 'transform',
          });

          if (isDesktop) {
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
          }
        });

        // 2. Hero background architectural image zoom settle + desktop scrub parallax
        const heroBgs = gsap.utils.toArray<HTMLElement>('[data-hero-bg]', root);
        heroBgs.forEach((bg) => {
          const triggerEl = bg.closest('[data-hero-frame]') ?? bg;
          gsap.fromTo(
            bg,
            { scale: isDesktop ? 1.09 : 1.04 },
            { scale: 1.0, duration: isDesktop ? 1.45 : 0.95, ease: 'power3.out' },
          );
          if (isDesktop) {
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
          }
        });

        // 3. Hero text reveal (blur on desktop, crisp GPU glide on mobile)
        const heroFocusEls = gsap.utils.toArray<HTMLElement>('[data-hero-focus]', root);
        if (heroFocusEls.length > 0) {
          gsap.from(heroFocusEls, {
            y: isDesktop ? 24 : 14,
            opacity: 0,
            ...(isDesktop ? { filter: 'blur(12px)' } : {}),
            duration: isDesktop ? 0.95 : 0.65,
            stagger: isDesktop ? 0.1 : 0.07,
            delay: 0.05,
            ease: 'power4.out',
            clearProps: 'filter,transform',
          });
        }

        // 4. Hero floating card / media strip / oversized wordmark upward glide
        const heroFloats = gsap.utils.toArray<HTMLElement>('[data-hero-float]', root);
        heroFloats.forEach((el, idx) => {
          gsap.from(el, {
            y: isDesktop ? 38 : 18,
            scale: isDesktop ? 0.97 : 0.99,
            opacity: 0,
            ...(isDesktop ? { filter: 'blur(8px)' } : {}),
            duration: isDesktop ? 1.0 : 0.65,
            delay: (isDesktop ? 0.22 : 0.12) + idx * 0.08,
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
                start: isDesktop ? 'top 80%' : 'top 86%',
                end: isDesktop ? 'center 42%' : 'center 48%',
                scrub: 0.35,
              },
            },
          );
        });

        // 6. Below-hero section headlines & statements
        const focusEls = gsap.utils.toArray<HTMLElement>('[data-reveal-focus]', root);
        focusEls.forEach((el) => {
          gsap.from(el, {
            y: isDesktop ? 26 : 14,
            opacity: 0,
            ...(isDesktop ? { filter: 'blur(12px)' } : {}),
            duration: isDesktop ? 0.95 : 0.6,
            ease: 'power3.out',
            clearProps: 'filter,transform',
            scrollTrigger: {
              trigger: el,
              start: isDesktop ? 'top 86%' : 'top 92%',
              once: true,
            },
          });
        });

        // 7. Staggered card / row / metric / FAQ groups
        const staggerGroups = gsap.utils.toArray<HTMLElement>('[data-stagger-group]', root);
        staggerGroups.forEach((group) => {
          const items = gsap.utils.toArray<HTMLElement>('[data-stagger-item]', group);
          if (items.length === 0) return;

          gsap.from(items, {
            y: isDesktop ? 26 : 14,
            opacity: 0,
            ...(isDesktop ? { filter: 'blur(6px)' } : {}),
            duration: isDesktop ? 0.8 : 0.55,
            stagger: isDesktop ? 0.085 : 0.05,
            ease: 'power3.out',
            clearProps: 'filter,transform',
            scrollTrigger: {
              trigger: group,
              start: isDesktop ? 'top 85%' : 'top 92%',
              once: true,
            },
          });
        });

        // 8. Frosted glass panels & elevated cards upward glide
        const floatPanels = gsap.utils.toArray<HTMLElement>('[data-float-panel]', root);
        floatPanels.forEach((panel) => {
          gsap.from(panel, {
            y: isDesktop ? 34 : 16,
            scale: isDesktop ? 0.975 : 0.99,
            opacity: 0,
            ...(isDesktop ? { filter: 'blur(8px)' } : {}),
            duration: isDesktop ? 0.95 : 0.6,
            ease: 'power3.out',
            clearProps: 'filter,transform',
            scrollTrigger: {
              trigger: panel,
              start: isDesktop ? 'top 86%' : 'top 92%',
              once: true,
            },
          });
        });

        // 9. Desktop-only architectural photo scrubbed vertical parallax inside rounded frames
        if (isDesktop) {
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
        }

        // 10. Clean tabular numeric count-up on single numeric metrics (e.g. "0%", "100%", "16")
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
              start: isDesktop ? 'top 88%' : 'top 94%',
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
 * Imperative glide transition for interactive tabs, process steps, and expanded cards.
 */
export function animateFocusSwap(el: HTMLElement | null) {
  if (!el) return;
  if (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return;
  }

  const isDesktop =
    typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches;

  gsap.fromTo(
    el,
    { opacity: 0, y: 8, ...(isDesktop ? { filter: 'blur(5px)' } : {}) },
    {
      opacity: 1,
      y: 0,
      ...(isDesktop ? { filter: 'blur(0px)' } : {}),
      duration: isDesktop ? 0.5 : 0.35,
      ease: 'power3.out',
      clearProps: 'filter,transform',
    },
  );
}
