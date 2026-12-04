/**
 * A warm, people-free illustration used where a portrait would normally go.
 * Coffee, a sprig of greenery and a soft sun: friendly without showing anyone's face.
 * Fill the parent (which sets the frame, size and shape).
 */
export function CozyArt({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 500"
      className={className}
      role="img"
      aria-label="Illustration of a cup of coffee with plants and a warm sun"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="cozy-sky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#EEF5EE" />
          <stop offset="1" stopColor="#C9DCCB" />
        </linearGradient>
      </defs>

      <rect width="400" height="500" fill="url(#cozy-sky)" />

      {/* sun */}
      <circle cx="302" cy="112" r="58" fill="#F1D8C5" opacity=".95" />
      <circle cx="302" cy="112" r="84" fill="none" stroke="#F1D8C5" strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round" />

      {/* hills */}
      <path d="M-10 352C80 306 150 318 222 344s136 40 200-4v180H-10z" fill="#B9D0BB" />
      <path d="M-10 412C90 374 170 388 250 408s120 26 170-6v110H-10z" fill="#5B7D6C" opacity=".85" />

      {/* saucer */}
      <ellipse cx="200" cy="392" rx="112" ry="17" fill="#FAF8F3" />
      <ellipse cx="200" cy="395" rx="112" ry="17" fill="none" stroke="#345747" strokeWidth="4" opacity=".25" />

      {/* steam */}
      <g fill="none" stroke="#5B7D6C" strokeWidth="5" strokeLinecap="round" opacity=".7">
        <path d="M172 232c-14-16 14-28 0-48" />
        <path d="M204 226c-14-16 14-28 0-50" />
        <path d="M236 232c-14-16 14-28 0-48" />
      </g>

      {/* mug */}
      <path d="M124 262H266V344Q266 392 214 392H176Q124 392 124 344Z" fill="#FFFFFF" stroke="#345747" strokeWidth="6" strokeLinejoin="round" />
      <path d="M124 296H266V320H124Z" fill="#F1D8C5" />
      <path d="M266 290H286Q314 290 314 318Q314 346 286 346H266" fill="none" stroke="#345747" strokeWidth="6" strokeLinejoin="round" />
      <path d="M150 276c6 12 6 26 0 40" fill="none" stroke="#DCE8DC" strokeWidth="6" strokeLinecap="round" />

      {/* little heart */}
      <path
        d="M246 178c-4-6-12-6-14 0-2 6 6 10 14 17 8-7 16-11 14-17-2-6-10-6-14 0z"
        fill="#E6B999"
        transform="translate(-6 -8) scale(1.1)"
      />

      {/* sprig on the left */}
      <path d="M70 392C58 340 66 296 96 252" fill="none" stroke="#345747" strokeWidth="4" strokeLinecap="round" opacity=".7" />
      <path d="M66 344c-30-4-44-22-46-44 28 2 44 16 46 44z" fill="#5B7D6C" opacity=".8" />
      <path d="M68 320c22-4 34-18 34-38-24 2-34 16-34 38z" fill="#345747" opacity=".6" />
      <path d="M78 290c-24-4-34-18-34-34 24 2 34 14 34 34z" fill="#5B7D6C" opacity=".75" />

      {/* sprig on the right */}
      <path d="M338 392C350 344 340 306 312 270" fill="none" stroke="#345747" strokeWidth="4" strokeLinecap="round" opacity=".7" />
      <path d="M342 350c28-4 42-20 44-42-28 2-42 16-44 42z" fill="#5B7D6C" opacity=".8" />
      <path d="M338 330c-20-6-30-20-30-38 22 4 30 18 30 38z" fill="#345747" opacity=".6" />

      {/* sparkle */}
      <path d="M84 120c2 14 6 18 18 20-12 2-16 6-18 20-2-14-6-18-18-20 12-2 16-6 18-20z" fill="#E6B999" />
      <circle cx="150" cy="170" r="4" fill="#E6B999" />
      <circle cx="338" cy="206" r="3" fill="#5B7D6C" />
    </svg>
  );
}
