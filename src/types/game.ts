import {
  DesertHeroId,
  IceHeroId,
} from '../data/characters';

export type Language = 'ar' | 'en' | 'fr';

export type GameState =
  | 'WELCOME'
  | 'TITLE_MENU'
  | 'PLAYING'
  | 'GAME_OVER'
  | 'VICTORY';

export type PlayMode = 'HARMONY_GAME' | 'FREE_SANCTUARY';

export type BiomeId = 'ice' | 'desert';

export type DayPhase = 'day' | 'night';

export type EnvironmentTheme = 'ice_day' | 'ice_night' | 'desert_day' | 'desert_night';

export type SnowDensity = 'gentle' | 'medium' | 'blizzard';

export type OrbKind =
  | 'coin'
  | 'ice'
  | 'gold'
  | 'aurora'
  | 'hazard_red'
  | 'hazard_violet'
  | 'magnet'
  | 'shield'
  | 'double_coins'
  | 'ground_wave';

export interface FrostOrb {
  id: number;
  xPercent: number;
  yPercent: number;
  vx: number;
  vy: number;
  size: number;
  hue: OrbKind;
  phase: number;
  /** Used by ground_wave obstacles to track whether player already leaped over it */
  cleared?: boolean;
}

export interface PondRipple {
  id: number;
  x: number;
  y: number;
  createdAt: number;
}

export interface FloatingFeedback {
  id: number;
  xPercent: number;
  yPercent: number;
  text: string;
  tone: 'ice' | 'warm' | 'aurora' | 'danger' | 'coin';
}

export interface DecorUnlockItem {
  id: string;
  label: string;
  cost: number;
  unlocked: boolean;
  active: boolean;
}

export type UpgradeKey = 'magnetLevel' | 'doubleLevel' | 'fortuneLevel';

export interface UpgradeLevels {
  magnetLevel: number;
  doubleLevel: number;
  fortuneLevel: number;
}

export type MissionKind = 'collect_coins' | 'jump_waves' | 'catch_orbs' | 'catch_powerups';

export interface RunMission {
  id: number;
  kind: MissionKind;
  target: number;
  progress: number;
  rewardCoins: number;
}

export interface SavedProgress {
  language: Language;
  totalCoins: number;
  bestScore: number;
  bestRunCoins: number;
  selectedBiome: BiomeId;
  dayPhase: DayPhase;
  iceSelected: IceHeroId;
  iceUnlocked: IceHeroId[];
  desertSelected: DesertHeroId;
  desertUnlocked: DesertHeroId[];
  unlockedDecor: string[];
  activeDecor: string[];
  upgrades: UpgradeLevels;
}
