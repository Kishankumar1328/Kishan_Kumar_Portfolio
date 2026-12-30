'use client';

interface IllustrationProps {
  categoryId: string;
}

export function SkillIllustration({ categoryId }: IllustrationProps) {
  switch (categoryId) {
    case 'languages':
      return (
        <svg
          viewBox="0 0 140 130"
          fill="none"
          aria-hidden="true"
          className="w-24 sm:w-28 h-auto shrink-0 transition-transform duration-500 ease-out group-hover:-translate-y-1.5 group-hover:rotate-[-4deg]"
        >
          <defs>
            <linearGradient id="key-top" x1="25" y1="20" x2="115" y2="100" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#FFFFFF" />
              <stop offset="1" stopColor="#D1E3F5" />
            </linearGradient>
            <linearGradient id="key-side" x1="20" y1="75" x2="115" y2="118" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#BACFE3" />
              <stop offset="1" stopColor="#94B2CC" />
            </linearGradient>
            <radialGradient id="key-glow" cx="50%" cy="88%" r="50%">
              <stop offset="0" stopColor="#424B84" stopOpacity="0.22" />
              <stop offset="1" stopColor="#424B84" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="72" cy="112" rx="46" ry="12" fill="url(#key-glow)" />
          <g transform="rotate(-11 70 65)">
            <path
              d="M24 38 C24 30 30 24 38 24 H102 C110 24 116 30 116 38 V88 C116 98 108 106 98 106 H42 C32 106 24 98 24 88 Z"
              fill="url(#key-side)"
              stroke="#82A0BC"
              strokeWidth="1.2"
            />
            <rect
              x="29"
              y="26"
              width="82"
              height="64"
              rx="13"
              fill="url(#key-top)"
              stroke="#FFFFFF"
              strokeWidth="1.4"
            />
            <path
              d="M57 50 L45 58 L57 66 M83 50 L95 58 L83 66 M74 47 L66 69"
              stroke="#424B84"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      );

    case 'genai-agentic':
      return (
        <svg
          viewBox="0 0 210 210"
          fill="none"
          aria-hidden="true"
          className="w-40 sm:w-48 h-auto shrink-0 transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        >
          <defs>
            <radialGradient id="hub-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0" stopColor="#D1E3F5" stopOpacity="0.85" />
              <stop offset="1" stopColor="#D1E3F5" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="cube-face-1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#FFFFFF" />
              <stop offset="1" stopColor="#D1E3F5" />
            </linearGradient>
            <linearGradient id="cube-face-2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#D9CBE8" />
              <stop offset="1" stopColor="#AEBAD6" />
            </linearGradient>
          </defs>
          <circle cx="105" cy="110" r="56" fill="url(#hub-glow)" />
          <path
            d="M42 74 L105 110 M42 152 L105 110 M168 58 L105 110 M168 158 L105 110"
            stroke="#457295"
            strokeWidth="2.2"
            strokeOpacity="0.7"
          />
          {[
            { x: 42, y: 74, s: 0.56 },
            { x: 42, y: 152, s: 0.54 },
            { x: 168, y: 58, s: 0.52 },
            { x: 168, y: 158, s: 0.56 },
          ].map((c, idx) => (
            <g
              key={idx}
              transform={`translate(${c.x}, ${c.y}) scale(${c.s})`}
            >
              <polygon points="0,-28 24,-14 0,0 -24,-14" fill="url(#cube-face-1)" stroke="#424B84" strokeOpacity="0.45" />
              <polygon points="-24,-14 0,0 0,28 -24,14" fill="url(#cube-face-2)" stroke="#8EA5C4" />
              <polygon points="24,-14 0,0 0,28 24,14" fill="#CDE9E3" stroke="#70A8AB" strokeOpacity="0.65" />
            </g>
          ))}
          <g transform="translate(105, 110)">
            <polygon points="0,-36 32,-18 0,0 -32,-18" fill="url(#cube-face-1)" stroke="#424B84" strokeWidth="1.4" />
            <polygon points="-32,-18 0,0 0,36 -32,18" fill="url(#cube-face-2)" stroke="#70A8AB" strokeWidth="1.2" />
            <polygon points="32,-18 0,0 0,36 32,18" fill="#CDE9E3" stroke="#424B84" strokeWidth="1.3" />
          </g>
        </svg>
      );

    case 'ml-dl':
      return (
        <svg
          viewBox="0 0 150 150"
          fill="none"
          aria-hidden="true"
          className="w-28 sm:w-32 h-auto shrink-0 transition-transform duration-500 ease-out group-hover:-translate-y-1.5"
        >
          <defs>
            <linearGradient id="plane-grad" x1="20" y1="20" x2="130" y2="120" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="1" stopColor="#D1E3F5" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          {[96, 68, 40].map((y, idx) => (
            <polygon
              key={y}
              points={`75,${y - 22} 126,${y} 75,${y + 22} 24,${y}`}
              fill="url(#plane-grad)"
              stroke={idx === 2 ? '#424B84' : '#70A8AB'}
              strokeOpacity={idx === 2 ? 0.75 : 0.6}
              strokeWidth="1.4"
            />
          ))}
          <path
            d="M54 40 L94 42 L76 68 L52 68 L74 96 L96 72 M54 40 L76 68"
            stroke="#457295"
            strokeWidth="1.6"
          />
          {[
            [54, 40],
            [94, 42],
            [52, 68],
            [76, 68],
            [96, 72],
            [74, 96],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="4" fill="#424B84" />
          ))}
        </svg>
      );

    case 'cv-nlp':
      return (
        <svg
          viewBox="0 0 150 140"
          fill="none"
          aria-hidden="true"
          className="w-28 sm:w-32 h-auto shrink-0 transition-transform duration-500 ease-out group-hover:scale-[1.05]"
        >
          <defs>
            <radialGradient id="lens-glass" cx="42%" cy="38%" r="58%">
              <stop offset="0" stopColor="#D1E3F5" />
              <stop offset="0.55" stopColor="#70A8AB" />
              <stop offset="1" stopColor="#424B84" />
            </radialGradient>
          </defs>
          <ellipse cx="76" cy="70" rx="52" ry="54" fill="#F5F2ED" stroke="#9EB9D4" strokeWidth="1.5" />
          <ellipse cx="78" cy="70" rx="45" ry="47" fill="#D1E3F5" stroke="#70A8AB" strokeWidth="1.4" />
          <circle cx="80" cy="70" r="36" fill="url(#lens-glass)" stroke="#457295" strokeWidth="1.5" />
          <circle cx="80" cy="70" r="24" fill="none" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="1.4" />
          <circle cx="80" cy="70" r="14" fill="#101C2A" stroke="#70A8AB" />
          <path
            d="M54 52 C62 41 78 37 92 42"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeOpacity="0.85"
          />
          <circle cx="71" cy="60" r="3.5" fill="#FFFFFF" fillOpacity="0.8" />
        </svg>
      );

    case 'frontend':
      return (
        <svg
          viewBox="0 0 160 130"
          fill="none"
          aria-hidden="true"
          className="w-28 sm:w-32 h-auto shrink-0 transition-transform duration-500 ease-out group-hover:-translate-y-1.5 group-hover:rotate-[2deg]"
        >
          <defs>
            <linearGradient id="win-bg" x1="20" y1="20" x2="140" y2="110" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#FFFFFF" />
              <stop offset="1" stopColor="#E4EFF8" />
            </linearGradient>
          </defs>
          <g transform="skewY(-5) rotate(-4 80 65)">
            <rect x="20" y="24" width="118" height="82" rx="11" fill="url(#win-bg)" stroke="#89ABC9" strokeWidth="1.5" />
            <line x1="20" y1="43" x2="138" y2="43" stroke="#B7CFE4" strokeWidth="1.2" />
            <circle cx="33" cy="33.5" r="3" fill="#424B84" />
            <circle cx="43" cy="33.5" r="3" fill="#70A8AB" />
            <circle cx="53" cy="33.5" r="3" fill="#D1E3F5" />
            <rect x="31" y="54" width="52" height="39" rx="6" fill="#D1E3F5" stroke="#89ABC9" />
            <polygon points="39,85 52,68 63,79 70,73 77,85" fill="#457295" fillOpacity="0.85" />
            <rect x="92" y="56" width="35" height="6" rx="3" fill="#424B84" fillOpacity="0.8" />
            <rect x="92" y="68" width="28" height="5" rx="2.5" fill="#A6C1D9" />
            <rect x="92" y="79" width="32" height="5" rx="2.5" fill="#A6C1D9" />
          </g>
        </svg>
      );

    case 'backend':
      return (
        <svg
          viewBox="0 0 155 130"
          fill="none"
          aria-hidden="true"
          className="w-28 sm:w-32 h-auto shrink-0 transition-transform duration-500 ease-out group-hover:-translate-y-1.5"
        >
          {[72, 36].map((y, idx) => (
            <g key={y}>
              <polygon
                points={`24,${y + 12} 84,${y - 4} 134,${y + 10} 74,${y + 28}`}
                fill="#FFFFFF"
                stroke="#85A7C4"
                strokeWidth="1.2"
              />
              <polygon
                points={`24,${y + 12} 74,${y + 28} 74,${y + 44} 24,${y + 28}`}
                fill="#D1E3F5"
                stroke="#70A8AB"
              />
              <polygon
                points={`74,${y + 28} 134,${y + 10} 134,${y + 26} 74,${y + 44}`}
                fill="#CDE9E3"
                stroke="#70A8AB"
              />
              <circle cx="34" cy={y + 22} r="2.2" fill="#424B84" />
              <circle cx="42" cy={y + 24.5} r="2.2" fill="#457295" />
              <circle cx="50" cy={y + 27} r="2.2" fill={idx === 1 ? '#424B84' : '#70A8AB'} />
            </g>
          ))}
        </svg>
      );

    case 'data-db':
      return (
        <svg
          viewBox="0 0 140 140"
          fill="none"
          aria-hidden="true"
          className="w-24 sm:w-28 h-auto shrink-0 transition-transform duration-500 ease-out group-hover:-translate-y-1.5"
        >
          <defs>
            <linearGradient id="db-body" x1="30" y1="30" x2="110" y2="110" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#D1E3F5" />
              <stop offset="1" stopColor="#CDE9E3" />
            </linearGradient>
          </defs>
          <path
            d="M32 38 V102 C32 112 50 119 70 119 C90 119 108 112 108 102 V38 Z"
            fill="url(#db-body)"
            stroke="#70A8AB"
            strokeWidth="1.4"
          />
          <ellipse cx="70" cy="38" rx="38" ry="13" fill="#FFFFFF" stroke="#457295" strokeWidth="1.4" />
          <path d="M32 60 C32 69 50 75 70 75 C90 75 108 69 108 60" stroke="#424B84" strokeWidth="2.2" strokeOpacity="0.7" />
          <path d="M32 82 C32 91 50 97 70 97 C90 97 108 91 108 82" stroke="#457295" strokeWidth="2.2" strokeOpacity="0.75" />
        </svg>
      );

    case 'data-viz':
      return (
        <svg
          viewBox="0 0 160 135"
          fill="none"
          aria-hidden="true"
          className="w-28 sm:w-32 h-auto shrink-0 transition-transform duration-500 ease-out group-hover:-translate-y-1.5"
        >
          <defs>
            <linearGradient id="viz-card" x1="20" y1="20" x2="140" y2="115" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#FFFFFF" />
              <stop offset="1" stopColor="#D1E3F5" />
            </linearGradient>
          </defs>
          <rect
            x="18"
            y="22"
            width="124"
            height="92"
            rx="14"
            fill="url(#viz-card)"
            stroke="#89ABC9"
            strokeWidth="1.4"
          />
          <rect x="34" y="72" width="14" height="28" rx="4" fill="#CDE9E3" stroke="#70A8AB" strokeWidth="1.1" />
          <rect x="56" y="56" width="14" height="44" rx="4" fill="#D1E3F5" stroke="#457295" strokeWidth="1.1" />
          <rect x="78" y="64" width="14" height="36" rx="4" fill="#D9CBE8" stroke="#424B84" strokeOpacity="0.65" strokeWidth="1.1" />
          <rect x="100" y="42" width="14" height="58" rx="4" fill="#424B84" fillOpacity="0.88" />
          <path
            d="M36 62 L62 46 L86 52 L114 33"
            stroke="#70A8AB"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {[
            [36, 62],
            [62, 46],
            [86, 52],
            [114, 33],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="3.4" fill="#FFFFFF" stroke="#424B84" strokeWidth="1.6" />
          ))}
        </svg>
      );

    default:
      return (
        <svg
          viewBox="0 0 165 130"
          fill="none"
          aria-hidden="true"
          className="w-28 sm:w-32 h-auto shrink-0 transition-transform duration-500 ease-out group-hover:-translate-y-1.5"
        >
          <defs>
            <radialGradient id="cloud-aura" cx="50%" cy="35%" r="50%">
              <stop offset="0" stopColor="#D9CBE8" stopOpacity="0.85" />
              <stop offset="1" stopColor="#D9CBE8" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="cloud-fill" x1="40" y1="30" x2="120" y2="110" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#FFFFFF" />
              <stop offset="1" stopColor="#D1E3F5" />
            </linearGradient>
          </defs>
          <circle cx="84" cy="54" r="46" fill="url(#cloud-aura)" />
          <path
            d="M46 98 H120 C134 98 144 87 144 74 C144 62 135 52 123 51 C119 35 104 24 87 24 C68 24 53 38 51 56 C37 58 26 69 26 83 C26 91 35 98 46 98 Z"
            fill="url(#cloud-fill)"
            stroke="#457295"
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />
        </svg>
      );
  }
}
