import type { SVGProps } from 'react';

export type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function base(p: IconProps) {
  const { size = 20, ...rest } = p;
  return {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
    ...rest,
  };
}

export const IconPulse = (p: IconProps) => (
  <svg {...base(p)}><path d="M2 12h4l3-8 4 16 3-8h6" /></svg>
);
export const IconSkate = (p: IconProps) => (
  <svg {...base(p)}><path d="M3 18h12l6 3H3z" /><path d="M7 18v-3l4-2V6h3l1 6 3 3" /></svg>
);
export const IconBike = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="6" cy="17" r="3.2" /><circle cx="18" cy="17" r="3.2" />
    <path d="M6 17 9.5 9h5l3.5 8" /><path d="M9.5 9 8.5 6h2.8" /><path d="M14.5 9 12.5 17H6" />
  </svg>
);
export const IconRun = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="13.5" cy="4.5" r="1.9" />
    <path d="M13 7.5 9.5 11l3 2.5-2 5" /><path d="M9.5 11l-3.5 1" /><path d="M12.5 13.5l4 1.5 1.5 3.5" /><path d="M10.5 8l4 2 3-2" />
  </svg>
);
export const IconBarbell = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M2 12h20" />
    <rect x="4" y="8" width="2.6" height="8" rx="0.8" /><rect x="17.4" y="8" width="2.6" height="8" rx="0.8" />
    <rect x="7.2" y="6.5" width="2.6" height="11" rx="0.8" /><rect x="14.2" y="6.5" width="2.6" height="11" rx="0.8" />
  </svg>
);
export const IconFlask = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M9.5 3h5" /><path d="M10.5 3v5l-5.3 8.6A2 2 0 0 0 6.9 20h10.2a2 2 0 0 0 1.7-3.4L13.5 8V3" /><path d="M7.5 14.5h9" />
  </svg>
);
export const IconDrop = (p: IconProps) => (
  <svg {...base(p)}><path d="M12 3s6 6.4 6 10a6 6 0 1 1-12 0c0-3.6 6-10 6-10z" /><path d="M9.5 13.5a2.5 2.5 0 0 0 2.5 2.5" /></svg>
);
export const IconChart = (p: IconProps) => (
  <svg {...base(p)}><path d="M3 20h18" /><path d="M7 20v-6" /><path d="M12 20V9" /><path d="M17 20v-9" /></svg>
);
export const IconGauge = (p: IconProps) => (
  <svg {...base(p)}><path d="M5 19a8 8 0 1 1 14 0" /><path d="m12 14 4.5-4.5" /><circle cx="12" cy="14" r="1.3" /></svg>
);
export const IconSun = (p: IconProps) => (
  <svg {...base(p)}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
);
export const IconMoon = (p: IconProps) => (
  <svg {...base(p)}><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8 8 0 1 0 20 14.5z" /></svg>
);
export const IconMenu = (p: IconProps) => (
  <svg {...base(p)}><path d="M4 7h16" /><path d="M4 12h12" /><path d="M4 17h16" /></svg>
);
export const IconClose = (p: IconProps) => (
  <svg {...base(p)}><path d="m6 6 12 12" /><path d="M18 6 6 18" /></svg>
);
export const IconSearch = (p: IconProps) => (
  <svg {...base(p)}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.8-3.8" /></svg>
);
export const IconMail = (p: IconProps) => (
  <svg {...base(p)}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
);
export const IconTelegram = (p: IconProps) => (
  <svg {...base(p)}><path d="M22 3 2 10.5l6.5 2.5L11 20l3-4.5 5 3.5z" /><path d="M8.5 13 22 3" /></svg>
);
export const IconWhatsapp = (p: IconProps) => (
  <svg {...base(p)}><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" /><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5" /></svg>
);
export const IconArrowRight = (p: IconProps) => (
  <svg {...base(p)}><path d="M4 12h16" /><path d="m13 5 7 7-7 7" /></svg>
);
export const IconArrowUpRight = (p: IconProps) => (
  <svg {...base(p)}><path d="M7 17 17 7" /><path d="M8 7h9v9" /></svg>
);
export const IconChevronDown = (p: IconProps) => (
  <svg {...base(p)}><path d="m6 9 6 6 6-6" /></svg>
);
export const IconCopy = (p: IconProps) => (
  <svg {...base(p)}><rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>
);
export const IconCheck = (p: IconProps) => (
  <svg {...base(p)}><path d="m4 12.5 5 5L20 6.5" /></svg>
);
export const IconSnow = (p: IconProps) => (
  <svg {...base(p)}><path d="M12 2v20" /><path d="m4 6.5 16 11" /><path d="m20 6.5-16 11" /></svg>
);
export const IconTimer = (p: IconProps) => (
  <svg {...base(p)}><circle cx="12" cy="13" r="8" /><path d="M12 9.5V13l2.5 2" /><path d="M9.5 2h5" /></svg>
);
export const IconHeart = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 20.5s-8-5.1-8-11a4.6 4.6 0 0 1 8-3.1 4.6 4.6 0 0 1 8 3.1c0 5.9-8 11-8 11z" />
    <path d="M6.5 11.5h2.2l1.3-2.5 2.2 4.6 1.4-2.1h3.9" />
  </svg>
);
export const IconFlame = (p: IconProps) => (
  <svg {...base(p)}><path d="M12 2.5s-6 5.2-6 10.2a6 6 0 0 0 12 0c0-2.1-1-4.1-2.6-5.7-.5 1.5-1.2 2.3-2.4 3-.1-2.4-.6-5.2-1-7.5z" /></svg>
);