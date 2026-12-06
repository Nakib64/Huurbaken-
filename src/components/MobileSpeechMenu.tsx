'use client';

import React, { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { Link } from '@/i18n/navigation';
import type { AppPathname, RouteKey } from '@/i18n/routing';
import { ArrowForwardIcon } from './Icons';

export interface MobileSpeechMenuItem {
  key: RouteKey;
  label: string;
  href: AppPathname;
  isActive: boolean;
  icon: React.ReactNode;
}

interface MobileSpeechMenuProps {
  open: boolean;
  onClose: () => void;
  items: MobileSpeechMenuItem[];
  ctaLabel: string;
  onCtaClick: () => void;
  privacyLabel: string;
}

const TAIL_HEIGHT = 16;
const CORNER_R = 32;
// Center of the 40x40 hamburger button when popover aligns at right-[-8px]
const TIP_OFFSET_FROM_RIGHT = 28;

function buildSpeechBubblePath(width: number, bodyHeight: number): string {
  const w = Math.max(width, 220);
  const h = Math.max(bodyHeight, 180);
  const topY = TAIL_HEIGHT;
  const totalH = topY + h;
  const tipX = w - TIP_OFFSET_FROM_RIGHT;
  const leftBaseX = Math.max(CORNER_R + 6, tipX - 26);
  const rightBaseX = Math.min(w - 14, tipX + 14);
  const rightCornerY = topY + 24;

  return [
    `M 0,${topY + CORNER_R}`,
    `Q 0,${topY} ${CORNER_R},${topY}`,
    `L ${leftBaseX},${topY}`,
    `L ${tipX - 1.5},1.2`,
    `Q ${tipX},0 ${tipX + 1.5},1.2`,
    `L ${rightBaseX},${topY}`,
    `C ${w - 4},${topY + 1} ${w},${topY + 9} ${w},${rightCornerY}`,
    `L ${w},${totalH - CORNER_R}`,
    `Q ${w},${totalH} ${w - CORNER_R},${totalH}`,
    `L ${CORNER_R},${totalH}`,
    `Q 0,${totalH} 0,${totalH - CORNER_R}`,
    'Z',
  ].join(' ');
}

/**
 * High-rounded speech-bubble navigation menu anchored to the top-right hamburger button,
 * with a sharp upward pointer and unhurried GSAP open/close choreography.
 */
export function MobileSpeechMenu({
  open,
  onClose,
  items,
  ctaLabel,
  onCtaClick,
  privacyLabel,
}: MobileSpeechMenuProps) {
  const [rendered, setRendered] = useState(open);
  const [boxSize, setBoxSize] = useState({ width: 304, height: 356 });

  const gradientId = useId();
  const backdropRef = useRef<HTMLDivElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      setRendered(true);
    }
  }, [open]);

  // Measure bubble body dimensions dynamically for a pixel-exact seamless SVG outline
  useLayoutEffect(() => {
    const el = bubbleRef.current;
    if (!rendered || !el) return;

    const updateSize = () => {
      const nextW = Math.round(el.offsetWidth);
      const nextH = Math.round(el.offsetHeight);
      if (nextW > 0 && nextH > 0) {
        setBoxSize((prev) =>
          prev.width === nextW && prev.height === nextH
            ? prev
            : { width: nextW, height: nextH },
        );
      }
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, [rendered, items.length, ctaLabel]);

  // Slow, smooth liquid open & close transitions anchored at the top-right pointer tip
  useEffect(() => {
    if (!rendered) return;

    const bubbleEl = bubbleRef.current;
    const backdropEl = backdropRef.current;
    if (!bubbleEl) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const navNodes = bubbleEl.querySelectorAll('[data-bubble-item]');

    gsap.killTweensOf([bubbleEl, backdropEl, navNodes].filter(Boolean));

    if (reduced) {
      if (open) {
        if (backdropEl) gsap.set(backdropEl, { opacity: 1 });
        gsap.set(bubbleEl, { opacity: 1, scale: 1, y: 0, x: 0 });
        gsap.set(navNodes, { opacity: 1, y: 0 });
      } else {
        setRendered(false);
      }
      return;
    }

    if (open) {
      const tl = gsap.timeline();

      if (backdropEl) {
        tl.fromTo(
          backdropEl,
          { opacity: 0 },
          { opacity: 1, duration: 0.78, ease: 'power2.out' },
          0,
        );
      }

      tl.fromTo(
        bubbleEl,
        {
          opacity: 0,
          scale: 0.72,
          y: -16,
          x: 8,
          filter: 'blur(6px)',
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          x: 0,
          filter: 'blur(0px)',
          duration: 0.96,
          ease: 'expo.out',
          clearProps: 'filter',
        },
        0,
      );

      if (navNodes.length > 0) {
        tl.fromTo(
          navNodes,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
            stagger: 0.08,
            ease: 'power3.out',
          },
          0.18,
        );
      }
    } else {
      const tl = gsap.timeline({
        onComplete: () => {
          setRendered(false);
        },
      });

      if (navNodes.length > 0) {
        tl.to(navNodes, {
          opacity: 0,
          y: -6,
          duration: 0.36,
          stagger: { each: 0.035, from: 'end' },
          ease: 'power2.in',
        });
      }

      tl.to(
        bubbleEl,
        {
          opacity: 0,
          scale: 0.76,
          y: -14,
          x: 8,
          duration: 0.66,
          ease: 'power3.inOut',
        },
        0.08,
      );

      if (backdropEl) {
        tl.to(
          backdropEl,
          {
            opacity: 0,
            duration: 0.66,
            ease: 'power2.inOut',
          },
          0.06,
        );
      }
    }
  }, [open, rendered]);

  if (!rendered) {
    return null;
  }

  const bubblePath = buildSpeechBubblePath(boxSize.width, boxSize.height);
  const tipX = boxSize.width - TIP_OFFSET_FROM_RIGHT;

  return (
    <>
      {/* Full-viewport dim veil mounted on document.body to bypass header backdrop-filter containing block */}
      {typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={backdropRef}
            aria-hidden="true"
            onClick={onClose}
            className="lg:hidden fixed inset-0 z-40 bg-[#0E131F]/22 backdrop-blur-[2px]"
          />,
          document.body,
        )}

      {/* High-Rounded Speech-Bubble Popover Targeting the Top-Right Hamburger Button */}
      <div
        ref={bubbleRef}
        id="mobile-speech-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
        style={{
          transformOrigin: `${tipX}px -${TAIL_HEIGHT}px`,
        }}
        className="absolute right-[-8px] top-[calc(100%+18px)] z-50 w-[min(308px,calc(100vw-24px))] will-change-transform"
      >
        {/* Seamless Speech-Bubble Vector Shell Matching Reference Image */}
        <svg
          width={boxSize.width}
          height={boxSize.height + TAIL_HEIGHT}
          viewBox={`0 0 ${boxSize.width} ${boxSize.height + TAIL_HEIGHT}`}
          aria-hidden="true"
          style={{
            top: `-${TAIL_HEIGHT}px`,
            filter:
              'drop-shadow(0 24px 48px rgba(15, 23, 42, 0.22)) drop-shadow(0 4px 14px rgba(15, 23, 42, 0.08))',
          }}
          className="pointer-events-none absolute left-0 overflow-visible"
        >
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
              <stop offset="55%" stopColor="#F7FAFE" stopOpacity="0.97" />
              <stop offset="100%" stopColor="#E6EDF7" stopOpacity="0.96" />
            </linearGradient>
          </defs>
          <path
            d={bubblePath}
            fill={`url(#${gradientId})`}
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
        </svg>

        {/* Navigation Links Inside the Rounded Message Box */}
        <div className="relative z-10 flex flex-col gap-2 px-4 pt-5 pb-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {items.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                onClick={onClose}
                data-bubble-item
                aria-current={item.isActive ? 'page' : undefined}
                className={`group flex items-center justify-between rounded-2xl px-3.5 py-2.5 transition-colors duration-300 ${
                  item.isActive
                    ? 'bg-white/95 text-on-surface shadow-[0_4px_14px_rgba(37,78,219,0.09)]'
                    : 'text-on-surface/85 hover:bg-white/70 hover:text-on-surface'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
                      item.isActive
                        ? 'border-primary/30 bg-primary/10 text-primary'
                        : 'border-outline-subtle/80 bg-white/80 text-on-surface-muted group-hover:text-on-surface'
                    }`}
                  >
                    {item.icon}
                  </span>
                  <span className="font-title text-title-md">{item.label}</span>
                </div>

                <div className="flex items-center gap-2">
                  {item.isActive && (
                    <span
                      className="h-2 w-2 rounded-full bg-coral"
                      aria-hidden="true"
                    />
                  )}
                  <ArrowForwardIcon className="text-title-md text-on-surface-muted transition-transform duration-300 group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </nav>

          <div
            data-bubble-item
            className="mt-1 border-t border-on-surface/10 pt-3 flex flex-col gap-2.5"
          >
            <button
              type="button"
              onClick={onCtaClick}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 font-label text-label-md text-on-primary shadow-[0_8px_20px_rgba(37,78,219,0.28)] hover:bg-primary-hover transition-colors duration-300 cursor-pointer"
            >
              <span>{ctaLabel}</span>
              <ArrowForwardIcon className="text-title-md" />
            </button>

            <div className="flex items-center justify-center pt-0.5">
              <Link
                href="/privacy"
                onClick={onClose}
                className="font-body text-body-sm text-on-surface-muted hover:text-on-surface transition-colors"
              >
                {privacyLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
