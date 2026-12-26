import { useId } from "react";

// An "A" made from a terminal prompt turned upright, with the cursor as its crossbar.
// public/favicon.svg is the same drawing.
export default function Logo({ className = "" }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="12" y1="48" x2="52" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffb224" />
          <stop offset="0.5" stopColor="#ff5a36" />
          <stop offset="1" stopColor="#a78bfa" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="#15141b" />
      <path d="M15 47 32 16l17 31" fill="none" stroke={`url(#${id})`} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <rect className="logo-cursor" x="25.5" y="41" width="13" height="7" rx="2" fill="#fff8ec" />
    </svg>
  );
}
