import React, { useId } from 'react';
import { FrostOrb, OrbKind } from '../types/game';

interface FrostOrbsLayerProps {
  orbs: FrostOrb[];
  dangerLabel: string;
  jumpLabel: string;
  isDesert?: boolean;
  hudBottomPx?: number;
}

export const CoinIcon: React.FC<{ size?: number; className?: string }> = ({
  size = 16,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const rimId = `coinRim-${uid}`;
  const faceId = `coinFace-${uid}`;
  const recessId = `coinRecess-${uid}`;
  const crestId = `coinCrest-${uid}`;
  const clipId = `coinClip-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={rimId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF9C3" />
          <stop offset="45%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
        <radialGradient id={faceId} cx="32%" cy="28%" r="76%">
          <stop offset="0%" stopColor="#FFFBEB" />
          <stop offset="28%" stopColor="#FEF08A" />
          <stop offset="68%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </radialGradient>
        <linearGradient id={recessId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B45309" stopOpacity="0.85" />
          <stop offset="55%" stopColor="#D97706" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FEF08A" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id={crestId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFBEB" />
          <stop offset="55%" stopColor="#FDE047" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <clipPath id={clipId}>
          <circle cx="18" cy="18" r="14.5" />
        </clipPath>
      </defs>

      <ellipse cx="18" cy="19.6" rx="15.2" ry="15" fill="#92400E" />
      <circle
        cx="18"
        cy="17.8"
        r="15"
        fill={`url(#${faceId})`}
        stroke={`url(#${rimId})`}
        strokeWidth="2.2"
      />
      <circle
        cx="18"
        cy="17.8"
        r="11.4"
        fill="none"
        stroke={`url(#${recessId})`}
        strokeWidth="1.6"
      />
      <g clipPath={`url(#${clipId})`}>
        <path d="M2,11 L15,1 L21,1 L4,17 Z" fill="#FFFFFF" fillOpacity="0.42" />
        <path d="M6,23 L26,3 L29,5 L8,26 Z" fill="#FFFBEB" fillOpacity="0.2" />
      </g>
      <polygon
        points="18,9.8 20.1,15.1 25.7,15.5 21.4,19.1 22.8,24.6 18,21.6 13.2,24.6 14.6,19.1 10.3,15.5 15.9,15.1"
        fill="#92400E"
        fillOpacity="0.45"
        transform="translate(0, 0.9)"
      />
      <polygon
        points="18,9.8 20.1,15.1 25.7,15.5 21.4,19.1 22.8,24.6 18,21.6 13.2,24.6 14.6,19.1 10.3,15.5 15.9,15.1"
        fill={`url(#${crestId})`}
        stroke="#FFFBEB"
        strokeWidth="0.65"
      />
    </svg>
  );
};

const HUE_STYLES: Record<
  Exclude<OrbKind, 'coin' | 'magnet' | 'shield' | 'double_coins' | 'ground_wave'>,
  { core: string; glow: string; ring: string; inner: string }
> = {
  ice: {
    core: 'bg-sky-100',
    glow: 'shadow-[0_0_22px_rgba(125,211,252,0.85)]',
    ring: 'border-sky-200/70',
    inner: 'bg-white/90',
  },
  gold: {
    core: 'bg-amber-100',
    glow: 'shadow-[0_0_22px_rgba(253,224,71,0.78)]',
    ring: 'border-amber-200/70',
    inner: 'bg-white/90',
  },
  aurora: {
    core: 'bg-emerald-100',
    glow: 'shadow-[0_0_24px_rgba(110,231,183,0.8)]',
    ring: 'border-emerald-200/70',
    inner: 'bg-white/90',
  },
  hazard_red: {
    core: 'bg-rose-300',
    glow: 'shadow-[0_0_22px_rgba(251,113,133,0.85)]',
    ring: 'border-rose-200/75',
    inner: 'bg-white/85',
  },
  hazard_violet: {
    core: 'bg-violet-300',
    glow: 'shadow-[0_0_22px_rgba(192,132,252,0.85)]',
    ring: 'border-violet-200/75',
    inner: 'bg-white/85',
  },
};

export const FrostOrbsLayer: React.FC<FrostOrbsLayerProps> = ({
  orbs,
  dangerLabel,
  jumpLabel,
  isDesert = false,
  hudBottomPx = 108,
}) => {
  const warningTopPx = Math.max(88, Math.round(hudBottomPx + 15));
  const stageH = typeof window !== 'undefined' && window.innerHeight > 0 ? window.innerHeight : 800;
  // Minimum orb yPercent before its attached "لا تلمس!" pill clears the top HUD bar + 15px gap
  const minSafeLabelYPercent = ((warningTopPx + 36) / stageH) * 100;

  return (
    <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden" aria-hidden="true">
      {/* Unified top-edge visual warnings positioned cleanly ~15px below the Mission bar */}
      {orbs
        .filter(
          (orb) =>
            (orb.hue === 'hazard_red' || orb.hue === 'hazard_violet') &&
            orb.yPercent < Math.max(24, minSafeLabelYPercent + 4)
        )
        .map((orb) => {
          const isRed = orb.hue === 'hazard_red';
          const intensity = Math.max(0.55, Math.min(1, 1 - Math.max(0, orb.yPercent) / 36));
          return (
            <div
              key={`warn-${orb.id}`}
              style={{
                left: `${Math.min(90, Math.max(10, orb.xPercent))}%`,
                top: `${warningTopPx}px`,
                transform: 'translate(-50%, 0)',
                opacity: intensity,
              }}
              className="pointer-events-none fixed z-40 flex flex-col items-center gap-0.5 animate-pulse"
            >
              <span
                className={`whitespace-nowrap rounded px-1.5 py-0.5 text-[10px] font-bold leading-none shadow-md border ${
                  isRed
                    ? 'bg-rose-950/92 border-rose-300/80 text-rose-100'
                    : 'bg-violet-950/92 border-violet-300/80 text-violet-100'
                }`}
              >
                {dangerLabel}
              </span>
              <div
                className={`flex h-6 w-6 items-center justify-center rounded-full border-2 shadow-lg ${
                  isRed
                    ? 'bg-rose-600/95 border-rose-100 text-white shadow-[0_0_16px_rgba(244,63,94,0.85)]'
                    : 'bg-violet-600/95 border-violet-100 text-white shadow-[0_0_16px_rgba(168,85,247,0.85)]'
                }`}
              >
                <span className="text-xs font-black leading-none">!</span>
              </div>
              <svg
                width="12"
                height="8"
                viewBox="0 0 12 8"
                className={isRed ? 'text-rose-200 drop-shadow' : 'text-violet-200 drop-shadow'}
              >
                <path d="M1 1 L6 7 L11 1 Z" fill="currentColor" />
              </svg>
            </div>
          );
        })}

      {/* Side-edge wave entry warning markers (Ice & Desert) */}
      {orbs
        .filter((orb) => orb.hue === 'ground_wave' && (orb.xPercent < 12 || orb.xPercent > 88))
        .map((orb) => {
          const fromLeft = orb.vx >= 0;
          return (
            <div
              key={`wave-warn-${orb.id}`}
              style={{
                top: `${orb.yPercent}%`,
                left: fromLeft ? '0.6rem' : undefined,
                right: fromLeft ? undefined : '0.6rem',
                transform: 'translateY(-50%)',
              }}
              className="pointer-events-none fixed z-40 flex items-center justify-center h-7 w-7 rounded-full bg-amber-500/90 border-2 border-amber-100 text-slate-950 font-black text-xs shadow-[0_0_16px_rgba(251,191,36,0.9)] animate-pulse"
            >
              {fromLeft ? '›' : '‹'}
            </div>
          );
        })}

      {orbs.map((orb) => {
        if (orb.hue === 'coin') {
          return (
            <div
              key={orb.id}
              style={{
                left: `${orb.xPercent}%`,
                top: `${orb.yPercent}%`,
                width: orb.size,
                height: orb.size,
                transform: 'translate(-50%, -50%)',
              }}
              className="pointer-events-none absolute flex items-center justify-center"
            >
              <div
                style={{ animationDelay: `${-(orb.phase % 1.2).toFixed(2)}s` }}
                className="animate-coin-spin flex h-full w-full items-center justify-center drop-shadow-[0_0_12px_rgba(250,204,21,0.85)]"
              >
                <CoinIcon size={Math.round(orb.size)} />
              </div>
            </div>
          );
        }

        if (orb.hue === 'magnet') {
          return (
            <div
              key={orb.id}
              style={{
                left: `${orb.xPercent}%`,
                top: `${orb.yPercent}%`,
                width: orb.size,
                height: orb.size,
                transform: 'translate(-50%, -50%)',
              }}
              className="pointer-events-none absolute flex items-center justify-center"
            >
              <div className="flex h-full w-full items-center justify-center rounded-full border-2 border-rose-200/80 bg-gradient-to-br from-rose-500/85 to-amber-500/85 shadow-[0_0_20px_rgba(251,113,133,0.85)] animate-float-slow">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M6 5v7a6 6 0 0 0 12 0V5"
                    stroke="#FFFBEB"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                  <line x1="6" y1="5" x2="6" y2="9" stroke="#CBD5E1" strokeWidth="3.2" strokeLinecap="round" />
                  <line x1="18" y1="5" x2="18" y2="9" stroke="#CBD5E1" strokeWidth="3.2" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          );
        }

        if (orb.hue === 'shield') {
          return (
            <div
              key={orb.id}
              style={{
                left: `${orb.xPercent}%`,
                top: `${orb.yPercent}%`,
                width: orb.size,
                height: orb.size,
                transform: 'translate(-50%, -50%)',
              }}
              className="pointer-events-none absolute flex items-center justify-center"
            >
              <div className="flex h-full w-full items-center justify-center rounded-full border-2 border-cyan-200/85 bg-gradient-to-br from-cyan-400/85 to-emerald-500/85 shadow-[0_0_22px_rgba(34,211,238,0.85)] animate-float-slow">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 3L5 6v6c0 4.6 3 8.5 7 9.8 4-1.3 7-5.2 7-9.8V6l-7-3z"
                    fill="#ECFEFF"
                    fillOpacity="0.92"
                    stroke="#0E7490"
                    strokeWidth="1.4"
                  />
                </svg>
              </div>
            </div>
          );
        }

        if (orb.hue === 'double_coins') {
          return (
            <div
              key={orb.id}
              style={{
                left: `${orb.xPercent}%`,
                top: `${orb.yPercent}%`,
                width: orb.size,
                height: orb.size,
                transform: 'translate(-50%, -50%)',
              }}
              className="pointer-events-none absolute flex items-center justify-center"
            >
              <div className="flex h-full w-full items-center justify-center rounded-full border-2 border-yellow-100/90 bg-gradient-to-br from-amber-300 to-orange-500 shadow-[0_0_22px_rgba(251,191,36,0.9)] animate-float-slow">
                <span className="text-[12px] font-extrabold tracking-tight text-amber-950 tabular-nums">
                  ×2
                </span>
              </div>
            </div>
          );
        }

        if (orb.hue === 'ground_wave') {
          return (
            <div
              key={orb.id}
              style={{
                left: `${orb.xPercent}%`,
                top: `${orb.yPercent}%`,
                width: orb.size + 10,
                height: orb.size,
                transform: 'translate(-50%, -50%)',
              }}
              className="pointer-events-none absolute flex items-center justify-center"
            >
              <span className="absolute -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded px-1.5 py-0.5 text-[10px] font-bold leading-none shadow-md border bg-amber-950/90 border-amber-300/80 text-amber-100">
                {jumpLabel}
              </span>
              <svg
                width={orb.size + 10}
                height={orb.size}
                viewBox="0 0 46 34"
                className="drop-shadow-[0_0_12px_rgba(251,146,60,0.85)]"
              >
                <polygon
                  points="3,31 13,9 22,22 31,5 43,31"
                  fill={isDesert ? '#EA580C' : '#0284C7'}
                  stroke="#FEF08A"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <polygon
                  points="10,31 16,17 23,27 30,13 38,31"
                  fill={isDesert ? '#FDBA74' : '#BAE6FD'}
                  fillOpacity="0.65"
                />
              </svg>
            </div>
          );
        }

        const isHazard = orb.hue === 'hazard_red' || orb.hue === 'hazard_violet';
        const style = HUE_STYLES[orb.hue];

        if (isHazard) {
          const isRed = orb.hue === 'hazard_red';
          return (
            <div
              key={orb.id}
              style={{
                left: `${orb.xPercent}%`,
                top: `${orb.yPercent}%`,
                width: orb.size,
                height: orb.size,
                transform: 'translate(-50%, -50%)',
              }}
              className="pointer-events-none absolute flex items-center justify-center"
            >
              {orb.yPercent >= minSafeLabelYPercent && (
                <span
                  className={`absolute -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded px-1.5 py-0.5 text-[10px] font-bold leading-none shadow-md border ${
                    isRed
                      ? 'bg-rose-950/90 border-rose-300/75 text-rose-100'
                      : 'bg-violet-950/90 border-violet-300/75 text-violet-100'
                  }`}
                >
                  {dangerLabel}
                </span>
              )}
              <span
                className={`absolute -inset-1 rounded-full border border-dashed animate-pulse ${
                  isRed ? 'border-rose-300/80' : 'border-violet-300/80'
                }`}
              />
              <div
                className={`relative flex h-full w-full items-center justify-center rounded-full border ${style.ring} ${style.core} ${style.glow}`}
              >
                <svg
                  width={Math.round(orb.size * 0.56)}
                  height={Math.round(orb.size * 0.56)}
                  viewBox="0 0 16 16"
                  className={isRed ? 'text-rose-950' : 'text-violet-950'}
                >
                  <path
                    d="M4 4 L12 12 M12 4 L4 12"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          );
        }

        return (
          <div
            key={orb.id}
            style={{
              left: `${orb.xPercent}%`,
              top: `${orb.yPercent}%`,
              width: orb.size,
              height: orb.size,
              transform: 'translate(-50%, -50%)',
            }}
            className={`pointer-events-none absolute flex items-center justify-center rounded-full border ${style.ring} ${style.core} ${style.glow}`}
          >
            <span className={`h-1/2 w-1/2 rounded-full ${style.inner} blur-[1px]`} />
          </div>
        );
      })}
    </div>
  );
};
