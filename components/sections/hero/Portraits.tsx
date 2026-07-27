export function BearPortrait({ integrated = false }: { integrated?: boolean }) {
  return (
    <div
      className={`relative h-full w-full overflow-hidden ${
        integrated ? "" : "min-h-[280px] md:min-h-[380px] lg:min-h-[440px]"
      }`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a1208] via-[#0d0a06] to-black" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,_rgba(80,50,20,0.15)_0%,_transparent_60%)]" />

      <div className="absolute inset-0 flex items-end justify-end pr-0 pb-0">
        <svg
          viewBox="0 0 320 400"
          className="h-[95%] w-auto translate-x-[8%] text-white/[0.12]"
          fill="currentColor"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="bearRim" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fff" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <ellipse cx="200" cy="360" rx="90" ry="12" opacity="0.2" />
          <ellipse cx="180" cy="280" rx="100" ry="70" />
          <circle cx="240" cy="200" r="55" />
          <circle cx="220" cy="175" r="18" />
          <circle cx="255" cy="175" r="18" />
          <ellipse cx="270" cy="210" rx="20" ry="14" opacity="0.7" />
          <rect x="130" y="310" width="22" height="55" rx="8" opacity="0.8" />
          <rect x="165" y="320" width="22" height="48" rx="8" opacity="0.8" />
          <rect x="200" y="310" width="22" height="55" rx="8" opacity="0.8" />
          <rect x="230" y="320" width="22" height="48" rx="8" opacity="0.8" />
          <path
            d="M160 240 Q200 200 250 230"
            fill="none"
            stroke="url(#bearRim)"
            strokeWidth="2"
          />
        </svg>
      </div>

      {!integrated && (
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent" />
      )}
    </div>
  );
}

export function HuskyPortrait({ integrated = false }: { integrated?: boolean }) {
  return (
    <div
      className={`relative h-full w-full overflow-hidden ${
        integrated ? "" : "min-h-[280px] md:min-h-[380px] lg:min-h-[440px]"
      }`}
    >
      <div className="absolute inset-0 bg-gradient-to-bl from-[#101018] via-[#0a0a0e] to-black" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,_rgba(255,59,48,0.06)_0%,_transparent_60%)]" />

      <div className="absolute inset-0 flex items-end justify-start pl-0 pb-0">
        <svg
          viewBox="0 0 320 400"
          className="h-[95%] w-auto -translate-x-[8%] scale-x-[-1] text-white/[0.18]"
          fill="currentColor"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="huskyRim" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ff3b30" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <ellipse cx="160" cy="370" rx="80" ry="10" opacity="0.25" />
          <ellipse cx="170" cy="290" rx="85" ry="60" />
          <circle cx="200" cy="195" r="48" />
          <path d="M175 165 L160 120 L190 155 Z" />
          <path d="M225 160 L245 115 L230 150 Z" />
          <ellipse cx="185" cy="190" rx="6" ry="7" fill="#0a0a0e" opacity="0.6" />
          <ellipse cx="215" cy="188" rx="6" ry="7" fill="#0a0a0e" opacity="0.6" />
          <rect x="140" y="320" width="20" height="55" rx="7" opacity="0.9" />
          <rect x="175" y="325" width="20" height="50" rx="7" opacity="0.9" />
          <rect x="205" y="318" width="20" height="58" rx="7" opacity="0.9" />
          <path
            d="M150 250 Q180 220 210 245"
            fill="none"
            stroke="url(#huskyRim)"
            strokeWidth="2"
          />
        </svg>
      </div>

      {!integrated && (
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent" />
      )}
    </div>
  );
}
