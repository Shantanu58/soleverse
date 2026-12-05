import type { CSSProperties, ReactNode } from 'react';

const svgProps = {
  viewBox: '0 0 24 24',
  width: 22,
  height: 22,
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
} as const;

interface Social {
  label: string;
  icon: ReactNode;
}

const SOCIALS: Social[] = [
  {
    label: 'Instagram',
    icon: (
      <svg {...svgProps}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.3" cy="6.7" r=".6" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    icon: (
      <svg {...svgProps}>
        <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8.5c0-.3.2-.5.5-.5z" />
      </svg>
    ),
  },
  {
    label: 'X',
    icon: (
      <svg {...svgProps}>
        <path d="M4 4l16 16M20 4L4 20" />
      </svg>
    ),
  },
  {
    label: 'YouTube',
    icon: (
      <svg {...svgProps}>
        <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
        <path d="M10 9.5v5l4.5-2.5z" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    icon: (
      <svg {...svgProps}>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M8 10.5V16M8 7.5v.1M12 16v-5.5M12 13c0-1.5 1-2.5 2.3-2.5S16.5 11.5 16.5 13V16" />
      </svg>
    ),
  },
];

export default function SocialLinks() {
  return (
    <div className="mt-[14px] flex flex-wrap gap-[14px]">
      {SOCIALS.map((s, i) => (
        <a
          key={s.label}
          href="#"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={s.label}
          // --i staggers the intro animation and the pulsing ring (see before: classes).
          style={{ '--i': i, animationDelay: `${i * 0.1 + 0.2}s` } as CSSProperties}
          className="group relative grid h-10 w-10 animate-sl-in place-items-center rounded-full border border-[#666] bg-[#ffffff0d] text-[.85rem] text-white no-underline transition-all duration-[350ms] ease-[cubic-bezier(.3,1.6,.5,1)] before:absolute before:-inset-px before:animate-sl-pulse before:rounded-full before:border before:border-accent before:opacity-0 before:content-[''] before:[animation-delay:calc(var(--i)*.35s)] hover:-translate-y-[6px] hover:scale-[1.08] hover:border-accent hover:text-accent focus-visible:-translate-y-[6px] focus-visible:scale-[1.08] focus-visible:border-accent focus-visible:text-accent"
        >
          {s.icon}
          <span className="pointer-events-none absolute -bottom-[26px] left-1/2 -translate-x-1/2 translate-y-[6px] whitespace-nowrap text-[.7rem] text-accent opacity-0 transition-all duration-[250ms] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
            {s.label}
          </span>
        </a>
      ))}
    </div>
  );
}
