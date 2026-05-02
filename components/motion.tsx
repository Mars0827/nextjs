'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// ── Legacy IO hook — still used by ScoreRing / CategoryBars ──────────────────

interface RevealOptions {
  threshold?: number;
  rootMargin?: string;
}

export function useReveal(options: RevealOptions = {}): [React.RefObject<HTMLDivElement>, boolean] {
  const ref = React.useRef<HTMLDivElement>(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible(true);
            io.unobserve(el);
          }
        });
      },
      { threshold: options.threshold ?? 0.18, rootMargin: options.rootMargin ?? '0px 0px -10% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [options.threshold, options.rootMargin]);

  return [ref, visible];
}

// ── GSAP Reveal ───────────────────────────────────────────────────────────────

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  as?: React.ElementType;
  className?: string;
  style?: React.CSSProperties;
  [key: string]: unknown;
}

export function Reveal({
  children,
  delay = 0,
  y = 32,
  as: Tag = 'div',
  className = '',
  style = {},
  ...props
}: RevealProps) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const ref = useRef<any>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    gsap.set(el, { opacity: 0, y, scale: 0.97 });

    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      once: true,
      onEnter: () => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.9,
          delay: delay / 1000,
          ease: 'power3.out',
          clearProps: 'scale',
        });
      },
    });

    return () => st.kill();
  }, [delay, y]);

  return (
    <Tag
      ref={ref}
      className={className}
      style={{ opacity: 0, willChange: 'opacity, transform', ...style }}
      {...props}
    >
      {children}
    </Tag>
  );
}

// ── GSAP Parallax (scrub) ────────────────────────────────────────────────────

export function useParallax(speed = 0.15): React.RefObject<HTMLDivElement> {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const section = el.closest('section') ?? el.parentElement ?? el;

    const tween = gsap.fromTo(
      el,
      { y: speed * 80 },
      {
        y: speed * -80,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        },
      }
    );

    return () => {
      tween.kill();
      (tween as gsap.core.Tween).scrollTrigger?.kill();
    };
  }, [speed]);

  return ref;
}

// ── useTilt ───────────────────────────────────────────────────────────────────

export function useTilt(max = 6): React.RefObject<HTMLDivElement> {
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `translateY(20px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg)`;
    };
    const onLeave = () => {
      el.style.transform = 'translateY(20px) rotateX(2deg)';
    };
    const parent = el.parentElement;
    parent?.addEventListener('mousemove', onMove);
    parent?.addEventListener('mouseleave', onLeave);
    return () => {
      parent?.removeEventListener('mousemove', onMove);
      parent?.removeEventListener('mouseleave', onLeave);
    };
  }, [max]);
  return ref;
}

// ── useCountUp ────────────────────────────────────────────────────────────────

export function useCountUp(
  target: number,
  { start = 0, duration = 1400, when = true }: { start?: number; duration?: number; when?: boolean } = {}
): number {
  const [v, setV] = React.useState(start);
  React.useEffect(() => {
    if (!when) return;
    let raf: number;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setV(start + (target - start) * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, when, start, duration]);
  return v;
}
