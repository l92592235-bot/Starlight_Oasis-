import React, { useState } from 'react';
import { Globe, Lock, Magnet, Moon, Settings, Snowflake, Sparkles, Sun, Zap } from 'lucide-react';
import {
  DESERT_UNIFIED_CHARACTERS,
  getLocalizedHero,
  HeroCharacterDef,
  HeroCharacterId,
  ICE_UNIFIED_CHARACTERS,
} from '../data/characters';
import { Translations } from '../i18n/translations';
import { BiomeId, EnvironmentTheme, Language, UpgradeKey, UpgradeLevels } from '../types/game';
import { CharacterPortrait } from './CharacterPortrait';
import { CoinIcon } from './FrostOrbsLayer';

export const MAX_UPGRADE_LEVEL = 4;
export const UPGRADE_COSTS: Record<UpgradeKey, readonly number[]> = {
  magnetLevel: [80, 200, 400, 750],
  doubleLevel: [110, 260, 520, 900],
  fortuneLevel: [140, 320, 620, 1100],
};

interface CharacterShopModalProps {
  language: Language;
  t: Translations;
  biome: BiomeId;
  environment: EnvironmentTheme;
  totalCoins: number;
  bestRunCoins: number;
  bestScore: number;
  envRoster: HeroCharacterDef[];
  unlockedCharacters: HeroCharacterId[];
  selectedCharacter: HeroCharacterId;
  activeHeroName: string;
  iceUnlockedCount: number;
  desertUnlockedCount: number;
  upgrades: UpgradeLevels;
  onOpenWelcome: () => void;
  onOpenSettings: () => void;
  onSwitchBiome: (biome: BiomeId) => void;
  onCharacterAction: (heroId: HeroCharacterId) => void;
  onBuyUpgrade: (key: UpgradeKey) => void;
  onStartChallenge: () => void;
  onStartFreeMode: () => void;
}

export const CharacterShopModal: React.FC<CharacterShopModalProps> = ({
  language,
  t,
  biome,
  environment,
  totalCoins,
  bestRunCoins,
  bestScore,
  envRoster,
  unlockedCharacters,
  selectedCharacter,
  activeHeroName,
  iceUnlockedCount,
  desertUnlockedCount,
  upgrades,
  onOpenWelcome,
  onOpenSettings,
  onSwitchBiome,
  onCharacterAction,
  onBuyUpgrade,
  onStartChallenge,
  onStartFreeMode,
}) => {
  const [activeTab, setActiveTab] = useState<'heroes' | 'upgrades'>('heroes');

  const upgradeRows: Array<{
    key: UpgradeKey;
    icon: React.ReactNode;
    accent: string;
    statLine: (lvl: number) => string;
  }> = [
    {
      key: 'magnetLevel',
      icon: <Magnet className="h-5 w-5 text-rose-200" />,
      accent: 'from-rose-400 to-amber-300',
      statLine: (lvl) => `${6 + lvl * 2}s · ${22 + lvl * 6}%`,
    },
    {
      key: 'doubleLevel',
      icon: <Zap className="h-5 w-5 text-amber-200" />,
      accent: 'from-amber-300 to-yellow-200',
      statLine: (lvl) => `×2 · ${6 + lvl * 2}s`,
    },
    {
      key: 'fortuneLevel',
      icon: <Sparkles className="h-5 w-5 text-emerald-200" />,
      accent: 'from-emerald-300 to-cyan-200',
      statLine: (lvl) => `+${lvl * 20}%`,
    },
  ];

  const shortBiomeLabel = {
    ice: language === 'ar' ? 'الجليد' : language === 'en' ? 'Ice' : 'Glace',
    desert: language === 'ar' ? 'الصحراء' : language === 'en' ? 'Desert' : 'Désert',
  };

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      onPointerDown={(e) => e.stopPropagation()}
      onPointerMove={(e) => e.stopPropagation()}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#06101C]/58 backdrop-blur-[5px] p-2.5 sm:p-4"
    >
      <div className="flex flex-col w-full max-w-3xl h-[92dvh] max-h-[820px] sm:h-[86dvh] overflow-hidden rounded-2xl bg-[#0B192B]/95 backdrop-blur-xl border border-sky-200/20 text-center shadow-2xl">
        {/* Fixed Compact Top Header, Biome Switch & Tab Bar */}
        <div className="shrink-0 px-3 sm:px-6 pt-3 sm:pt-5 pb-2.5 border-b border-white/8 bg-[#0B192B]/80">
          {/* Top utility bar */}
          <div className="flex items-center justify-between gap-2 mb-1.5 sm:mb-2">
            <button
              type="button"
              onClick={onOpenWelcome}
              className="cursor-pointer inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/8 hover:bg-white/15 border border-white/10 text-[11px] font-medium text-sky-100/90 transition-colors whitespace-nowrap shrink-0"
            >
              <Globe className="h-3.5 w-3.5 text-sky-200" />
              <span>
                {language === 'ar' ? 'العربية' : language === 'en' ? 'English' : 'Français'}
              </span>
            </button>
            <span className="font-display text-sm sm:text-base font-bold text-white truncate">
              {t.gameTitle}
            </span>
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-yellow-300 tabular-nums shrink-0">
                <CoinIcon size={16} />
                <span>{totalCoins}</span>
              </span>
              <button
                type="button"
                onClick={onOpenSettings}
                aria-label={t.settingsTitle}
                className="cursor-pointer inline-flex h-7 w-7 items-center justify-center rounded-lg bg-white/8 hover:bg-white/16 border border-white/10 text-sky-100/90 transition-colors shrink-0"
              >
                <Settings className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Subtitle shown on tablet/desktop to keep mobile hero grid spacious */}
          <p className="hidden sm:block text-xs sm:text-sm text-sky-100/80 leading-relaxed mb-3 max-w-xl mx-auto">
            {t.envTagline[environment]}
          </p>

          {/* Unified 2-Biome Shop Switch — short crisp labels on mobile to prevent ellipsis */}
          <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-900/65 p-1 border border-white/10 mb-2 sm:mb-2.5">
            <button
              type="button"
              onClick={() => onSwitchBiome('ice')}
              className={`cursor-pointer flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                biome === 'ice'
                  ? 'bg-sky-200 text-slate-950 shadow-sm'
                  : 'text-sky-100/80 hover:text-white'
              }`}
            >
              <Snowflake className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
              <span className="sm:hidden tabular-nums">
                {shortBiomeLabel.ice} ({iceUnlockedCount}/{ICE_UNIFIED_CHARACTERS.length})
              </span>
              <span className="hidden sm:inline tabular-nums">
                {t.biomes.ice} ({iceUnlockedCount}/{ICE_UNIFIED_CHARACTERS.length})
              </span>
            </button>
            <button
              type="button"
              onClick={() => onSwitchBiome('desert')}
              className={`cursor-pointer flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                biome === 'desert'
                  ? 'bg-amber-200 text-slate-950 shadow-sm'
                  : 'text-sky-100/80 hover:text-white'
              }`}
            >
              <Sun className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
              <span className="sm:hidden tabular-nums">
                {shortBiomeLabel.desert} ({desertUnlockedCount}/{DESERT_UNIFIED_CHARACTERS.length})
              </span>
              <span className="hidden sm:inline tabular-nums">
                {t.biomes.desert} ({desertUnlockedCount}/{DESERT_UNIFIED_CHARACTERS.length})
              </span>
            </button>
          </div>

          {/* Heroes / Upgrades Segmented Switch */}
          <div className="inline-flex items-center gap-1 rounded-xl bg-slate-900/65 p-1 border border-white/10">
            <button
              type="button"
              onClick={() => setActiveTab('heroes')}
              className={`cursor-pointer px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap tabular-nums ${
                activeTab === 'heroes'
                  ? 'bg-sky-200 text-slate-950 shadow-sm'
                  : 'text-sky-100/80 hover:text-white'
              }`}
            >
              {t.heroesTab} ({unlockedCharacters.length}/{envRoster.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('upgrades')}
              className={`cursor-pointer px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'upgrades'
                  ? 'bg-amber-200 text-slate-950 shadow-sm'
                  : 'text-sky-100/80 hover:text-white'
              }`}
            >
              {t.upgradesTab}
            </button>
          </div>
        </div>

        {/* Scrollable Middle Region (Heroes Grid OR Upgrades List only) */}
        <div
          style={{ WebkitOverflowScrolling: 'touch' }}
          className="flex-1 min-h-0 overflow-y-auto scroll-smooth overscroll-contain touch-pan-y px-3 sm:px-6 pt-3 pb-6 [mask-image:linear-gradient(to_bottom,#000_0%,#000_91%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,#000_0%,#000_91%,transparent_100%)]"
        >
          {activeTab === 'heroes' ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-2.5">
              {envRoster.map((hero) => {
                const isUnlocked = unlockedCharacters.includes(hero.id);
                const isSelected = selectedCharacter === hero.id;
                const canAfford = !isUnlocked && totalCoins >= hero.requiredCoins;
                const heroL10n = getLocalizedHero(hero, language);
                return (
                  <button
                    key={hero.id}
                    type="button"
                    disabled={!isUnlocked && !canAfford}
                    onClick={() => onCharacterAction(hero.id)}
                    className={`relative flex flex-col items-center justify-between rounded-xl border p-2 sm:p-2.5 transition-all text-center ${
                      isSelected
                        ? 'cursor-pointer bg-sky-200/18 border-amber-300/80 shadow-[0_0_16px_rgba(252,211,77,0.28)]'
                        : isUnlocked
                        ? 'cursor-pointer bg-white/8 hover:bg-white/14 border-white/15'
                        : canAfford
                        ? 'cursor-pointer bg-amber-300/14 hover:bg-amber-300/24 border-amber-300/60 shadow-[0_0_12px_rgba(250,204,21,0.2)]'
                        : 'cursor-not-allowed bg-slate-900/55 border-white/8'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-1 text-[10px] sm:text-[11px] text-sky-200/85 mb-1 tabular-nums">
                      <span className="inline-flex items-center gap-0.5 shrink-0">
                        {hero.environment.endsWith('_night') ? (
                          <Moon className="h-3 w-3 text-indigo-300 shrink-0" aria-hidden="true" />
                        ) : (
                          <Sun className="h-3 w-3 text-amber-300 shrink-0" aria-hidden="true" />
                        )}
                        <span className="hidden sm:inline">{t.rankLabel}</span>
                        <span>{hero.rank}</span>
                      </span>
                      {isSelected ? (
                        <span className="font-semibold text-amber-200 truncate">{t.selectedLabel}</span>
                      ) : isUnlocked ? (
                        <span className="text-emerald-200 truncate">{t.availableLabel}</span>
                      ) : canAfford ? (
                        <span className="inline-flex items-center gap-0.5 font-semibold text-yellow-300 shrink-0">
                          <CoinIcon size={11} />
                          <span>{hero.requiredCoins}</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-0.5 text-slate-300 shrink-0">
                          <Lock className="h-2.5 w-2.5" />
                          <CoinIcon size={11} />
                          <span>{hero.requiredCoins}</span>
                        </span>
                      )}
                    </div>

                    <CharacterPortrait id={hero.id} size={56} locked={!isUnlocked} />

                    <div className="mt-1 w-full min-w-0">
                      <div className="w-full truncate text-xs sm:text-sm font-bold text-white leading-tight">
                        {heroL10n.name}
                      </div>
                      <div className="w-full truncate text-[10px] sm:text-[11px] text-sky-100/72 leading-tight mt-0.5">
                        {heroL10n.title}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col gap-2.5 text-start">
              {upgradeRows.map((row) => {
                const currentLevel = upgrades[row.key];
                const isMax = currentLevel >= MAX_UPGRADE_LEVEL;
                const nextCost = isMax ? 0 : UPGRADE_COSTS[row.key][currentLevel];
                const canAfford = !isMax && totalCoins >= nextCost;
                const pct = Math.round((currentLevel / MAX_UPGRADE_LEVEL) * 100);

                return (
                  <div
                    key={row.key}
                    className="flex items-center justify-between gap-2.5 sm:gap-3 rounded-xl bg-white/6 border border-white/12 p-2.5 sm:p-3"
                  >
                    <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                      <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-slate-900/70 border border-white/10 shrink-0">
                        {row.icon}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2 text-xs sm:text-sm font-bold text-white">
                          <span className="truncate">{t.upgradeNames[row.key]}</span>
                          <span className="text-[10px] sm:text-[11px] font-medium text-sky-200/85 tabular-nums shrink-0">
                            {t.levelLabel} {currentLevel}/{MAX_UPGRADE_LEVEL}
                          </span>
                        </div>
                        <p className="text-[10px] sm:text-[11px] text-sky-100/75 leading-snug mt-0.5">
                          {t.upgradeDescs[row.key]} ({row.statLine(currentLevel)})
                        </p>
                        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800/85">
                          <div
                            style={{ width: `${pct}%` }}
                            className={`h-full rounded-full bg-gradient-to-r ${row.accent} transition-all duration-300`}
                          />
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={isMax || !canAfford}
                      onClick={() => onBuyUpgrade(row.key)}
                      className={`inline-flex items-center gap-1 px-2.5 sm:px-3 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                        isMax
                          ? 'cursor-default bg-emerald-300/15 border-emerald-300/35 text-emerald-200'
                          : canAfford
                          ? 'cursor-pointer bg-amber-300 hover:bg-amber-200 border-amber-200 text-slate-950 shadow-sm'
                          : 'cursor-not-allowed bg-white/5 border-white/10 text-slate-400 opacity-75'
                      }`}
                    >
                      {isMax ? (
                        <span>{t.maxLevelLabel}</span>
                      ) : (
                        <>
                          <CoinIcon size={13} />
                          <span>{nextCost}</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Permanent Compact Sticky Bottom Bar with soft top fade */}
        <div className="relative shrink-0 bg-[#081320]/96 backdrop-blur-xl border-t border-white/12 px-3 sm:px-6 pt-2.5 pb-3 sm:py-3.5 rounded-b-2xl shadow-[0_-10px_24px_rgba(4,10,20,0.55)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-5 inset-x-0 h-5 bg-gradient-to-t from-[#081320]/90 via-[#081320]/30 to-transparent"
          />

          {/* Single-line balanced stats strip (no stray wrapping dots) */}
          <div className="flex items-center justify-center gap-2 sm:gap-3 text-[11px] sm:text-xs text-sky-100/85 mb-2.5 tabular-nums whitespace-nowrap">
            <span>
              {t.bestRunCoinsLabel}: <strong className="text-yellow-200">{bestRunCoins}</strong>
            </span>
            <span aria-hidden="true" className="text-white/25">|</span>
            <span>
              {t.bestScoreLabel}: <strong className="text-white">{bestScore}</strong>
            </span>
            <span aria-hidden="true" className="hidden sm:inline text-white/25">|</span>
            <span className="hidden sm:inline">
              {t.charactersLabel}: {unlockedCharacters.length}/{envRoster.length}
            </span>
          </div>

          {/* Side-by-side compact action buttons on mobile & desktop */}
          <div className="grid grid-cols-[1fr_auto] sm:flex sm:flex-row items-center justify-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={onStartChallenge}
              className="cursor-pointer min-w-0 sm:w-auto px-4 sm:px-7 py-2.5 rounded-xl bg-sky-200 hover:bg-white text-slate-950 font-bold text-xs sm:text-sm transition-colors truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 shadow-md"
            >
              {t.startPlayingWith} {activeHeroName}
            </button>
            <button
              type="button"
              onClick={onStartFreeMode}
              className="cursor-pointer px-4 sm:px-6 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-sky-50 font-medium text-xs sm:text-sm border border-white/15 transition-colors whitespace-nowrap shrink-0"
            >
              {t.freeMode}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
