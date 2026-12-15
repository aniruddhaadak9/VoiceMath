export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden focusable="false">
      <defs>
        <linearGradient id="vm-logo" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--primary)" />
          <stop offset="1" stopColor="var(--accent)" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="url(#vm-logo)" />
      <g stroke="white" strokeWidth="2.4" strokeLinecap="round">
        <path d="M9 13v6" />
        <path d="M13.5 9.5v13" />
        <path d="M18 12v8" />
        <path d="M22.5 14.5v3" />
      </g>
    </svg>
  );
}
