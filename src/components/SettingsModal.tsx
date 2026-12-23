import React from 'react';
import { Globe, Info, Settings, Volume2, VolumeX, X } from 'lucide-react';
import { APP_VERSION, COPYRIGHT_YEAR, DEVELOPER_NAME } from '../constants/credits';
import { Translations } from '../i18n/translations';
import { Language } from '../types/game';
import { soundEngine } from '../utils/soundEngine';

interface SettingsModalProps {
  open: boolean;
  language: Language;
  t: Translations;
  muted: boolean;
  onClose: () => void;
  onChangeLanguage: (lang: Language) => void;
  onToggleSound: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  open,
  language,
  t,
  muted,
  onClose,
  onChangeLanguage,
  onToggleSound,
}) => {
  if (!open) {
    return null;
  }

  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        onClose();
      }}
      onPointerDown={(e) => e.stopPropagation()}
      onPointerMove={(e) => e.stopPropagation()}
      className="fixed inset-0 z-[85] flex items-center justify-center bg-[#050E1A]/68 backdrop-blur-[6px] p-4"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t.settingsTitle}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-sm rounded-2xl bg-[#0B192B]/96 backdrop-blur-xl border border-sky-200/22 p-5 shadow-[0_24px_60px_rgba(2,8,20,0.75)]"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-200/12 border border-sky-200/20">
              <Settings className="h-4 w-4 text-sky-200" />
            </div>
            <h2 className="font-display text-lg font-bold text-white">
              {t.settingsTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeLabel}
            className="cursor-pointer flex h-8 w-8 items-center justify-center rounded-lg bg-white/8 hover:bg-white/16 border border-white/10 text-sky-100 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Sound control */}
        <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5">
          <div className="flex items-center gap-2 text-sm font-medium text-sky-50">
            {muted ? (
              <VolumeX className="h-4 w-4 text-slate-300" />
            ) : (
              <Volume2 className="h-4 w-4 text-emerald-200" />
            )}
            <span>{muted ? t.mutedLabel : t.soundLabel}</span>
          </div>
          <button
            type="button"
            onClick={onToggleSound}
            className={`cursor-pointer px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              muted
                ? 'bg-white/10 hover:bg-white/20 text-sky-100 border border-white/15'
                : 'bg-emerald-300/20 hover:bg-emerald-300/30 text-emerald-100 border border-emerald-200/35'
            }`}
          >
            {muted ? t.soundLabel : t.mutedLabel}
          </button>
        </div>

        {/* Language picker */}
        <div className="mt-3.5">
          <div className="flex items-center gap-1.5 text-xs font-medium text-sky-200/80 mb-2">
            <Globe className="h-3.5 w-3.5" />
            <span>{t.chooseLanguage}</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-slate-900/65 p-1 border border-white/10">
            {(
              [
                { code: 'ar', label: 'العربية' },
                { code: 'en', label: 'English' },
                { code: 'fr', label: 'Français' },
              ] as const
            ).map((opt) => {
              const active = language === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => {
                    onChangeLanguage(opt.code);
                    soundEngine.playIceChime(
                      opt.code === 'ar' ? 2 : opt.code === 'en' ? 4 : 6,
                      0.08
                    );
                  }}
                  className={`cursor-pointer py-1.5 px-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                    active
                      ? 'bg-gradient-to-r from-sky-200 to-amber-100 text-slate-950 shadow-sm'
                      : 'text-sky-100/80 hover:text-white hover:bg-white/8'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* About / Credits section */}
        <div className="mt-5 pt-4 border-t border-white/10">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-sky-200/75 mb-2.5">
            <Info className="h-3.5 w-3.5" />
            <span>{t.aboutTitle}</span>
          </div>
          <div className="flex items-center gap-3 rounded-xl bg-slate-900/55 border border-white/8 p-3">
            <img
              src="/apple-touch-icon.png"
              alt={t.gameTitle}
              referrerPolicy="no-referrer"
              className="h-10 w-10 rounded-xl border border-sky-200/20 shrink-0 shadow-sm"
            />
            <div className="min-w-0 flex-1 text-start">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-sm font-bold text-white truncate">
                  {t.gameTitle}
                </span>
                <span className="text-[11px] font-semibold text-sky-200/80 tabular-nums shrink-0">
                  {APP_VERSION}
                </span>
              </div>
              <p className="text-[11px] text-sky-100/72 mt-0.5 truncate">
                {t.developerLabel}: <span className="text-amber-100/90 font-medium">{DEVELOPER_NAME}</span>
              </p>
              <p className="text-[10px] text-sky-200/50 mt-0.5 tabular-nums">
                © {COPYRIGHT_YEAR} {t.gameTitle}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
