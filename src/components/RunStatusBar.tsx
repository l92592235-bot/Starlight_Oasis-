import React from 'react';
import { Magnet, Shield, Sparkles, Target, Zap } from 'lucide-react';
import { RunMission } from '../types/game';
import { Translations } from '../i18n/translations';
import { CoinIcon } from './FrostOrbsLayer';

interface RunStatusBarProps {
  mission: RunMission;
  magnetSecondsLeft: number;
  doubleSecondsLeft: number;
  hasShield: boolean;
  feverSecondsLeft: number;
  t: Translations;
}

export const RunStatusBar: React.FC<RunStatusBarProps> = ({
  mission,
  magnetSecondsLeft,
  doubleSecondsLeft,
  hasShield,
  feverSecondsLeft,
  t,
}) => {
  const missionText = t.missionTemplates[mission.kind].replace(
    '{n}',
    String(mission.target)
  );
  const pct = Math.min(100, Math.round((mission.progress / mission.target) * 100));
  const hasAnyPower =
    magnetSecondsLeft > 0 ||
    doubleSecondsLeft > 0 ||
    hasShield ||
    feverSecondsLeft > 0;

  return (
    <div
      className="pointer-events-none relative z-40 mx-auto mt-1.5 flex w-[calc(100%-1.25rem)] max-w-3xl flex-wrap items-center justify-between gap-2 px-3 py-1.5 rounded-xl bg-[#091524]/60 backdrop-blur-md border border-white/10 text-[11px] sm:text-xs text-sky-100/95 shadow-md"
      aria-live="polite"
    >
      {/* Active Mission */}
      <div className="flex items-center gap-2 min-w-0 flex-1">
        <Target className="h-3.5 w-3.5 text-amber-300 shrink-0" />
        <span className="font-semibold text-amber-100 shrink-0">{t.missionLabel}:</span>
        <span className="truncate">{missionText}</span>
        <span className="tabular-nums text-sky-200/85 shrink-0">
          ({Math.min(mission.progress, mission.target)}/{mission.target})
        </span>
        <div className="hidden sm:block h-1.5 w-16 overflow-hidden rounded-full bg-slate-800/80 shrink-0">
          <div
            style={{ width: `${pct}%` }}
            className="h-full rounded-full bg-gradient-to-r from-amber-300 to-yellow-200 transition-all duration-200"
          />
        </div>
        <span className="inline-flex items-center gap-0.5 tabular-nums font-semibold text-yellow-300 shrink-0">
          +<CoinIcon size={12} />
          {mission.rewardCoins}
        </span>
      </div>

      {/* Active Power-ups & Fever */}
      {hasAnyPower && (
        <div className="flex items-center gap-2.5 text-[11px] font-semibold tabular-nums shrink-0">
          {feverSecondsLeft > 0 && (
            <span className="inline-flex items-center gap-1 text-yellow-300">
              <Sparkles className="h-3.5 w-3.5" />
              {t.feverLabel} {feverSecondsLeft}s
            </span>
          )}
          {magnetSecondsLeft > 0 && (
            <span className="inline-flex items-center gap-1 text-rose-200">
              <Magnet className="h-3.5 w-3.5" />
              {t.magnetLabel} {magnetSecondsLeft}s
            </span>
          )}
          {doubleSecondsLeft > 0 && (
            <span className="inline-flex items-center gap-1 text-amber-200">
              <Zap className="h-3.5 w-3.5" />
              {t.doubleLabel} {doubleSecondsLeft}s
            </span>
          )}
          {hasShield && (
            <span className="inline-flex items-center gap-1 text-cyan-200">
              <Shield className="h-3.5 w-3.5" />
              {t.shieldLabel}
            </span>
          )}
        </div>
      )}
    </div>
  );
};
