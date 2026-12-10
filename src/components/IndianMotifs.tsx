import React, { useId } from "react";

export function JaliBackground({ className = "" }: { className?: string }) {
  const patternId = useId();
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    >
      <defs>
        <pattern
          id={patternId}
          width="64"
          height="64"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M32 4 L60 32 L32 60 L4 32 Z"
            fill="none"
            stroke="#B9925A"
            strokeOpacity="0.065"
            strokeWidth="1"
          />
          <path
            d="M32 14 L50 32 L32 50 L14 32 Z"
            fill="none"
            stroke="#B9925A"
            strokeOpacity="0.055"
            strokeWidth="1"
          />
          <circle
            cx="32"
            cy="32"
            r="4.5"
            fill="none"
            stroke="#B9925A"
            strokeOpacity="0.065"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}

export function DiyaFlameIcon({
  className = "h-6 w-6 text-accent",
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" className={className}>
      <path
        d="M14 3.5C14 3.5 10.5 8 10.5 11.2C10.5 13.2 12 14.7 14 14.7C16 14.7 17.5 13.2 17.5 11.2C17.5 8 14 3.5 14 3.5Z"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <path
        d="M5.5 17.5C5.5 21 9.3 23.5 14 23.5C18.7 23.5 22.5 21 22.5 17.5H5.5Z"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <path d="M10.5 23.5H17.5" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

export function DiyaLoader({ label }: { label?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="inline-flex items-center gap-3 text-accent"
    >
      <DiyaFlameIcon className="h-5 w-5 animate-pulse text-accent" />
      {label && <span className="ui-label text-text-muted">{label}</span>}
    </div>
  );
}

export function PaisleyMandalaDivider({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-4 ${className}`}
    >
      <div className="h-[1px] flex-1 bg-border" />
      <svg
        width="56"
        height="22"
        viewBox="0 0 56 22"
        fill="none"
        className="text-accent shrink-0"
      >
        {/* Left subtle paisley curl */}
        <path
          d="M14 11C10 11 7 8.5 7 6C7 4.2 8.6 3.5 10 4.5C11.4 5.5 11 8 14 11Z"
          stroke="currentColor"
          strokeWidth="1"
        />
        {/* Center mandala lotus */}
        <path
          d="M28 2.5C29.8 6 32.5 8.8 36 11C32.5 13.2 29.8 16 28 19.5C26.2 16 23.5 13.2 20 11C23.5 8.8 26.2 6 28 2.5Z"
          stroke="currentColor"
          strokeWidth="1"
        />
        <circle cx="28" cy="11" r="2.2" stroke="currentColor" strokeWidth="1" />
        {/* Right subtle paisley curl */}
        <path
          d="M42 11C46 11 49 13.5 49 16C49 17.8 47.4 18.5 46 17.5C44.6 16.5 45 14 42 11Z"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>
      <div className="h-[1px] flex-1 bg-border" />
    </div>
  );
}

export function ThaliIcon({
  className = "h-5 w-5 text-accent",
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="9" cy="8.5" r="2" stroke="currentColor" strokeWidth="1.1" />
      <circle cx="15" cy="8.5" r="2" stroke="currentColor" strokeWidth="1.1" />
      <circle cx="12" cy="14.5" r="2.6" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

export function HandiIcon({
  className = "h-5 w-5 text-accent",
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path d="M8 7H16" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path
        d="M6.5 9.5C5 11 4.5 13.2 5.2 15.6C6.1 18.2 8.8 19.5 12 19.5C15.2 19.5 17.9 18.2 18.8 15.6C19.5 13.2 19 11 17.5 9.5H6.5Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path d="M9 5.5L10.5 7H13.5L15 5.5" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

export function KatoriIcon({
  className = "h-5 w-5 text-accent",
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M4.5 9.5C4.5 14.5 7.8 18 12 18C16.2 18 19.5 14.5 19.5 9.5H4.5Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path d="M8.5 18H15.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function TandoorIcon({
  className = "h-5 w-5 text-accent",
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M7 20H17L15.8 9.5H8.2L7 20Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path d="M8 9.5H16" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path
        d="M12 3.5C12 3.5 10 5.5 10 7C10 8.1 10.9 8.8 12 8.8C13.1 8.8 14 8.1 14 7C14 5.5 12 3.5 12 3.5Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
    </svg>
  );
}

export function DietarySquareDot({ isVeg }: { isVeg: boolean }) {
  return (
    <span
      title={isVeg ? "Vegetarian" : "Non-Vegetarian"}
      aria-label={isVeg ? "Vegetarian" : "Non-Vegetarian"}
      className={`inline-flex h-4 w-4 items-center justify-center border shrink-0 ${
        isVeg ? "border-emerald-400/90" : "border-rose-400/90"
      }`}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          isVeg ? "bg-emerald-400" : "bg-rose-400"
        }`}
      />
    </span>
  );
}

export function SpiceChilli({
  level,
  label,
}: {
  level: 0 | 1 | 2 | 3;
  label?: string;
}) {
  if (level === 0) return null;
  return (
    <span
      title={label}
      aria-label={label}
      className="inline-flex items-center gap-0.5 text-saffron shrink-0"
    >
      {Array.from({ length: level }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 16 16"
          fill="currentColor"
          className="h-3.5 w-3.5"
          aria-hidden="true"
        >
          <path d="M11.5 2C11 3.2 10 3.7 9 3.8C10.8 4.8 11.7 6.8 11.1 9.2C10.4 11.8 8.2 13.7 4.7 14.1C4.2 14.2 3.9 13.6 4.2 13.2C5.6 11.6 6.7 9.9 6.9 7.8C7.1 6.1 6.7 4.7 6.2 3.9C7.4 3.5 8.5 2.7 9.4 1.6C9.9 1 11.9 1.1 11.5 2Z" />
        </svg>
      ))}
    </span>
  );
}
