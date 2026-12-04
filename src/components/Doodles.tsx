import type { SVGProps } from "react";

/** Small hand-drawn style SVG accents used around the site. All decorative. */

type P = SVGProps<SVGSVGElement>;

export function Squiggle(props: P) {
  return (
    <svg viewBox="0 0 220 14" fill="none" aria-hidden="true" {...props}>
      <path
        d="M3 9c18-8 30 6 48-1s30 5 50-1 32 5 52-1 30 4 62-2"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CurvyArrow(props: P) {
  return (
    <svg viewBox="0 0 90 70" fill="none" aria-hidden="true" {...props}>
      <path
        d="M6 8c26-6 56 6 62 34 1 6 0 12-2 18"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M52 52l14 10 8-15" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Sparkle(props: P) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" {...props}>
      <path
        d="M20 4c1 9 4 13 16 16-12 3-15 7-16 16-1-9-4-13-16-16 12-3 15-7 16-16z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Sprig(props: P) {
  return (
    <svg viewBox="0 0 120 160" fill="none" aria-hidden="true" {...props}>
      <path d="M60 156C58 110 62 70 74 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M61 126c-22-2-36-14-40-34 22 0 38 10 40 34z" fill="currentColor" opacity=".55" />
      <path d="M63 100c22-2 36-16 38-36-22 2-36 14-38 36z" fill="currentColor" opacity=".7" />
      <path d="M66 70c-20-2-32-14-34-32 20 2 32 12 34 32z" fill="currentColor" opacity=".5" />
      <path d="M70 46c16-2 26-12 28-28-16 2-26 10-28 28z" fill="currentColor" opacity=".8" />
    </svg>
  );
}

export function Heart(props: P) {
  return (
    <svg viewBox="0 0 32 30" fill="none" aria-hidden="true" {...props}>
      <path
        d="M16 27C5 19 2 13 3 8.5 4.2 3.5 10.5 2 14 6.5l2 2.5 2-2.5C21.5 2 27.800 3.500 29 8.500c1 4.500-2 10.500-13 18.500z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Loose organic shape for backgrounds. */
export function BlobShape({ className, ...rest }: P) {
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true" className={className} {...rest}>
      <path
        fill="currentColor"
        d="M311 61c46 33 80 91 74 146-6 56-52 110-107 135-55 26-120 22-169-9C60 302 28 245 33 190 38 134 80 80 133 53c53-27 132-25 178 8z"
      />
    </svg>
  );
}

export function WavyEdge({ className, flip }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
      style={flip ? { transform: "scaleY(-1)" } : undefined}
    >
      <path
        fill="currentColor"
        d="M0 40c120 36 240 40 360 14s240-52 360-44 240 44 360 48 240-26 360-34v56H0z"
      />
    </svg>
  );
}
