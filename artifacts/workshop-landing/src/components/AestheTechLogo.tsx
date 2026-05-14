interface AestheTechLogoProps {
  size?: "sm" | "md" | "lg";
  variant?: "default" | "light";
}

export function AestheTechLogo({ size = "md", variant = "default" }: AestheTechLogoProps) {
  const iconSizes = { sm: 28, md: 36, lg: 44 };
  const textSizes = { sm: "text-base", md: "text-xl", lg: "text-2xl" };
  const iconSize = iconSizes[size];

  const textColor = variant === "light" ? "text-white" : "text-slate-900";
  const subColor = variant === "light" ? "text-white/60" : "text-slate-400";

  return (
    <div className="flex items-center gap-2.5">
      {/* Icon mark — stylised "A" geometric shape */}
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="logoGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
        </defs>
        {/* Outer rounded square */}
        <rect width="40" height="40" rx="10" fill="url(#logoGrad)" />
        {/* Stylised "A" letterform */}
        <path
          d="M20 9L30 31H24.5L20 20.5L15.5 31H10L20 9Z"
          fill="white"
          fillOpacity="0.95"
        />
        {/* Cross-bar */}
        <rect x="14" y="23" width="12" height="2.5" rx="1.25" fill="white" fillOpacity="0.5" />
      </svg>

      {/* Wordmark */}
      <div className="flex flex-col leading-none">
        <span className={`${textSizes[size]} font-bold tracking-tight ${textColor}`}>
          Aesthe<span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">Tech</span>
        </span>
        <span className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${subColor} mt-0.5`}>
          Solutions
        </span>
      </div>
    </div>
  );
}
