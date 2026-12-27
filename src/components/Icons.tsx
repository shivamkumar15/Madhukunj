interface IconProps {
  className?: string;
}

export function LeafSprigIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M5 19c1-7 6-12 14-14-1 8-6 13-14 14Z"
        fill="currentColor"
        fillOpacity="0.9"
      />
      <path
        d="M5 19c3.5-3.5 7-7 11-11"
        stroke="#01205A"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function GoldLeafIcon({ className = 'w-7 h-7' }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 26C9 26 5 20.5 5 14c4 0 7.5 2 10 5.5C15.5 13 18.5 8 24 5c2.5 6.5 1.5 15.5-5 19.5A9 9 0 0 1 16 26Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M16 26V15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path
        d="M16 14c-1.5-2.8-2.5-5.5 0-8.5 2.5 3 1.5 5.7 0 8.5Z"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HeroFactoryFreshIcon({ className = 'w-14 h-14' }: IconProps) {
  return (
    <svg viewBox="0 0 56 56" fill="none" className={className} aria-hidden="true">
      <circle cx="28" cy="28" r="24" stroke="#6E4E1B" strokeWidth="1.6" />
      <path
        d="M28 38c-6.5 0-11-4.8-11-11.2 4 .2 7.2 2.2 9.2 5.4.2-6.2 2.6-10.6 7.8-13.2 2.2 5.4 1.6 12.6-3.4 16.8-.8.7-1.6 1.5-2.6 2.2Z"
        fill="#A67A2E"
        fillOpacity="0.18"
        stroke="#6E4E1B"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M28 19c1.2 2.6 1.4 5.8 0 8.6-1.4-2.8-1.2-6 0-8.6Z"
        fill="#6E4E1B"
      />
      <path d="M28 38V24" stroke="#6E4E1B" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M22.5 31c1.8 1 3.6 2.6 5.5 4.8" stroke="#6E4E1B" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M33.5 29c-2 1.2-3.8 3-5.5 5.2" stroke="#6E4E1B" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function HeroLessPackagingIcon({ className = 'w-14 h-14' }: IconProps) {
  return (
    <svg viewBox="0 0 56 56" fill="none" className={className} aria-hidden="true">
      <circle cx="28" cy="28" r="24" stroke="#6E4E1B" strokeWidth="1.6" />
      <path
        d="M28 16l10.5 5.8v12.4L28 40l-10.5-5.8V21.8L28 16Z"
        stroke="#6E4E1B"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M17.5 21.8L28 27.8l10.5-6" stroke="#6E4E1B" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M28 27.8V40" stroke="#6E4E1B" strokeWidth="1.5" strokeLinecap="round" />
      <path
        d="M28 27c2.8-3.8 6-4.2 8.2-3-1.4 3.4-4 5-8.2 3Z"
        fill="#A67A2E"
        fillOpacity="0.25"
        stroke="#6E4E1B"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HeroHonestPriceIcon({ className = 'w-14 h-14' }: IconProps) {
  return (
    <svg viewBox="0 0 56 56" fill="none" className={className} aria-hidden="true">
      <circle cx="28" cy="28" r="24" stroke="#6E4E1B" strokeWidth="1.6" />
      <path
        d="M21 19h14M21 24.5h14M25 19c4.5 0 7.2 2.4 7.2 5.7 0 3.5-2.7 5.8-7.4 5.8H21l9.5 8.5"
        stroke="#6E4E1B"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HeroMoreValueIcon({ className = 'w-14 h-14' }: IconProps) {
  return (
    <svg viewBox="0 0 56 56" fill="none" className={className} aria-hidden="true">
      <circle cx="28" cy="28" r="24" stroke="#6E4E1B" strokeWidth="1.6" />
      <path
        d="M21.5 19.5h13L40 26.5 28 39.5 16 26.5l5.5-7Z"
        stroke="#6E4E1B"
        strokeWidth="1.6"
        strokeLinejoin="round"
        fill="#A67A2E"
        fillOpacity="0.14"
      />
      <path d="M16 26.5h24" stroke="#6E4E1B" strokeWidth="1.4" />
      <path d="M21.5 19.5L24.2 26.5 28 39.5l3.8-13 2.7-7" stroke="#6E4E1B" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  );
}

export function LotusMotifIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 36 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M18 3c2.8 4 4.2 8.2 4.2 12 0 2.6-1.8 4.6-4.2 5.4-2.4-.8-4.2-2.8-4.2-5.4 0-3.8 1.4-8 4.2-12Z"
        fill="currentColor"
      />
      <path
        d="M14.2 19.5c-3.6-.3-6.6-2.8-7.4-7.4 3.5.3 6.2 2.4 7.8 5.6"
        fill="currentColor"
        fillOpacity="0.88"
      />
      <path
        d="M21.8 19.5c3.6-.3 6.6-2.8 7.4-7.4-3.5.3-6.2 2.4-7.8 5.6"
        fill="currentColor"
        fillOpacity="0.88"
      />
      <path
        d="M11 20.5c-3.2.2-6.2-.8-8-3 2.4-1.2 5.3-.8 7.8 1.2"
        fill="currentColor"
        fillOpacity="0.7"
      />
      <path
        d="M25 20.5c3.2.2 6.2-.8 8-3-2.4-1.2-5.3-.8-7.8 1.2"
        fill="currentColor"
        fillOpacity="0.7"
      />
    </svg>
  );
}

export function TrustTrophyIcon({ className = 'w-8 h-8' }: IconProps) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <path
        d="M11 7h14v9c0 4.4-3.1 7.6-7 7.6s-7-3.2-7-7.6V7Z"
        fill="#9D6F22"
      />
      <path
        d="M11 10H7.5c0 4.2 1.8 6.4 4.2 7.2M25 10h3.5c0 4.2-1.8 6.4-4.2 7.2"
        stroke="#9D6F22"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path d="M18 23.6v5M13 29h10" stroke="#9D6F22" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

export function TrustShieldIcon({ className = 'w-8 h-8' }: IconProps) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <path
        d="M18 5l11 4.4v8.2c0 6.8-4.5 11.4-11 13.8C11.5 29 7 24.4 7 17.6V9.4L18 5Z"
        fill="#01205A"
      />
      <path
        d="M13 18.2l3.4 3.4 6.8-7"
        stroke="#FDF4E4"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TrustGiftIcon({ className = 'w-8 h-8' }: IconProps) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <rect x="6" y="13" width="24" height="5" rx="1.2" fill="#01205A" />
      <path d="M8.5 18h19v11.5a1.5 1.5 0 0 1-1.5 1.5H10a1.5 1.5 0 0 1-1.5-1.5V18Z" fill="#01205A" />
      <path d="M18 13v18M6 15.5h24" stroke="#FDF4E4" strokeWidth="2" />
      <path
        d="M18 13c-1.8-4.2-6.5-5.6-7.6-3.2-.8 1.8 1.8 3.2 7.6 3.2Zm0 0c1.8-4.2 6.5-5.6 7.6-3.2.8 1.8-1.8 3.2-7.6 3.2Z"
        stroke="#01205A"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function GoldBadgeOutline({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#DFBC6E] text-[#DFBC6E] sm:h-[54px] sm:w-[54px]">
      {children}
    </span>
  );
}

export function CornerLotusArt({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 140"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <g stroke="rgba(162, 189, 232, 0.2)" strokeWidth="1.2">
        <path d="M90 120C68 96 62 62 90 22c28 40 22 74 0 98Z" />
        <path d="M90 120C54 102 36 74 44 38c26 16 40 46 46 82Z" />
        <path d="M90 120c36-18 54-46 46-82-26 16-40 46-46 82Z" />
        <path d="M90 120C44 114 14 96 8 68c32 2 58 20 82 52Z" />
        <path d="M90 120c46-6 76-24 82-52-32 2-58 20-82 52Z" />
        <path d="M22 128c24-10 46-12 68-8 22-4 44-2 68 8" />
      </g>
    </svg>
  );
}
