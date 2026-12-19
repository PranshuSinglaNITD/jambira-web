"use client";

interface JambiraLogoProps {
  className?: string;
  showSubtext?: boolean;
}

export default function JambiraLogo({
  className = "h-12 w-auto",
  showSubtext = false,
}: JambiraLogoProps) {
  return (
    <div className="group inline-flex items-center gap-2.5">
      <div className="relative flex items-center justify-center">
        {/* Soft warm ambient glow behind the J emblem */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full bg-[#FFC107]/45 blur-xl transition-opacity duration-300 group-hover:opacity-90 dark:bg-[#FFC107]/55"
        />

        <svg
          viewBox="0 0 120 140"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`relative z-10 drop-shadow-[0_0_10px_rgba(255,193,7,0.65)] transition-transform duration-300 group-hover:scale-105 ${className}`}
          aria-label="JAMBIRA Logo"
        >
          <defs>
            <linearGradient id="jLiquid" x1="60" y1="30" x2="55" y2="128" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFF04D" />
              <stop offset="50%" stopColor="#FFC107" />
              <stop offset="100%" stopColor="#F97316" />
            </linearGradient>
            <linearGradient id="jRim" x1="35" y1="20" x2="90" y2="132" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFBEB" />
              <stop offset="50%" stopColor="#FDE047" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
            <linearGradient id="mintLeaf" x1="48" y1="22" x2="68" y2="45" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4ADE80" />
              <stop offset="100%" stopColor="#15803D" />
            </linearGradient>
          </defs>

          {/* Citrus Lemon Wheel behind top-right */}
          <g transform="translate(82, 42)">
            <circle r="24" fill="#FDE047" stroke="#FFFBEB" strokeWidth="2.5" />
            <circle r="19" fill="#FACC15" />
            <g stroke="#FEF9C3" strokeWidth="1.8" strokeLinecap="round">
              <line x1="0" y1="-18" x2="0" y2="18" />
              <line x1="-18" y1="0" x2="18" y2="0" />
              <line x1="-13" y1="-13" x2="13" y2="13" />
              <line x1="13" y1="-13" x2="-13" y2="13" />
            </g>
            <circle r="3" fill="#FFFBEB" />
          </g>

          {/* Bent Straw */}
          <path
            d="M44 13 L64 11 C67 11 69 13 69 16 L68 42"
            stroke="#1E293B"
            strokeWidth="6.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M44 13 L64 11 C67 11 69 13 69 16 L68 42"
            stroke="#94A3B8"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.7"
          />

          {/* Mint Leaves */}
          <path
            d="M57 42 C46 36 45 24 52 19 C61 23 64 33 59 42 Z"
            fill="url(#mintLeaf)"
            stroke="#DCFCE7"
            strokeWidth="1.2"
          />
          <path
            d="M61 42 C66 33 74 28 77 31 C76 38 70 43 61 42 Z"
            fill="#16A34A"
            stroke="#DCFCE7"
            strokeWidth="1"
          />

          {/* Outer Glowing J-Glass Silhouette */}
          <path
            d="M44 37
               C44 33 78 33 78 37
               L82 95
               C83 118 66 132 45 132
               C23 132 10 118 10 100
               C10 86 20 77 32 77
               C41 77 47 83 47 91
               C47 96 44 101 38 102
               C39 107 43 109 48 109
               C56 109 60 102 60 92
               L55 44
               Z"
            fill="url(#jLiquid)"
            stroke="url(#jRim)"
            strokeWidth="4"
            strokeLinejoin="round"
          />

          {/* Glass Rim Highlight */}
          <ellipse
            cx="61"
            cy="37"
            rx="17"
            ry="4.5"
            fill="#FEF08A"
            stroke="#FFFFFF"
            strokeWidth="1.8"
          />

          {/* Glossy Liquid Shine Curve */}
          <path
            d="M73 50 L75 94 C76 111 64 123 46 124"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.65"
          />

          {/* Carbonation Fizz Bubbles */}
          <circle cx="56" cy="52" r="4" stroke="#FFFBEB" strokeWidth="1.5" fill="rgba(255,255,255,0.22)" />
          <circle cx="67" cy="56" r="3.2" stroke="#FFFBEB" strokeWidth="1.4" fill="rgba(255,255,255,0.2)" />
          <circle cx="61" cy="65" r="4.5" stroke="#FFFBEB" strokeWidth="1.5" fill="rgba(255,255,255,0.22)" />
          <circle cx="71" cy="70" r="2.6" stroke="#FFFBEB" strokeWidth="1.3" fill="rgba(255,255,255,0.2)" />
          <circle cx="58" cy="78" r="2.2" fill="#FFFBEB" opacity="0.85" />
          <circle cx="66" cy="85" r="1.8" fill="#FFFBEB" opacity="0.8" />
          <circle cx="28" cy="96" r="2.4" fill="#FFFBEB" opacity="0.65" />
        </svg>
      </div>

      {showSubtext && (
        <div className="leading-none">
          <span className="font-display text-lg font-extrabold tracking-tight text-[#00473E] dark:text-white">
            JAMBIRA<sup className="text-[10px] text-[#D97706] dark:text-[#FFC107]">™</sup>
          </span>
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#00473E]/65 dark:text-emerald-300/80">
            Aggarwal Soda
          </p>
        </div>
      )}
    </div>
  );
}