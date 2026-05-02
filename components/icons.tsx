'use client';

import type { SVGProps } from 'react';

interface IconProps extends SVGProps<SVGSVGElement> {
  name: string;
  size?: number;
}

const paths: Record<string, React.ReactNode> = {
  arrow: <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />,
  sparkle: <><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></>,
  globe: <><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.4" fill="none" /><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18" stroke="currentColor" strokeWidth="1.4" fill="none" /></>,
  check: <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />,
  cross: <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" />,
  chat: <path d="M21 12a8 8 0 01-11.5 7.2L4 21l1.8-5.5A8 8 0 1121 12z" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinejoin="round" />,
  eye: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" stroke="currentColor" strokeWidth="1.4" fill="none" /><circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.4" fill="none" /></>,
  shield: <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinejoin="round" />,
  crawl: <><circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="1.4" fill="none" /><path d="M16 16l5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></>,
  pin: <><path d="M12 21s7-6 7-12a7 7 0 10-14 0c0 6 7 12 7 12z" stroke="currentColor" strokeWidth="1.4" fill="none" /><circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.4" fill="none" /></>,
  layers: <path d="M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5M3 17l9 5 9-5" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinejoin="round" />,
  bolt: <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinejoin="round" />,
  target: <><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.4" fill="none" /><circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.4" fill="none" /><circle cx="12" cy="12" r="1.4" fill="currentColor" /></>,
  chart: <path d="M3 21h18M7 17V10M12 17V5M17 17v-9" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" />,
  code: <path d="M9 8l-5 4 5 4M15 8l5 4-5 4M14 4l-4 16" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />,
  diff: <path d="M5 4v16M5 4l4 4M5 20l4-4M19 12H8M19 12l-4-4M19 12l-4 4" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />,
  quote: <path d="M7 7h4v4c0 3-2 5-4 5M14 7h4v4c0 3-2 5-4 5" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" />,
  lock: <><rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.4" fill="none" /><path d="M8 11V8a4 4 0 018 0v3" stroke="currentColor" strokeWidth="1.4" fill="none" /></>,
  spark: <path d="M12 3l1.6 5.6L19 10l-5.4 1.4L12 17l-1.6-5.6L5 10l5.4-1.4L12 3z" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinejoin="round" />,
  download: <path d="M12 4v12m0 0l-4-4m4 4l4-4M5 20h14" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />,
};

export function Icon({ name, size = 18, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...props}>
      {paths[name]}
    </svg>
  );
}

export function KleosLogo({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <defs>
        <linearGradient id="logoGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
      </defs>
      <path d="M5 6c2 4 2 12 0 18M27 6c-2 4-2 12 0 18" stroke="url(#logoGrad)" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" fill="none" />
      <path d="M7 9c1 1.5 1.2 3 1 4M7 14c1 1.5 1.2 3 1 4M7 19c1 1.5 1.2 3 1 4M25 9c-1 1.5-1.2 3-1 4M25 14c-1 1.5-1.2 3-1 4M25 19c-1 1.5-1.2 3-1 4" stroke="url(#logoGrad)" strokeWidth="1" strokeLinecap="round" opacity="0.35" fill="none" />
      <path d="M12 7v18M12 16l7-9M12 16l7 9" stroke="url(#logoGrad)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}
