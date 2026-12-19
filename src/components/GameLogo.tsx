import React from 'react';

interface GameLogoProps {
  size?: number;
  className?: string;
}

export const GameLogo: React.FC<GameLogoProps> = ({ size = 136, className = '' }) => {
  return (
    <div
      style={{ width: size, height: size }}
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      aria-hidden="true"
    >
      {/* Ambient radiant halo */}
      <div className="animate-lantern-glow pointer-events-none absolute inset-2 rounded-full bg-gradient-to-tr from-sky-400/35 via-emerald-300/25 to-amber-300/35 blur-xl" />

      <svg
        width={size}
        height={size}
        viewBox="0 0 160 160"
        className="relative drop-shadow-[0_12px_26px_rgba(6,16,32,0.65)]"
      >
        <defs>
          <linearGradient id="logoSkyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0F2C4C" />
            <stop offset="52%" stopColor="#1D4E72" />
            <stop offset="100%" stopColor="#3B2A1E" />
          </linearGradient>
          <linearGradient id="logoRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#BAE6FD" />
            <stop offset="50%" stopColor="#6EE7B7" />
            <stop offset="100%" stopColor="#FDE047" />
          </linearGradient>
          <linearGradient id="logoCrystalGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="60%" stopColor="#7DD3FC" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
          <linearGradient id="logoDuneGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
          <clipPath id="logoInnerClip">
            <circle cx="80" cy="80" r="46" />
          </clipPath>
        </defs>

        {/* Outer slowly rotating celestial snowflake-compass ring */}
        <g className="animate-logo-spin">
          <circle
            cx="80"
            cy="80"
            r="68"
            fill="none"
            stroke="url(#logoRingGrad)"
            strokeWidth="1.8"
            strokeDasharray="10 6"
            strokeOpacity="0.65"
          />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 80 80)`}>
              <polygon points="80,5 83.5,14 80,18 76.5,14" fill="#E0F2FE" fillOpacity="0.92" />
              <circle cx="80" cy="22" r="1.8" fill="#FDE047" />
            </g>
          ))}
        </g>

        {/* Reverse-orbiting glowing bubbles & stars */}
        <g className="animate-logo-orbit">
          <circle
            cx="80"
            cy="80"
            r="56"
            fill="none"
            stroke="#BAE6FD"
            strokeWidth="1"
            strokeOpacity="0.32"
          />
          {/* Orbiting ice bubble */}
          <circle cx="80" cy="24" r="6" fill="#BAE6FD" stroke="#FFFFFF" strokeWidth="1.2" />
          <circle cx="78.5" cy="22.5" r="2" fill="#FFFFFF" />
          {/* Orbiting golden desert orb */}
          <circle cx="80" cy="136" r="5.5" fill="#FDE047" stroke="#FEF9C3" strokeWidth="1.2" />
          <circle cx="78.5" cy="134.5" r="1.8" fill="#FFFFFF" />
          {/* Orbiting aurora star */}
          <circle cx="24" cy="80" r="4" fill="#6EE7B7" />
          <circle cx="136" cy="80" r="3.5" fill="#A5B4FC" />
        </g>

        {/* Central floating sanctuary crest */}
        <g className="animate-float-slow">
          {/* Outer jewel border */}
          <circle
            cx="80"
            cy="80"
            r="48"
            fill="url(#logoSkyGrad)"
            stroke="url(#logoRingGrad)"
            strokeWidth="3"
          />

          <g clipPath="url(#logoInnerClip)">
            {/* Aurora arc */}
            <path
              d="M28,64 Q60,42 86,58 T134,50"
              fill="none"
              stroke="#6EE7B7"
              strokeWidth="6"
              strokeOpacity="0.4"
              strokeLinecap="round"
            />
            {/* Crescent moon */}
            <path
              d="M52,44 A8,8 0 1,0 62,53 A6.2,6.2 0 1,1 52,44 Z"
              fill="#FEF08A"
              fillOpacity="0.92"
            />
            {/* Twinkling polar stars */}
            <circle cx="102" cy="48" r="2" fill="#FFFFFF" className="animate-twinkle" />
            <circle
              cx="112"
              cy="60"
              r="1.4"
              fill="#BAE6FD"
              className="animate-twinkle"
              style={{ animationDelay: '0.9s' }}
            />
            {/* Glacial mountain peaks */}
            <polygon points="32,96 58,64 82,96" fill="#BAE6FD" fillOpacity="0.88" />
            <polygon points="58,64 68,78 52,78" fill="#FFFFFF" />
            {/* Warm golden dune curve */}
            <path d="M58,98 Q92,76 132,98 L132,128 L30,128 Z" fill="url(#logoDuneGrad)" fillOpacity="0.9" />
            {/* Calm oasis water reflection */}
            <path d="M30,96 Q80,90 130,96 L130,128 L30,128 Z" fill="#0EA5E9" fillOpacity="0.34" />
            <ellipse cx="80" cy="105" rx="26" ry="3.5" fill="#E0F2FE" fillOpacity="0.45" />
          </g>

          {/* Center radiant prism star */}
          <polygon
            points="80,55 86,74 105,80 86,86 80,105 74,86 55,80 74,74"
            fill="url(#logoCrystalGrad)"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <circle cx="80" cy="80" r="4.2" fill="#FEF08A" />
        </g>
      </svg>
    </div>
  );
};
