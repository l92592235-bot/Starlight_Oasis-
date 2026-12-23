import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Flame,
  Sparkles,
  Volume2,
  VolumeX,
  Wind,
  CloudSnow,
  Sailboat,
  Compass,
  RotateCcw,
  ShieldAlert,
  Trophy,
  Snowflake,
  Sun,
  Moon,
  Crown,
  Users,
  Globe,
  ArrowRight,
  ArrowLeft,
  Settings,
} from 'lucide-react';
import { SnowCanvas } from './components/SnowCanvas';
import { InteractiveDecor } from './components/InteractiveDecor';
import { CharacterId, InteractiveCharacters } from './components/InteractiveCharacters';
import { CoinIcon, FrostOrbsLayer } from './components/FrostOrbsLayer';
import { CharacterPortrait } from './components/CharacterPortrait';
import { GameLogo } from './components/GameLogo';
import { RunStatusBar } from './components/RunStatusBar';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';
import { SettingsModal } from './components/SettingsModal';
import {
  CharacterShopModal,
  MAX_UPGRADE_LEVEL,
  UPGRADE_COSTS,
} from './components/CharacterShopModal';
import {
  ALL_HERO_CHARACTERS,
  DESERT_UNIFIED_CHARACTERS,
  DesertHeroId,
  getCharactersForBiome,
  getLocalizedHero,
  HeroCharacterId,
  ICE_UNIFIED_CHARACTERS,
  IceHeroId,
} from './data/characters';
import { TRANSLATIONS } from './i18n/translations';
import {
  BiomeId,
  DayPhase,
  DecorUnlockItem,
  EnvironmentTheme,
  FloatingFeedback,
  FrostOrb,
  GameState,
  Language,
  MissionKind,
  OrbKind,
  PlayMode,
  PondRipple,
  RunMission,
  SavedProgress,
  SnowDensity,
  UpgradeKey,
  UpgradeLevels,
} from './types/game';
import { haptics } from './utils/haptics';
import { soundEngine } from './utils/soundEngine';
import iceDayBackdropUrl from './assets/images/glacial_ice_sanctuary_backdrop_1797592389966.jpg';
import iceNightBackdropUrl from './assets/images/ice_night_sanctuary_backdrop_1797598430600.jpg';
import desertDayBackdropUrl from './assets/images/desert_oasis_sanctuary_backdrop_1797593880991.jpg';
import desertNightBackdropUrl from './assets/images/desert_night_sanctuary_backdrop_1797603080364.jpg';

const STORAGE_KEY = 'starlight_oasis_progress_v3';
const LEGACY_STORAGE_KEY = 'frost_haven_progress_v2';
const DAY_NIGHT_CYCLE_MS = 45000;
const ICE_DAY_BACKDROP_URL = iceDayBackdropUrl;
const ICE_NIGHT_BACKDROP_URL = iceNightBackdropUrl;
const DESERT_DAY_BACKDROP_URL = desertDayBackdropUrl;
const DESERT_NIGHT_BACKDROP_URL = desertNightBackdropUrl;

const DECOR_CATALOG: Array<{
  id: 'campfire' | 'paper_boat' | 'ice_arch';
  cost: number;
}> = [
  { id: 'campfire', cost: 75 },
  { id: 'paper_boat', cost: 180 },
  { id: 'ice_arch', cost: 350 },
];

const MISSION_ROTATION: MissionKind[] = [
  'collect_coins',
  'catch_orbs',
  'jump_waves',
  'catch_powerups',
];

function createNextMission(idx: number, fortuneLevel: number): RunMission {
  const kind = MISSION_ROTATION[idx % MISSION_ROTATION.length];
  const tier = Math.floor(idx / MISSION_ROTATION.length);
  const target =
    kind === 'collect_coins'
      ? 12 + tier * 6
      : kind === 'catch_orbs'
      ? 3 + tier * 2
      : kind === 'jump_waves'
      ? 2 + tier
      : 1 + Math.floor(tier / 2);
  const baseReward =
    kind === 'collect_coins'
      ? 12 + tier * 4
      : kind === 'catch_orbs'
      ? 15 + tier * 5
      : kind === 'jump_waves'
      ? 18 + tier * 5
      : 20 + tier * 6;
  const rewardCoins = Math.round(baseReward * (1 + fortuneLevel * 0.2));
  return { id: idx + 1, kind, target, progress: 0, rewardCoins };
}

function getRunnerPacing(runCoins: number, isNight: boolean) {
  const progress = Math.min(runCoins, 260);
  const rawSpeed = Math.min(0.34, 0.12 + progress * 0.00085);
  const baseSpeed = isNight ? Math.min(0.39, rawSpeed * 1.12) : rawSpeed;
  const rawHazard = Math.min(0.45, 0.20 + progress * 0.001);
  const hazardRatio = isNight ? Math.min(0.50, rawHazard + 0.04) : rawHazard;
  const maxOrbs = Math.min(18, 9 + Math.floor(runCoins / 18));
  const rawSpawn = Math.max(700, 1450 - progress * 3.0);
  const spawnIntervalMs = isNight ? Math.max(640, rawSpawn * 0.92) : rawSpawn;
  return { baseSpeed, hazardRatio, maxOrbs, spawnIntervalMs };
}

const VALID_ICE_IDS = new Set<IceHeroId>(
  ICE_UNIFIED_CHARACTERS.map((c) => c.id as IceHeroId)
);
const VALID_DESERT_IDS = new Set<DesertHeroId>(
  DESERT_UNIFIED_CHARACTERS.map((c) => c.id as DesertHeroId)
);

const NIGHT_STARS: Array<{ left: number; top: number; size: number; delay: number }> = [
  { left: 7, top: 9, size: 2.5, delay: 0 },
  { left: 16, top: 18, size: 2, delay: 1.1 },
  { left: 24, top: 7, size: 3, delay: 0.4 },
  { left: 31, top: 15, size: 2, delay: 1.9 },
  { left: 42, top: 6, size: 2.5, delay: 0.8 },
  { left: 53, top: 14, size: 3, delay: 1.4 },
  { left: 61, top: 8, size: 2, delay: 0.2 },
  { left: 70, top: 17, size: 2.5, delay: 2.1 },
  { left: 79, top: 10, size: 3, delay: 0.7 },
  { left: 88, top: 16, size: 2, delay: 1.5 },
  { left: 93, top: 7, size: 2.5, delay: 0.9 },
  { left: 12, top: 27, size: 2, delay: 2.4 },
  { left: 37, top: 25, size: 2.5, delay: 1.3 },
  { left: 66, top: 26, size: 2, delay: 0.5 },
  { left: 84, top: 28, size: 2.5, delay: 1.8 },
];

function loadProgress(): SavedProgress {
  const defaults: SavedProgress = {
    language: 'ar',
    totalCoins: 0,
    bestScore: 0,
    bestRunCoins: 0,
    selectedBiome: 'ice',
    dayPhase: 'day',
    iceSelected: 'koko',
    iceUnlocked: ['koko'],
    desertSelected: 'samar',
    desertUnlocked: ['samar'],
    unlockedDecor: [],
    activeDecor: [],
    upgrades: { magnetLevel: 0, doubleLevel: 0, fortuneLevel: 0 },
  };
  try {
    const raw = localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<SavedProgress> & {
      selectedEnvironment?: string;
      iceDaySelected?: string;
      iceDayUnlocked?: string[];
      iceNightSelected?: string;
      iceNightUnlocked?: string[];
      desertDaySelected?: string;
      desertDayUnlocked?: string[];
      desertNightSelected?: string;
      desertNightUnlocked?: string[];
      serenityPoints?: number;
    };

    const rawIceSources = [
      ...(Array.isArray(parsed.iceUnlocked) ? parsed.iceUnlocked : []),
      ...(Array.isArray(parsed.iceDayUnlocked) ? parsed.iceDayUnlocked : []),
      ...(Array.isArray(parsed.iceNightUnlocked) ? parsed.iceNightUnlocked : []),
    ];
    const mergedIceSet = new Set<IceHeroId>(['koko']);
    for (const id of rawIceSources) {
      if (VALID_ICE_IDS.has(id as IceHeroId)) {
        mergedIceSet.add(id as IceHeroId);
      }
    }
    const iceUnlocked = Array.from(mergedIceSet);
    const iceCandidate = (parsed.iceSelected ??
      parsed.iceDaySelected ??
      parsed.iceNightSelected) as IceHeroId | undefined;
    const iceSelected =
      iceCandidate && mergedIceSet.has(iceCandidate) ? iceCandidate : 'koko';

    const rawDesertSources = [
      ...(Array.isArray(parsed.desertUnlocked) ? parsed.desertUnlocked : []),
      ...(Array.isArray(parsed.desertDayUnlocked) ? parsed.desertDayUnlocked : []),
      ...(Array.isArray(parsed.desertNightUnlocked) ? parsed.desertNightUnlocked : []),
    ];
    const mergedDesertSet = new Set<DesertHeroId>(['samar']);
    for (const id of rawDesertSources) {
      if (VALID_DESERT_IDS.has(id as DesertHeroId)) {
        mergedDesertSet.add(id as DesertHeroId);
      }
    }
    const desertUnlocked = Array.from(mergedDesertSet);
    const desertCandidate = (parsed.desertSelected ??
      parsed.desertDaySelected ??
      parsed.desertNightSelected) as DesertHeroId | undefined;
    const desertSelected =
      desertCandidate && mergedDesertSet.has(desertCandidate) ? desertCandidate : 'samar';

    const rawEnv = parsed.selectedEnvironment as string | undefined;
    const selectedBiome: BiomeId =
      parsed.selectedBiome === 'desert' ||
      rawEnv === 'desert' ||
      rawEnv === 'desert_day' ||
      rawEnv === 'desert_night'
        ? 'desert'
        : 'ice';

    const dayPhase: DayPhase =
      parsed.dayPhase === 'night' ||
      rawEnv === 'ice_night' ||
      rawEnv === 'desert_night'
        ? 'night'
        : 'day';

    const language: Language =
      parsed.language === 'en' ? 'en' : parsed.language === 'fr' ? 'fr' : 'ar';

    const legacyCoins =
      typeof parsed.serenityPoints === 'number'
        ? Math.floor(parsed.serenityPoints / 5)
        : 0;

    const clampLevel = (val: unknown) =>
      typeof val === 'number' && Number.isFinite(val)
        ? Math.max(0, Math.min(MAX_UPGRADE_LEVEL, Math.floor(val)))
        : 0;

    const upgrades: UpgradeLevels = {
      magnetLevel: clampLevel(parsed.upgrades?.magnetLevel),
      doubleLevel: clampLevel(parsed.upgrades?.doubleLevel),
      fortuneLevel: clampLevel(parsed.upgrades?.fortuneLevel),
    };

    return {
      language,
      totalCoins: typeof parsed.totalCoins === 'number' ? Math.max(0, parsed.totalCoins) : legacyCoins,
      bestScore: typeof parsed.bestScore === 'number' ? parsed.bestScore : 0,
      bestRunCoins: typeof parsed.bestRunCoins === 'number' ? parsed.bestRunCoins : 0,
      selectedBiome,
      dayPhase,
      iceSelected,
      iceUnlocked,
      desertSelected,
      desertUnlocked,
      unlockedDecor: Array.isArray(parsed.unlockedDecor) ? parsed.unlockedDecor : [],
      activeDecor: Array.isArray(parsed.activeDecor) ? parsed.activeDecor : [],
      upgrades,
    };
  } catch {
    return defaults;
  }
}

export default function App() {
  const initial = useMemo(() => loadProgress(), []);

  const [language, setLanguage] = useState<Language>(initial.language);
  const [gameState, setGameState] = useState<GameState>('WELCOME');
  const [playMode, setPlayMode] = useState<PlayMode>('HARMONY_GAME');
  const [biome, setBiome] = useState<BiomeId>(initial.selectedBiome);
  const [dayPhase, setDayPhase] = useState<DayPhase>(initial.dayPhase);
  const [snowDensity, setSnowDensity] = useState<SnowDensity>('gentle');
  const [muted, setMuted] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [ambientWind, setAmbientWind] = useState(false);
  const [backdropFailed, setBackdropFailed] = useState(false);

  const [totalCoins, setTotalCoins] = useState(initial.totalCoins);
  const [bestScore, setBestScore] = useState(initial.bestScore);
  const [bestRunCoins, setBestRunCoins] = useState(initial.bestRunCoins);

  // Unified per-biome character state (32 heroes each: Day & Night combined)
  const [iceSelected, setIceSelected] = useState<IceHeroId>(initial.iceSelected);
  const [iceUnlocked, setIceUnlocked] = useState<IceHeroId[]>(initial.iceUnlocked);

  const [desertSelected, setDesertSelected] = useState<DesertHeroId>(initial.desertSelected);
  const [desertUnlocked, setDesertUnlocked] = useState<DesertHeroId[]>(initial.desertUnlocked);

  const [runCoins, setRunCoins] = useState(0);
  const [runScore, setRunScore] = useState(0);
  const [lostByHazard, setLostByHazard] = useState<'red' | 'violet' | 'wave' | null>(null);
  const [announcementBanner, setAnnouncementBanner] = useState<string | null>(null);

  const [skyGlowBoost, setSkyGlowBoost] = useState(18);
  const [unlockedDecor, setUnlockedDecor] = useState<string[]>(initial.unlockedDecor);
  const [activeDecor, setActiveDecor] = useState<string[]>(initial.activeDecor);
  const [upgrades, setUpgrades] = useState<UpgradeLevels>(initial.upgrades);

  // Active power-ups, Coin Fever & Rolling Run Mission state
  const [hasShield, setHasShield] = useState(false);
  const [magnetSecondsLeft, setMagnetSecondsLeft] = useState(0);
  const [doubleSecondsLeft, setDoubleSecondsLeft] = useState(0);
  const [feverSecondsLeft, setFeverSecondsLeft] = useState(0);
  const [mission, setMission] = useState<RunMission>(() =>
    createNextMission(0, initial.upgrades.fortuneLevel)
  );

  const [lanternsLit, setLanternsLit] = useState<[boolean, boolean]>([true, false]);
  const [orbs, setOrbs] = useState<FrostOrb[]>([]);
  const [ripples, setRipples] = useState<PondRipple[]>([]);
  const [feedbacks, setFeedbacks] = useState<FloatingFeedback[]>([]);
  const [burstRequest, setBurstRequest] = useState<{
    id: number;
    xPercent: number;
    yPercent: number;
    color?: string;
  } | null>(null);

  const [reducedMotion, setReducedMotion] = useState(false);
  const nextIdRef = useRef(1);

  // Player-controlled hero state & 60fps physics refs
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [playerX, setPlayerX] = useState(50);
  const [facing, setFacing] = useState<'left' | 'right'>('right');
  const [isMoving, setIsMoving] = useState(false);
  const [jumpHeightPx, setJumpHeightPx] = useState(0);
  const [justCaught, setJustCaught] = useState(false);
  const topChromeRef = useRef<HTMLDivElement | null>(null);
  const [hudBottomPx, setHudBottomPx] = useState(108);

  const playerXRef = useRef(50);
  const targetXRef = useRef(50);
  const facingRef = useRef<'left' | 'right'>('right');
  const isMovingRef = useRef(false);
  const jumpOffsetRef = useRef(0);
  const jumpVelRef = useRef(0);
  const keysRef = useRef<{ left: boolean; right: boolean }>({ left: false, right: false });
  const touchStartYRef = useRef<number | null>(null);
  const touchJumpedRef = useRef(false);
  const orbsRef = useRef<FrostOrb[]>([]);
  const lastSpawnTimeRef = useRef(0);
  const lastCatchTimeRef = useRef(0);
  const lastWaveSpawnRef = useRef(0);
  const lastDayNightShiftRef = useRef(0);
  const lastHudSyncRef = useRef(0);
  const catchPulseTimerRef = useRef<number | null>(null);
  const runCoinsRef = useRef(0);
  const runScoreRef = useRef(0);
  const totalCoinsRef = useRef(initial.totalCoins);
  const coinStreakRef = useRef(0);
  const notifiedUnlockRef = useRef<string | null>(null);
  const upgradesRef = useRef<UpgradeLevels>(initial.upgrades);
  const hasShieldRef = useRef(false);
  const magnetUntilRef = useRef(0);
  const doubleUntilRef = useRef(0);
  const feverUntilRef = useRef(0);
  const missionIndexRef = useRef(0);
  const missionRef = useRef<RunMission>(mission);
  const decorCooldownRef = useRef<Record<string, number>>({});
  const dayPhaseRef = useRef<DayPhase>(dayPhase);

  upgradesRef.current = upgrades;
  totalCoinsRef.current = totalCoins;
  runScoreRef.current = runScore;
  dayPhaseRef.current = dayPhase;

  const isTouchDevice = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(any-pointer: coarse)').matches ||
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0 ||
      /android|iphone|ipad|ipod|tablet|mobile/i.test(navigator.userAgent)
    );
  }, [gameState]);

  const environment: EnvironmentTheme = `${biome}_${dayPhase}`;
  const isDesert = biome === 'desert';
  const isNight = dayPhase === 'night';
  const isDesertDay = isDesert && !isNight;
  const isDesertNight = isDesert && isNight;
  const isIceNight = !isDesert && isNight;
  const envRoster = useMemo(() => getCharactersForBiome(biome), [biome]);

  const selectedCharacter: HeroCharacterId = isDesert ? desertSelected : iceSelected;
  const unlockedCharacters: HeroCharacterId[] = isDesert ? desertUnlocked : iceUnlocked;

  const t = TRANSLATIONS[language];
  const isRtl = language === 'ar';

  const activeHeroObj = useMemo(
    () => envRoster.find((c) => c.id === selectedCharacter) ?? envRoster[0],
    [envRoster, selectedCharacter]
  );

  const activeHeroL10n = useMemo(
    () => getLocalizedHero(activeHeroObj, language),
    [activeHeroObj, language]
  );

  const nextLockedHero = useMemo(
    () => envRoster.find((c) => !unlockedCharacters.includes(c.id)) ?? null,
    [envRoster, unlockedCharacters]
  );

  const canUnlockNextHero = Boolean(nextLockedHero && totalCoins >= nextLockedHero.requiredCoins);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    setBackdropFailed(false);
  }, [biome]);

  // Continuously measure real bottom edge of header + Mission bar so hazard warnings never overlap
  useEffect(() => {
    const el = topChromeRef.current;
    if (!el) return;
    const measure = () => {
      const h = Math.ceil(el.getBoundingClientRect().bottom);
      if (h > 0) setHudBottomPx((prev) => (prev === h ? prev : h));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [gameState, playMode, hasShield, magnetSecondsLeft > 0, doubleSecondsLeft > 0, feverSecondsLeft > 0]);

  // Auto-light both lanterns when night falls for warm cozy illumination
  useEffect(() => {
    if (isNight) {
      setLanternsLit([true, true]);
    }
  }, [isNight]);

  useEffect(() => {
    const payload: SavedProgress = {
      language,
      totalCoins,
      bestScore,
      bestRunCoins,
      selectedBiome: biome,
      dayPhase,
      iceSelected,
      iceUnlocked,
      desertSelected,
      desertUnlocked,
      unlockedDecor,
      activeDecor,
      upgrades,
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [
    language,
    totalCoins,
    bestScore,
    bestRunCoins,
    biome,
    dayPhase,
    iceSelected,
    iceUnlocked,
    desertSelected,
    desertUnlocked,
    unlockedDecor,
    activeDecor,
    upgrades,
  ]);

  const spawnFeedback = useCallback(
    (xPercent: number, yPercent: number, text: string, tone: FloatingFeedback['tone'] = 'ice') => {
      const id = nextIdRef.current++;
      setFeedbacks((prev) => [...prev.slice(-6), { id, xPercent, yPercent, text, tone }]);
      setTimeout(() => {
        setFeedbacks((prev) => prev.filter((item) => item.id !== id));
      }, 1750);
    },
    []
  );

  const triggerBurst = useCallback((xPercent: number, yPercent: number, color?: string) => {
    setBurstRequest({ id: nextIdRef.current++, xPercent, yPercent, color });
  }, []);

  const showBanner = useCallback((msg: string) => {
    setAnnouncementBanner(msg);
    setTimeout(() => {
      setAnnouncementBanner((curr) => (curr === msg ? null : curr));
    }, 2800);
  }, []);

  const grantDecorBonus = useCallback((decorKey: string, coinGain: number, glowGain: number) => {
    setSkyGlowBoost((prev) => Math.min(100, prev + glowGain));
    const now = Date.now();
    if (now - (decorCooldownRef.current[decorKey] ?? 0) >= 8000) {
      decorCooldownRef.current[decorKey] = now;
      setTotalCoins((c) => {
        const next = c + coinGain;
        totalCoinsRef.current = next;
        return next;
      });
    }
  }, []);

  const toggleDayNightAuto = useCallback(
    (announcementOverride?: string) => {
      const nextPhase: DayPhase = dayPhaseRef.current === 'day' ? 'night' : 'day';
      dayPhaseRef.current = nextPhase;
      setDayPhase(nextPhase);
      lastDayNightShiftRef.current = performance.now();
      haptics.dayNightShift();
      if (nextPhase === 'night') {
        setLanternsLit([true, true]);
      }
      const msg =
        announcementOverride ??
        (nextPhase === 'night' ? t.nightShiftBanner : t.dayShiftBanner);
      showBanner(msg);
    },
    [showBanner, t.dayShiftBanner, t.nightShiftBanner]
  );

  const toggleDayNightAutoRef = useRef(toggleDayNightAuto);
  toggleDayNightAutoRef.current = toggleDayNightAuto;

  const triggerJump = useCallback(() => {
    if (jumpOffsetRef.current <= 0.5) {
      jumpVelRef.current = 335;
      soundEngine.playJump();
      haptics.jump();
    }
  }, []);

  const steerToClientX = useCallback((clientX: number) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const xPct = ((clientX - rect.left) / rect.width) * 100;
    targetXRef.current = Math.min(90, Math.max(10, xPct));
  }, []);

  const advanceMission = useCallback(
    (kind: MissionKind, amount = 1) => {
      if (playMode !== 'HARMONY_GAME') return;
      const cur = missionRef.current;
      if (cur.kind !== kind) return;
      const nextProgress = cur.progress + amount;
      if (nextProgress >= cur.target) {
        const reward = cur.rewardCoins;
        setTotalCoins((c) => {
          const next = c + reward;
          totalCoinsRef.current = next;
          return next;
        });
        const nextRunCoins = runCoinsRef.current + reward;
        runCoinsRef.current = nextRunCoins;
        setRunCoins(nextRunCoins);
        setBestRunCoins((prev) => Math.max(prev, nextRunCoins));
        soundEngine.playMissionComplete();
        const nextPhase: DayPhase = dayPhaseRef.current === 'day' ? 'night' : 'day';
        toggleDayNightAuto(
          `${t.missionCompleteBanner} +${reward} · ${
            nextPhase === 'night' ? t.nightShiftBanner : t.dayShiftBanner
          }`
        );
        missionIndexRef.current += 1;
        const nextM = createNextMission(missionIndexRef.current, upgradesRef.current.fortuneLevel);
        missionRef.current = nextM;
        setMission(nextM);
      } else {
        const updated: RunMission = { ...cur, progress: nextProgress };
        missionRef.current = updated;
        setMission(updated);
      }
    },
    [playMode, t.dayShiftBanner, t.missionCompleteBanner, t.nightShiftBanner, toggleDayNightAuto]
  );

  const advanceMissionRef = useRef(advanceMission);
  advanceMissionRef.current = advanceMission;

  const handleCatchOrbCollision = useCallback(
    (orb: FrostOrb) => {
      const now = performance.now();

      if (orb.hue === 'hazard_red' || orb.hue === 'hazard_violet' || orb.hue === 'ground_wave') {
        if (playMode !== 'HARMONY_GAME') return;

        if (hasShieldRef.current) {
          hasShieldRef.current = false;
          setHasShield(false);
          soundEngine.playShieldBreak();
          haptics.shieldSave();
          triggerBurst(orb.xPercent, orb.yPercent, 'rgba(34, 211, 238, 0.95)');
          spawnFeedback(orb.xPercent, orb.yPercent - 6, t.shieldSavedFeedback, 'ice');
          return;
        }

        soundEngine.playHazardHit();
        haptics.hit();
        coinStreakRef.current = 0;
        magnetUntilRef.current = 0;
        doubleUntilRef.current = 0;
        feverUntilRef.current = 0;
        hasShieldRef.current = false;
        setHasShield(false);
        setMagnetSecondsLeft(0);
        setDoubleSecondsLeft(0);
        setFeverSecondsLeft(0);

        const hazardColor =
          orb.hue === 'ground_wave'
            ? 'rgba(56, 189, 248, 0.95)'
            : orb.hue === 'hazard_red'
            ? 'rgba(239, 68, 68, 0.95)'
            : 'rgba(168, 85, 247, 0.95)';
        triggerBurst(orb.xPercent, orb.yPercent, hazardColor);
        setLostByHazard(
          orb.hue === 'ground_wave' ? 'wave' : orb.hue === 'hazard_red' ? 'red' : 'violet'
        );
        setBestScore((prev) => Math.max(prev, runScoreRef.current));
        setBestRunCoins((prev) => Math.max(prev, runCoinsRef.current));
        orbsRef.current = [];
        setOrbs([]);
        setGameState('GAME_OVER');
        return;
      }

      setJustCaught(true);
      if (catchPulseTimerRef.current) {
        window.clearTimeout(catchPulseTimerRef.current);
      }
      catchPulseTimerRef.current = window.setTimeout(() => {
        setJustCaught(false);
      }, 220);

      if (orb.hue === 'magnet' || orb.hue === 'shield' || orb.hue === 'double_coins') {
        soundEngine.playPowerUp();
        haptics.powerUp();
        advanceMissionRef.current('catch_powerups', 1);
        const nextScore = runScoreRef.current + 15;
        runScoreRef.current = nextScore;
        setRunScore(nextScore);
        setBestScore((prev) => Math.max(prev, nextScore));

        if (orb.hue === 'magnet') {
          const durMs = (6 + upgradesRef.current.magnetLevel * 2) * 1000;
          magnetUntilRef.current = now + durMs;
          setMagnetSecondsLeft(Math.ceil(durMs / 1000));
          triggerBurst(orb.xPercent, orb.yPercent, 'rgba(244, 63, 94, 0.95)');
          spawnFeedback(orb.xPercent, orb.yPercent - 5, t.magnetLabel, 'warm');
        } else if (orb.hue === 'shield') {
          hasShieldRef.current = true;
          setHasShield(true);
          triggerBurst(orb.xPercent, orb.yPercent, 'rgba(34, 211, 238, 0.95)');
          spawnFeedback(orb.xPercent, orb.yPercent - 5, t.shieldLabel, 'ice');
        } else {
          const durMs = (6 + upgradesRef.current.doubleLevel * 2) * 1000;
          doubleUntilRef.current = now + durMs;
          setDoubleSecondsLeft(Math.ceil(durMs / 1000));
          triggerBurst(orb.xPercent, orb.yPercent, 'rgba(250, 204, 21, 0.95)');
          spawnFeedback(orb.xPercent, orb.yPercent - 5, t.doubleLabel, 'coin');
        }
        return;
      }

      const isCoin = orb.hue === 'coin';
      const mult = now < doubleUntilRef.current ? 2 : 1;
      const baseCoinGain = orb.hue === 'gold' || orb.hue === 'aurora' ? 2 : 1;
      const coinGain = baseCoinGain * mult;
      const basePts = isCoin ? 15 : orb.hue === 'gold' || orb.hue === 'aurora' ? 20 : 10;
      const pts = basePts * mult;

      const nextRunCoins = runCoinsRef.current + coinGain;
      runCoinsRef.current = nextRunCoins;
      setRunCoins(nextRunCoins);
      setBestRunCoins((prev) => Math.max(prev, nextRunCoins));

      const nextTotalCoins = totalCoinsRef.current + coinGain;
      totalCoinsRef.current = nextTotalCoins;
      setTotalCoins(nextTotalCoins);

      const nextRunScore = runScoreRef.current + pts;
      runScoreRef.current = nextRunScore;
      setRunScore(nextRunScore);
      setBestScore((prev) => Math.max(prev, nextRunScore));
      setSkyGlowBoost((prev) => Math.min(100, prev + (isCoin ? 4 : 7)));

      if (isCoin) {
        coinStreakRef.current += 1;
        const streak = coinStreakRef.current;
        soundEngine.playCoinCollect(streak);
        haptics.coin(streak);
        triggerBurst(orb.xPercent, orb.yPercent, 'rgba(250, 204, 21, 0.95)');
        spawnFeedback(
          orb.xPercent,
          orb.yPercent - 4,
          streak >= 3 ? `+${coinGain} · ×${streak}` : `+${coinGain}`,
          'coin'
        );
        advanceMissionRef.current('collect_coins', coinGain);

        const feverThreshold = Math.max(8, 12 - upgradesRef.current.fortuneLevel);
        if (
          playMode === 'HARMONY_GAME' &&
          streak >= feverThreshold &&
          now >= feverUntilRef.current
        ) {
          feverUntilRef.current = now + 4500;
          coinStreakRef.current = 0;
          setFeverSecondsLeft(5);
          soundEngine.playFeverStart();
          haptics.powerUp();
          showBanner(t.feverLabel);
        }
      } else {
        soundEngine.playOrbCollect(nextRunCoins);
        haptics.coin(1);
        advanceMissionRef.current('catch_orbs', 1);
        const burstColor =
          orb.hue === 'gold'
            ? 'rgba(253, 224, 71, 0.95)'
            : orb.hue === 'aurora'
            ? 'rgba(110, 231, 183, 0.95)'
            : 'rgba(186, 230, 253, 0.95)';
        triggerBurst(orb.xPercent, orb.yPercent, burstColor);
        spawnFeedback(
          orb.xPercent,
          orb.yPercent - 4,
          `+${coinGain} · +${pts}`,
          orb.hue === 'gold' ? 'warm' : 'aurora'
        );
      }

      if (
        nextLockedHero &&
        nextTotalCoins >= nextLockedHero.requiredCoins &&
        notifiedUnlockRef.current !== `${biome}:${nextLockedHero.id}`
      ) {
        notifiedUnlockRef.current = `${biome}:${nextLockedHero.id}`;
        const heroL10n = getLocalizedHero(nextLockedHero, language);
        showBanner(`${t.readyToUnlockBanner} ${heroL10n.name}!`);
      }
    },
    [
      playMode,
      triggerBurst,
      nextLockedHero,
      biome,
      language,
      t,
      showBanner,
      spawnFeedback,
    ]
  );

  const handleCatchOrbRef = useRef(handleCatchOrbCollision);
  handleCatchOrbRef.current = handleCatchOrbCollision;

  // Keyboard movement & jump controls
  useEffect(() => {
    if (gameState !== 'PLAYING') {
      keysRef.current = { left: false, right: false };
      return;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        keysRef.current.left = true;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        keysRef.current.right = true;
      } else if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.key === ' ') {
        e.preventDefault();
        triggerJump();
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        keysRef.current.left = false;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        keysRef.current.right = false;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [gameState, triggerJump]);

  // Direct mobile touch finger-tracking + swipe-up-to-jump across the entire playfield
  useEffect(() => {
    const el = stageRef.current;
    if (!el || gameState !== 'PLAYING') return;

    const isControlChrome = (target: EventTarget | null) =>
      target instanceof HTMLElement && Boolean(target.closest('header, footer'));

    const onTouchStart = (e: TouchEvent) => {
      if (isControlChrome(e.target) || e.touches.length === 0) return;
      touchStartYRef.current = e.touches[0].clientY;
      touchJumpedRef.current = false;
      steerToClientX(e.touches[0].clientX);
    };

    const onTouchMove = (e: TouchEvent) => {
      if (isControlChrome(e.target) || e.touches.length === 0) return;
      e.preventDefault();
      steerToClientX(e.touches[0].clientX);
      if (
        !touchJumpedRef.current &&
        touchStartYRef.current !== null &&
        e.touches[0].clientY - touchStartYRef.current < -36
      ) {
        touchJumpedRef.current = true;
        triggerJump();
      }
    };

    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    return () => {
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
    };
  }, [gameState, steerToClientX, triggerJump]);

  // 60fps Endless Coin-Run Loop: character steering, Subway-style coin trails, and collision catching
  useEffect(() => {
    if (gameState !== 'PLAYING') return;

    const LANES = [15, 32, 50, 68, 85];

    const isLaneClear = (laneX: number, minYThreshold = 34, minDistX = 14) =>
      !orbsRef.current.some(
        (o) => o.yPercent < minYThreshold && Math.abs(o.xPercent - laneX) < minDistX
      );

    const isSpotClear = (x: number, y: number) =>
      !orbsRef.current.some(
        (o) => Math.abs(o.xPercent - x) < 11 && Math.abs(o.yPercent - y) < 10
      );

    const pickFreeLanes = (minYThreshold = 34, minDistX = 14) =>
      LANES.filter((laneX) => isLaneClear(laneX, minYThreshold, minDistX));

    const spawnCoinTrail = (
      speedBase: number,
      forcedStartX?: number,
      startYOffset = 12
    ): FrostOrb[] => {
      const freeLanes = pickFreeLanes(34, 14);
      const startX =
        forcedStartX !== undefined
          ? forcedStartX
          : freeLanes.length > 0
          ? freeLanes[Math.floor(Math.random() * freeLanes.length)]
          : -1;

      if (startX < 0) return [];

      const count = 3 + Math.floor(Math.random() * 2); // 3 to 4 crisp coins per trail
      const pattern = Math.random();
      const vxStep =
        pattern < 0.55
          ? 0
          : startX <= 32
          ? 3.2
          : startX >= 68
          ? -3.2
          : pattern < 0.78
          ? 3.2
          : -3.2;

      const coins: FrostOrb[] = [];
      for (let i = 0; i < count; i++) {
        const x = Math.min(88, Math.max(12, startX + i * vxStep));
        const y = startYOffset - i * 10.5;
        if (isSpotClear(x, y)) {
          coins.push({
            id: nextIdRef.current++,
            xPercent: x,
            yPercent: y,
            vx: 0,
            vy: speedBase,
            size: 33,
            hue: 'coin',
            phase: i * 0.45,
          });
        }
      }
      return coins;
    };

    const spawnWave = (forceSafe = false): FrostOrb[] => {
      const now = performance.now();
      const isChallenge = playMode === 'HARMONY_GAME';
      const isFever = isChallenge && now < feverUntilRef.current;
      const pacing = getRunnerPacing(runCoinsRef.current, dayPhaseRef.current === 'night');
      const speedBase = isChallenge ? pacing.baseSpeed : 0.11;

      if (isFever) {
        return spawnCoinTrail(speedBase * 1.15);
      }

      if (!forceSafe && isChallenge && Math.random() < pacing.hazardRatio) {
        const freeLanes = pickFreeLanes(26, 13);
        if (freeLanes.length === 0) return [];
        const hx = freeLanes[Math.floor(Math.random() * freeLanes.length)];
        const hazardHue: OrbKind = Math.random() < 0.5 ? 'hazard_red' : 'hazard_violet';
        return [
          {
            id: nextIdRef.current++,
            xPercent: hx,
            yPercent: -2,
            vx: (Math.random() - 0.5) * 0.06,
            vy: speedBase + 0.02 + Math.random() * 0.03,
            size: 25 + Math.random() * 4,
            hue: hazardHue,
            phase: Math.random() * Math.PI * 2,
          },
        ];
      }

      const powerChance = 0.08 + upgradesRef.current.fortuneLevel * 0.015;
      if (!forceSafe && isChallenge && Math.random() < powerChance) {
        const freeLanes = pickFreeLanes(26, 13);
        if (freeLanes.length > 0) {
          const px = freeLanes[Math.floor(Math.random() * freeLanes.length)];
          const pool: OrbKind[] = hasShieldRef.current
            ? ['magnet', 'double_coins']
            : ['magnet', 'shield', 'double_coins'];
          return [
            {
              id: nextIdRef.current++,
              xPercent: px,
              yPercent: 10,
              vx: 0,
              vy: speedBase * 0.95,
              size: 32,
              hue: pool[Math.floor(Math.random() * pool.length)],
              phase: Math.random() * Math.PI * 2,
            },
          ];
        }
      }

      // 68% chance to drop a Subway-Surfers-style multi-coin trail in a clear lane
      if (forceSafe || Math.random() < 0.68) {
        return spawnCoinTrail(speedBase);
      }

      const freeLanes = pickFreeLanes(24, 12);
      if (freeLanes.length === 0) return [];
      const bx = freeLanes[Math.floor(Math.random() * freeLanes.length)];
      const bonusHues: OrbKind[] = isDesert ? ['gold', 'aurora', 'ice'] : ['ice', 'aurora', 'gold'];
      return [
        {
          id: nextIdRef.current++,
          xPercent: bx,
          yPercent: 11,
          vx: (Math.random() - 0.5) * 0.05,
          vy: speedBase + Math.random() * 0.02,
          size: 24 + Math.random() * 5,
          hue: bonusHues[Math.floor(Math.random() * bonusHues.length)],
          phase: Math.random() * Math.PI * 2,
        },
      ];
    };

    if (orbsRef.current.length === 0) {
      const leftTrail = spawnCoinTrail(0.12, LANES[1], 14);
      const rightTrail = spawnCoinTrail(0.12, LANES[3], 6);
      orbsRef.current = [...leftTrail, ...rightTrail];
      setOrbs([...orbsRef.current]);
    }
    lastSpawnTimeRef.current = performance.now();
    lastWaveSpawnRef.current = performance.now();
    lastDayNightShiftRef.current = performance.now();

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      const dt60 = dt * 60;

      // 1. Update character horizontal position
      if (keysRef.current.left && !keysRef.current.right) {
        targetXRef.current = Math.max(10, playerXRef.current - 74 * dt);
      } else if (keysRef.current.right && !keysRef.current.left) {
        targetXRef.current = Math.min(90, playerXRef.current + 74 * dt);
      }

      const diff = targetXRef.current - playerXRef.current;
      const followRate = Math.min(1, 24 * dt);
      const step = Math.abs(diff) < 0.08 ? diff : diff * followRate;
      const nextPlayerX = Math.min(90, Math.max(10, playerXRef.current + step));

      if (Math.abs(step) > 0.04) {
        const nextDir: 'left' | 'right' = step > 0 ? 'right' : 'left';
        if (nextDir !== facingRef.current) {
          facingRef.current = nextDir;
          setFacing(nextDir);
        }
      }

      const movingNow = Math.abs(diff) > 0.45;
      if (movingNow !== isMovingRef.current) {
        isMovingRef.current = movingNow;
        setIsMoving(movingNow);
      }

      if (Math.abs(nextPlayerX - playerXRef.current) > 0.01) {
        playerXRef.current = nextPlayerX;
        setPlayerX(nextPlayerX);
      }

      // 2. Update jump arc
      if (jumpOffsetRef.current > 0 || jumpVelRef.current > 0) {
        jumpOffsetRef.current += jumpVelRef.current * dt;
        jumpVelRef.current -= 780 * dt;
        if (jumpOffsetRef.current <= 0) {
          jumpOffsetRef.current = 0;
          jumpVelRef.current = 0;
        }
        setJumpHeightPx(Math.round(jumpOffsetRef.current));
      }

      // 2b. Throttled HUD countdown sync for active buffs
      if (now - lastHudSyncRef.current >= 160) {
        lastHudSyncRef.current = now;
        const magLeft = Math.max(0, Math.ceil((magnetUntilRef.current - now) / 1000));
        const dblLeft = Math.max(0, Math.ceil((doubleUntilRef.current - now) / 1000));
        const fevLeft = Math.max(0, Math.ceil((feverUntilRef.current - now) / 1000));
        setMagnetSecondsLeft((prev) => (prev === magLeft ? prev : magLeft));
        setDoubleSecondsLeft((prev) => (prev === dblLeft ? prev : dblLeft));
        setFeverSecondsLeft((prev) => (prev === fevLeft ? prev : fevLeft));
      }

      // 3. Auto-cycle Day <-> Night every 45s in Coin Run, and spawn waves
      const isChallenge = playMode === 'HARMONY_GAME';
      if (isChallenge && now - lastDayNightShiftRef.current >= DAY_NIGHT_CYCLE_MS) {
        lastDayNightShiftRef.current = now;
        toggleDayNightAutoRef.current();
      }

      const isFever = isChallenge && now < feverUntilRef.current;
      const pacing = getRunnerPacing(runCoinsRef.current, dayPhaseRef.current === 'night');
      const spawnInterval = isFever
        ? 520
        : isChallenge
        ? pacing.spawnIntervalMs
        : 1550;
      const cap = isFever ? 24 : isChallenge ? pacing.maxOrbs : 12;
      if (now - lastSpawnTimeRef.current >= spawnInterval) {
        lastSpawnTimeRef.current = now;
        if (orbsRef.current.length < cap) {
          orbsRef.current.push(...spawnWave(false));
        }
      }

      if (
        isChallenge &&
        !isFever &&
        runCoinsRef.current >= 4 &&
        now - lastWaveSpawnRef.current >= 6500 &&
        !orbsRef.current.some((o) => o.hue === 'ground_wave')
      ) {
        lastWaveSpawnRef.current = now;
        const fromLeft = Math.random() < 0.5;
        orbsRef.current.push({
          id: nextIdRef.current++,
          xPercent: fromLeft ? 4 : 96,
          yPercent: isDesert ? 59 : 77,
          vx: fromLeft ? 0.28 : -0.28,
          vy: 0,
          size: 36,
          hue: 'ground_wave',
          phase: 0,
          cleared: false,
        });
      }

      // 4. Advance items & detect collision with the controlled hero
      const rect = stageRef.current?.getBoundingClientRect();
      const stageW = rect?.width || window.innerWidth;
      const stageH = rect?.height || window.innerHeight;
      const heroBottomRatio = isDesert ? 0.39 : 0.21;
      const heroYPercent = (1 - heroBottomRatio) * 100 - 6;
      const hx = (playerXRef.current / 100) * stageW;
      const hy = stageH * (1 - heroBottomRatio) - 46 - jumpOffsetRef.current;
      const magnetActiveNow = now < magnetUntilRef.current;
      const magnetRadiusPct = 22 + upgradesRef.current.magnetLevel * 6;

      const swayAmp =
        reducedMotion
          ? 0
          : isChallenge
          ? 0.045
          : 0.025;

      const remainingOrbs: FrostOrb[] = [];
      let hitHazardOrb: FrostOrb | null = null;
      let caughtSafeOrb: FrostOrb | null = null;
      const canCatchSafeThisFrame = now - lastCatchTimeRef.current >= 20;

      for (const orb of orbsRef.current) {
        if (orb.hue === 'ground_wave') {
          const nx = orb.xPercent + orb.vx * dt60;
          if (nx < -6 || nx > 106) continue;

          const closeX = Math.abs(nx - playerXRef.current) < 6.2;
          let cleared = orb.cleared;

          if (closeX && !cleared) {
            if (jumpOffsetRef.current >= 24) {
              cleared = true;
              const mult = now < doubleUntilRef.current ? 2 : 1;
              const dodgeCoins = 2 * mult;
              const nextRunCoins = runCoinsRef.current + dodgeCoins;
              runCoinsRef.current = nextRunCoins;
              setRunCoins(nextRunCoins);
              setBestRunCoins((prev) => Math.max(prev, nextRunCoins));
              const nextTotal = totalCoinsRef.current + dodgeCoins;
              totalCoinsRef.current = nextTotal;
              setTotalCoins(nextTotal);
              const nextScore = runScoreRef.current + 25 * mult;
              runScoreRef.current = nextScore;
              setRunScore(nextScore);
              setBestScore((prev) => Math.max(prev, nextScore));
              soundEngine.playIceChime(6, 0.1);
              triggerBurst(nx, orb.yPercent - 3, 'rgba(56, 189, 248, 0.9)');
              spawnFeedback(nx, orb.yPercent - 8, t.jumpedWaveFeedback, 'aurora');
              advanceMissionRef.current('jump_waves', 1);
            } else {
              hitHazardOrb = { ...orb, xPercent: nx };
              if (hasShieldRef.current) {
                cleared = true;
                remainingOrbs.push({ ...orb, xPercent: nx, cleared });
                continue;
              }
              break;
            }
          }

          remainingOrbs.push({ ...orb, xPercent: nx, cleared });
          continue;
        }

        const isCoin = orb.hue === 'coin';
        const isPower =
          orb.hue === 'magnet' || orb.hue === 'shield' || orb.hue === 'double_coins';
        const sway =
          !isCoin && !isPower && swayAmp > 0
            ? Math.sin(now * 0.0016 + orb.phase) * swayAmp * dt60
            : 0;
        let nx = orb.xPercent + orb.vx * dt60 + sway;
        let nvx = orb.vx;
        if (nx < 10) {
          nx = 10;
          nvx = Math.abs(nvx);
        } else if (nx > 90) {
          nx = 90;
          nvx = -Math.abs(nvx);
        }
        let ny = orb.yPercent + orb.vy * dt60;

        if (
          magnetActiveNow &&
          (orb.hue === 'coin' || orb.hue === 'ice' || orb.hue === 'gold' || orb.hue === 'aurora')
        ) {
          const dxPct = playerXRef.current - nx;
          const dyPct = heroYPercent - ny;
          const dPct = Math.hypot(dxPct, dyPct);
          if (dPct > 0.4 && dPct <= magnetRadiusPct) {
            nx += (dxPct / dPct) * 0.58 * dt60;
            ny += (dyPct / dPct) * 0.48 * dt60;
          }
        }

        const ox = (nx / 100) * stageW;
        const oy = (ny / 100) * stageH;
        const dist = Math.hypot(ox - hx, oy - hy);
        const isHazard = orb.hue === 'hazard_red' || orb.hue === 'hazard_violet';
        const hitRadius = isHazard ? 24 + orb.size * 0.35 : 46 + orb.size * 0.5;

        const updatedOrb: FrostOrb = {
          ...orb,
          xPercent: nx,
          yPercent: ny,
          vx: nvx,
        };

        if (dist <= hitRadius) {
          if (isHazard && isChallenge) {
            hitHazardOrb = updatedOrb;
            if (hasShieldRef.current) {
              continue;
            }
            break;
          } else if (!isHazard && canCatchSafeThisFrame && !caughtSafeOrb) {
            caughtSafeOrb = updatedOrb;
            lastCatchTimeRef.current = now;
            continue;
          }
        }

        if (ny < 87) {
          remainingOrbs.push(updatedOrb);
        } else if (orb.hue === 'coin') {
          // Reset ascending combo pitch when a gold coin slips past the player
          coinStreakRef.current = 0;
        }
      }

      if (hitHazardOrb) {
        if (hasShieldRef.current) {
          orbsRef.current = remainingOrbs;
          setOrbs(remainingOrbs);
          handleCatchOrbRef.current(hitHazardOrb);
        } else {
          handleCatchOrbRef.current(hitHazardOrb);
          return;
        }
      } else {
        orbsRef.current = remainingOrbs;
        setOrbs(remainingOrbs);
      }

      if (caughtSafeOrb) {
        handleCatchOrbRef.current(caughtSafeOrb);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [gameState, playMode, reducedMotion, isDesert, spawnFeedback, t.jumpedWaveFeedback, triggerBurst]);

  useEffect(() => {
    if (ripples.length === 0) return;
    const timer = setInterval(() => {
      const now = Date.now();
      setRipples((prev) => prev.filter((r) => now - r.createdAt < 1450));
    }, 450);
    return () => clearInterval(timer);
  }, [ripples.length]);

  const handleModeSwitch = (nextMode: PlayMode) => {
    setPlayMode(nextMode);
    if (nextMode === 'FREE_SANCTUARY') {
      orbsRef.current = orbsRef.current.filter(
        (o) =>
          o.hue !== 'hazard_red' &&
          o.hue !== 'hazard_violet' &&
          o.hue !== 'ground_wave'
      );
      setOrbs([...orbsRef.current]);
    }
  };

  const handleBiomeSwitch = (nextBiome: BiomeId) => {
    if (nextBiome === biome) return;
    setBiome(nextBiome);
    orbsRef.current = [];
    setOrbs([]);
    soundEngine.playIceChime(nextBiome === 'desert' ? 4 : 2, 0.09);
  };

  const handleManualDayNightToggle = () => {
    const nextPhase: DayPhase = dayPhase === 'day' ? 'night' : 'day';
    setDayPhase(nextPhase);
    dayPhaseRef.current = nextPhase;
    haptics.dayNightShift();
    soundEngine.playIceChime(nextPhase === 'night' ? 6 : 3, 0.08);
    showBanner(nextPhase === 'night' ? t.nightShiftBanner : t.dayShiftBanner);
  };

  const handleCharacterCardAction = (heroId: HeroCharacterId) => {
    const hero = envRoster.find((c) => c.id === heroId);
    if (!hero) return;

    const alreadyUnlocked = unlockedCharacters.includes(heroId);
    if (alreadyUnlocked) {
      if (isDesert) {
        setDesertSelected(heroId as DesertHeroId);
      } else {
        setIceSelected(heroId as IceHeroId);
      }
      soundEngine.playIceChime(hero.rank, 0.09);
      return;
    }

    if (totalCoins < hero.requiredCoins) return;

    setTotalCoins((c) => Math.max(0, c - hero.requiredCoins));
    let updatedCount = unlockedCharacters.length + 1;
    if (isDesert) {
      const nextList = [...desertUnlocked, heroId as DesertHeroId];
      updatedCount = nextList.length;
      setDesertUnlocked(nextList);
      setDesertSelected(heroId as DesertHeroId);
    } else {
      const nextList = [...iceUnlocked, heroId as IceHeroId];
      updatedCount = nextList.length;
      setIceUnlocked(nextList);
      setIceSelected(heroId as IceHeroId);
    }

    soundEngine.playAuroraBloom();
    haptics.powerUp();
    const heroL10n = getLocalizedHero(hero, language);
    if (updatedCount >= envRoster.length) {
      orbsRef.current = [];
      setOrbs([]);
      setGameState('VICTORY');
    } else {
      showBanner(`${t.newCharacterBanner} ${heroL10n.name} · ${heroL10n.title}`);
    }
  };

  const handleBuyUpgrade = (key: UpgradeKey) => {
    const level = upgrades[key];
    if (level >= MAX_UPGRADE_LEVEL) return;
    const cost = UPGRADE_COSTS[key][level];
    if (totalCoins < cost) return;
    setTotalCoins((c) => {
      const next = Math.max(0, c - cost);
      totalCoinsRef.current = next;
      return next;
    });
    const nextUpgrades: UpgradeLevels = { ...upgrades, [key]: level + 1 };
    setUpgrades(nextUpgrades);
    upgradesRef.current = nextUpgrades;
    soundEngine.playPowerUp();
  };

  const resetRunTransientState = () => {
    runCoinsRef.current = 0;
    runScoreRef.current = 0;
    coinStreakRef.current = 0;
    notifiedUnlockRef.current = null;
    magnetUntilRef.current = 0;
    doubleUntilRef.current = 0;
    feverUntilRef.current = 0;
    hasShieldRef.current = false;
    lastWaveSpawnRef.current = performance.now();
    missionIndexRef.current = 0;
    const firstMission = createNextMission(0, upgradesRef.current.fortuneLevel);
    missionRef.current = firstMission;
    setMission(firstMission);
    setHasShield(false);
    setMagnetSecondsLeft(0);
    setDoubleSecondsLeft(0);
    setFeverSecondsLeft(0);
    setRunCoins(0);
    setRunScore(0);
    setLostByHazard(null);
    setSkyGlowBoost(18);
    playerXRef.current = 50;
    targetXRef.current = 50;
    setPlayerX(50);
    orbsRef.current = [];
    setOrbs([]);
  };

  const startNewChallengeRun = () => {
    setPlayMode('HARMONY_GAME');
    resetRunTransientState();
    setGameState('PLAYING');
    showBanner(t.moveHintBanner);
    soundEngine.playIceChime(2, 0.1);
  };

  const resetEnvCampaign = () => {
    if (isDesert) {
      setDesertUnlocked(['samar']);
      setDesertSelected('samar');
    } else {
      setIceUnlocked(['koko']);
      setIceSelected('koko');
    }
    resetRunTransientState();
    setGameState('TITLE_MENU');
    soundEngine.playIceChime(1, 0.08);
  };

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (gameState !== 'PLAYING') return;
    steerToClientX(e.clientX);
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (gameState !== 'PLAYING') return;
    steerToClientX(e.clientX);
  };

  const handleBackgroundClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (gameState !== 'PLAYING') return;
    steerToClientX(e.clientX);
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;

    if (yPct >= 56) {
      const id = nextIdRef.current++;
      setRipples((prev) => [...prev.slice(-8), { id, x: xPct, y: yPct, createdAt: Date.now() }]);
      soundEngine.playPondRipple();
      triggerBurst(
        xPct,
        yPct,
        isDesert ? 'rgba(253, 230, 138, 0.9)' : 'rgba(186, 230, 253, 0.9)'
      );
    }
  };

  const handleToggleLantern = (idx: 0 | 1, xPct: number, yPct: number) => {
    const nextLit: [boolean, boolean] = [...lanternsLit] as [boolean, boolean];
    const turningOn = !nextLit[idx];
    nextLit[idx] = turningOn;
    setLanternsLit(nextLit);
    soundEngine.playLanternWarmth(turningOn);
    triggerBurst(xPct, yPct, turningOn ? 'rgba(253, 224, 71, 0.95)' : 'rgba(148, 163, 184, 0.7)');
    if (turningOn) {
      grantDecorBonus(`lantern_${idx}`, 1, 6);
      spawnFeedback(xPct, yPct - 6, t.feedbacks.warmth, 'warm');
    }
  };

  const handleRingChime = (idx: number, xPct: number, yPct: number) => {
    soundEngine.playIceChime(idx + 1, 0.12);
    triggerBurst(
      xPct,
      yPct + 4,
      isDesert ? 'rgba(253, 224, 71, 0.95)' : 'rgba(186, 230, 253, 0.95)'
    );
    grantDecorBonus(`chime_${idx}`, 1, 3);
    spawnFeedback(
      xPct,
      yPct + 6,
      isDesert ? t.feedbacks.oasisChime : t.feedbacks.iceChime,
      isDesert ? 'warm' : 'ice'
    );
  };

  const handleShakeTree = (idx: number, xPct: number, yPct: number) => {
    soundEngine.playSnowRustle();
    triggerBurst(
      xPct,
      yPct,
      isDesert ? 'rgba(253, 230, 138, 0.95)' : 'rgba(248, 250, 252, 0.95)'
    );
    grantDecorBonus(`tree_${idx}`, 1, 3);
    spawnFeedback(
      xPct,
      yPct - 5,
      isDesert ? t.feedbacks.palmBreeze : t.feedbacks.snowFall,
      isDesert ? 'warm' : 'ice'
    );
  };

  const handleResonateCrystal = (idx: number, xPct: number, yPct: number) => {
    soundEngine.playIceChime(idx * 2 + 3, 0.11);
    triggerBurst(
      xPct,
      yPct,
      isDesert ? 'rgba(251, 191, 36, 0.95)' : 'rgba(103, 232, 249, 0.95)'
    );
    grantDecorBonus(`crystal_${idx}`, 2, 9);
    spawnFeedback(
      xPct,
      yPct - 6,
      isDesert ? t.feedbacks.amberGlow : t.feedbacks.auroraGlow,
      isDesert ? 'warm' : 'aurora'
    );
  };

  const handleTapShelter = (xPct: number, yPct: number) => {
    soundEngine.playLanternWarmth(true);
    triggerBurst(xPct, yPct, 'rgba(253, 230, 138, 0.9)');
    grantDecorBonus('shelter', 1, 5);
    spawnFeedback(
      xPct,
      yPct - 8,
      isDesert ? t.feedbacks.warmTent : t.feedbacks.warmIgloo,
      'warm'
    );
  };

  const handleInteractCharacter = (
    charId: CharacterId,
    xPct: number,
    yPct: number
  ) => {
    const matchedHero = ALL_HERO_CHARACTERS.find((h) => h.id === charId);
    const style =
      charId === 'snowman'
        ? 'rustle'
        : charId === 'turtle'
        ? 'chime'
        : matchedHero?.soundStyle ?? 'chime';

    if (style === 'chirp') {
      soundEngine.playPenguinChirp();
    } else if (style === 'shimmer') {
      soundEngine.playFoxShimmer();
    } else if (style === 'rustle') {
      soundEngine.playSnowRustle();
    } else if (style === 'bloom') {
      soundEngine.playAuroraBloom();
    } else {
      soundEngine.playIceChime((matchedHero?.rank ?? 5) % 8, 0.09);
    }

    triggerBurst(xPct, yPct - 4, 'rgba(253, 224, 71, 0.85)');
    let phrases: string[];
    if (charId === 'snowman') {
      phrases = t.scenicSnowmanPhrases;
    } else if (charId === 'turtle') {
      phrases = t.scenicTurtlePhrases;
    } else {
      phrases = matchedHero ? getLocalizedHero(matchedHero, language).phrases : ['✨'];
    }
    const msg = phrases[Math.floor(Math.random() * phrases.length)];
    grantDecorBonus(`char_${charId}`, 1, 6);
    spawnFeedback(xPct, yPct - 9, msg, 'warm');
  };

  const handleTapUnlockedDecor = (id: string, xPct: number, yPct: number) => {
    if (id === 'campfire') {
      soundEngine.playLanternWarmth(true);
      triggerBurst(xPct, yPct, 'rgba(251, 146, 60, 0.9)');
      spawnFeedback(xPct, yPct - 6, t.feedbacks.campfire, 'warm');
    } else if (id === 'paper_boat') {
      soundEngine.playPondRipple();
      triggerBurst(
        xPct,
        yPct,
        isDesert ? 'rgba(253, 230, 138, 0.95)' : 'rgba(186, 230, 253, 0.95)'
      );
      spawnFeedback(xPct, yPct - 6, t.feedbacks.paperBoat, isDesert ? 'warm' : 'ice');
    } else {
      soundEngine.playAuroraBloom();
      triggerBurst(
        xPct,
        yPct,
        isDesert ? 'rgba(251, 191, 36, 0.95)' : 'rgba(110, 231, 183, 0.95)'
      );
      spawnFeedback(
        xPct,
        yPct - 6,
        isDesert ? t.feedbacks.starArch : t.feedbacks.crystalArch,
        isDesert ? 'warm' : 'aurora'
      );
    }
    grantDecorBonus(`unlocked_${id}`, 1, 5);
  };

  const handleToggleDecorUnlock = (item: { id: string; label: string; cost: number }) => {
    const isUnlocked = unlockedDecor.includes(item.id);
    if (isUnlocked) {
      setActiveDecor((prev) =>
        prev.includes(item.id) ? prev.filter((d) => d !== item.id) : [...prev, item.id]
      );
      soundEngine.playIceChime(4, 0.08);
      return;
    }
    if (totalCoins >= item.cost) {
      setTotalCoins((c) => Math.max(0, c - item.cost));
      setUnlockedDecor((prev) => [...prev, item.id]);
      setActiveDecor((prev) => [...prev, item.id]);
      soundEngine.playAuroraBloom();
    }
  };

  const toggleSound = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    soundEngine.setMuted(nextMuted);
  };

  const toggleWind = () => {
    const next = !ambientWind;
    setAmbientWind(next);
    soundEngine.toggleAmbientWind(next);
  };

  const cycleSnowDensity = () => {
    setSnowDensity((curr) =>
      curr === 'gentle' ? 'medium' : curr === 'medium' ? 'blizzard' : 'gentle'
    );
  };

  const decorList: DecorUnlockItem[] = DECOR_CATALOG.map((item) => ({
    id: item.id,
    label: t.decorLabels[item.id][isDesert ? 'desert' : 'ice'],
    cost: item.cost,
    unlocked: unlockedDecor.includes(item.id),
    active: activeDecor.includes(item.id),
  }));

  const skyGlowOpacity =
    gameState === 'VICTORY'
      ? 0.92
      : 0.18 + (skyGlowBoost / 100) * 0.65;

  const densityLabel = t.densityLabels[isDesert ? 'desert' : 'ice'][snowDensity];

  const dockProgressPercent = nextLockedHero
    ? Math.min(100, Math.round((totalCoins / nextLockedHero.requiredCoins) * 100))
    : 100;

  const brandName = t.biomes[biome];
  const dayBackdropSrc = isDesert ? DESERT_DAY_BACKDROP_URL : ICE_DAY_BACKDROP_URL;
  const nightBackdropSrc = isDesert ? DESERT_NIGHT_BACKDROP_URL : ICE_NIGHT_BACKDROP_URL;

  return (
    <div
      ref={stageRef}
      onPointerDown={handleStagePointerDown}
      onPointerMove={handleStagePointerMove}
      onClick={handleBackgroundClick}
      className={`relative h-screen w-screen overflow-hidden select-none touch-none transition-colors duration-[2200ms] ease-in-out ${
        isDesertNight
          ? 'bg-[#090B1C]'
          : isDesertDay
          ? 'bg-[#1F1510]'
          : isIceNight
          ? 'bg-[#050C1A]'
          : 'bg-[#0B1726]'
      }`}
    >
      {/* Layer 0: Dual-Layer Smooth Day/Night Crossfading Backdrops */}
      {!backdropFailed ? (
        <>
          <img
            src={dayBackdropSrc}
            alt={isDesert ? 'خلفية واحة الصحراء النهارية' : 'خلفية الجليد النهاري'}
            referrerPolicy="no-referrer"
            onError={() => setBackdropFailed(true)}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
          />
          <img
            src={nightBackdropSrc}
            alt={isDesert ? 'خلفية واحة الصحراء الليلية' : 'خلفية الجليد الليلي'}
            referrerPolicy="no-referrer"
            onError={() => setBackdropFailed(true)}
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-[2200ms] ease-in-out ${
              isNight ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </>
      ) : (
        <div
          className={`pointer-events-none absolute inset-0 bg-gradient-to-b transition-colors duration-[2200ms] ${
            isDesertNight
              ? 'from-[#070B1E] via-[#1E1B4B] to-[#312E81]'
              : isDesertDay
              ? 'from-[#1F2442] via-[#854D27] to-[#E9B97C]/50'
              : isIceNight
              ? 'from-[#030917] via-[#0F2744] to-[#1E3A5F]'
              : 'from-[#0F233A] via-[#1B425E] to-[#93C5FD]/40'
          }`}
          aria-hidden="true"
        />
      )}

      {/* Subtle atmospheric contrast vignette */}
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-b transition-opacity duration-[2200ms] ease-in-out ${
          isDesert
            ? 'from-[#17111E]/50 via-transparent to-[#1B120C]/45'
            : 'from-[#081321]/55 via-transparent to-[#081321]/45'
        }`}
        aria-hidden="true"
      />

      {/* Twinkling Starfield & warm night tint fading smoothly in/out */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 z-10 h-[44%] overflow-hidden transition-opacity duration-[2200ms] ease-in-out ${
          isNight ? 'opacity-100' : 'opacity-0'
        }`}
        aria-hidden="true"
      >
        {NIGHT_STARS.map((star, idx) => (
          <span
            key={idx}
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: star.size,
              height: star.size,
              animationDelay: `${star.delay}s`,
            }}
            className="animate-pulse absolute rounded-full bg-amber-50 shadow-[0_0_8px_rgba(254,243,199,0.95)]"
          />
        ))}
      </div>

      {/* Layer 1: Dynamic Sky Glow */}
      <div
        style={{ opacity: skyGlowOpacity }}
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[52%] overflow-hidden transition-opacity duration-[1800ms]"
        aria-hidden="true"
      >
        {isDesertNight ? (
          <>
            <div className="animate-aurora absolute -top-10 right-[8%] h-56 w-[64%] rounded-full bg-gradient-to-r from-indigo-400/32 via-violet-400/28 to-amber-200/18 blur-3xl" />
            <div
              style={{ animationDelay: '-5s' }}
              className="animate-aurora absolute top-6 left-[12%] h-44 w-[52%] rounded-full bg-gradient-to-l from-sky-300/25 via-indigo-300/28 to-purple-300/22 blur-3xl"
            />
          </>
        ) : isDesertDay ? (
          <>
            <div className="animate-aurora absolute -top-10 right-[10%] h-52 w-[62%] rounded-full bg-gradient-to-r from-amber-300/25 via-orange-300/25 to-rose-300/20 blur-3xl" />
            <div
              style={{ animationDelay: '-5s' }}
              className="animate-aurora absolute top-8 left-[14%] h-40 w-[50%] rounded-full bg-gradient-to-l from-yellow-200/20 via-amber-300/25 to-indigo-300/15 blur-3xl"
            />
          </>
        ) : isIceNight ? (
          <>
            <div className="animate-aurora absolute -top-12 right-[6%] h-60 w-[68%] rounded-full bg-gradient-to-r from-emerald-400/38 via-cyan-300/35 to-violet-400/30 blur-3xl" />
            <div
              style={{ animationDelay: '-5s' }}
              className="animate-aurora absolute top-6 left-[10%] h-48 w-[56%] rounded-full bg-gradient-to-l from-teal-300/30 via-sky-400/30 to-indigo-400/28 blur-3xl"
            />
          </>
        ) : (
          <>
            <div className="animate-aurora absolute -top-12 right-[8%] h-56 w-[65%] rounded-full bg-gradient-to-r from-emerald-300/30 via-cyan-300/35 to-indigo-300/25 blur-3xl" />
            <div
              style={{ animationDelay: '-5s' }}
              className="animate-aurora absolute top-6 left-[12%] h-44 w-[52%] rounded-full bg-gradient-to-l from-teal-300/25 via-sky-300/30 to-violet-300/20 blur-3xl"
            />
          </>
        )}
      </div>

      {/* Layer 2: Snow / Sand Particles & Ripples */}
      <SnowCanvas
        environment={environment}
        density={snowDensity}
        ripples={ripples}
        burstRequest={burstRequest}
        reducedMotion={reducedMotion}
      />

      {/* Layer 3: Interactive Decor */}
      <InteractiveDecor
        environment={environment}
        lanternsLit={lanternsLit}
        onToggleLantern={handleToggleLantern}
        onRingIcicle={handleRingChime}
        onShakePine={handleShakeTree}
        onResonateCrystal={handleResonateCrystal}
        onTapIgloo={handleTapShelter}
        activeUnlockedDecor={activeDecor}
        onTapUnlockedDecor={handleTapUnlockedDecor}
      />

      {/* Layer 4: Interactive Player-Controlled Character */}
      <InteractiveCharacters
        environment={environment}
        selectedCharacter={selectedCharacter}
        playerX={playerX}
        facing={facing}
        isMoving={isMoving}
        jumpHeightPx={jumpHeightPx}
        justCaught={justCaught}
        hasShield={hasShield}
        magnetActive={magnetSecondsLeft > 0}
        doubleActive={doubleSecondsLeft > 0}
        onHeroTap={(charId, xPct, yPct) => {
          triggerJump();
          handleInteractCharacter(charId, xPct, yPct);
        }}
        onInteractCharacter={handleInteractCharacter}
      />

      {/* Layer 5: Falling Collectible Bubbles, Power-Ups, Ground Waves & Forbidden Balls */}
      {gameState === 'PLAYING' && (
        <FrostOrbsLayer
          orbs={orbs}
          dangerLabel={t.dontTouchAlert}
          jumpLabel={t.jumpAlert}
          isDesert={isDesert}
          hudBottomPx={hudBottomPx}
        />
      )}

      {/* Layer 6: Level-Up / New Character Unlock Banner */}
      {announcementBanner && gameState === 'PLAYING' && (
        <div
          style={{ top: `${Math.max(96, hudBottomPx + 14)}px` }}
          className="pointer-events-none fixed left-1/2 -translate-x-1/2 z-50 w-max max-w-[calc(100vw-1.5rem)] rounded-xl bg-[#0B192B]/90 backdrop-blur-md border border-amber-300/40 px-4 py-2 text-center shadow-xl"
        >
          <p className="font-display text-xs sm:text-base font-bold text-amber-200 leading-snug [text-wrap:balance]">
            {announcementBanner}
          </p>
        </div>
      )}

      {/* Layer 7: Floating Soft Interaction Feedback */}
      <div className="pointer-events-none absolute inset-0 z-40 overflow-hidden">
        {feedbacks.map((fb) => (
          <div
            key={fb.id}
            style={{ left: `${fb.xPercent}%`, top: `${fb.yPercent}%`, transform: 'translate(-50%, -50%)' }}
            className={`animate-pop-up absolute whitespace-nowrap text-sm font-bold drop-shadow-[0_2px_6px_rgba(8,19,33,0.9)] ${
              fb.tone === 'coin'
                ? 'text-yellow-300'
                : fb.tone === 'warm'
                ? 'text-amber-200'
                : fb.tone === 'aurora'
                ? 'text-emerald-200'
                : fb.tone === 'danger'
                ? 'text-red-300'
                : 'text-sky-100'
            }`}
          >
            {fb.text}
          </div>
        ))}
      </div>

      {/* Top Navigation & Unobtrusive HUD */}
      <div ref={topChromeRef} className="pointer-events-none relative z-50">
        {gameState !== 'WELCOME' && (
          <header
            onClick={(e) => e.stopPropagation()}
            onPointerDown={(e) => e.stopPropagation()}
            onPointerMove={(e) => e.stopPropagation()}
            className="pointer-events-auto relative z-50 flex items-center justify-between gap-2 sm:gap-5 px-2.5 sm:px-8 py-1.5 sm:py-2.5 bg-[#091524]/55 backdrop-blur-md border-b border-white/10"
          >
            <h1 className="font-display text-sm sm:text-xl font-bold tracking-tight text-sky-50 truncate min-w-0">
              {brandName}
            </h1>

            <div className="flex items-center justify-center gap-3 sm:gap-6 shrink-0">
              <div className="flex items-center gap-0.5 sm:gap-1 rounded-lg bg-slate-900/60 p-0.5 sm:p-1 border border-white/10 shrink-0">
                <button
                  type="button"
                  onClick={() => handleModeSwitch('HARMONY_GAME')}
                  className={`cursor-pointer px-2 sm:px-3 py-1 sm:py-1.5 text-[11px] sm:text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    playMode === 'HARMONY_GAME'
                      ? 'bg-sky-200/90 text-slate-900 shadow-sm'
                      : 'text-sky-100/80 hover:text-white'
                  }`}
                >
                  {t.challengeMode}
                </button>
                <button
                  type="button"
                  onClick={() => handleModeSwitch('FREE_SANCTUARY')}
                  className={`cursor-pointer px-2 sm:px-3 py-1 sm:py-1.5 text-[11px] sm:text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    playMode === 'FREE_SANCTUARY'
                      ? 'bg-sky-200/90 text-slate-900 shadow-sm'
                      : 'text-sky-100/80 hover:text-white'
                  }`}
                >
                  {t.freeMode}
                </button>
              </div>

              <div className="hidden lg:flex items-center gap-2.5 text-xs text-sky-100/90 whitespace-nowrap tabular-nums">
                <span className="font-semibold text-amber-200">{activeHeroL10n.name}</span>
                <span aria-hidden="true" className="text-sky-300/50">·</span>
                <span className="inline-flex items-center gap-1 font-semibold text-yellow-300">
                  <CoinIcon size={15} />
                  {totalCoins}
                </span>
                <span aria-hidden="true" className="text-sky-300/50">·</span>
                <span className="text-amber-200">+{runCoins}</span>
                <span aria-hidden="true" className="text-sky-300/50">·</span>
                <span>{t.pointsLabel}: {runScore}</span>
                <span aria-hidden="true" className="text-sky-300/50">·</span>
                <span>{t.charactersLabel}: {unlockedCharacters.length}/{envRoster.length}</span>
              </div>
            </div>

            <div className="flex items-center gap-1 sm:gap-2 shrink-0">
              <PWAInstallButton language={language} compact />
              <button
                type="button"
                onClick={() => setGameState('WELCOME')}
                aria-label={t.changeLanguageLabel}
                className="cursor-pointer flex items-center gap-1.5 p-1.5 sm:px-3 sm:py-2 text-xs font-medium rounded-lg bg-white/10 hover:bg-white/20 text-sky-50 border border-white/15 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
              >
                <Globe className="h-4 w-4" />
                <span className="hidden sm:inline uppercase">{language}</span>
              </button>
              <button
                type="button"
                onClick={toggleSound}
                aria-label={muted ? t.soundLabel : t.mutedLabel}
                className="cursor-pointer flex items-center gap-1.5 p-1.5 sm:px-3.5 sm:py-2 text-xs font-medium rounded-lg bg-white/10 hover:bg-white/20 text-sky-50 border border-white/15 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
              >
                {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                <span className="hidden sm:inline">{muted ? t.mutedLabel : t.soundLabel}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowSettings(true)}
                aria-label={t.settingsTitle}
                className="cursor-pointer flex items-center justify-center p-1.5 sm:p-2 text-xs font-medium rounded-lg bg-white/10 hover:bg-white/20 text-sky-50 border border-white/15 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
              >
                <Settings className="h-4 w-4" />
              </button>
            </div>
          </header>
        )}

        {gameState === 'PLAYING' && playMode === 'HARMONY_GAME' && (
          <RunStatusBar
            mission={mission}
            magnetSecondsLeft={magnetSecondsLeft}
            doubleSecondsLeft={doubleSecondsLeft}
            hasShield={hasShield}
            feverSecondsLeft={feverSecondsLeft}
            t={t}
          />
        )}
      </div>

      {/* Bottom Interactive Sanctuary Dock */}
      {gameState === 'PLAYING' && (
        <footer
          onClick={(e) => e.stopPropagation()}
          onPointerDown={(e) => e.stopPropagation()}
          onPointerMove={(e) => e.stopPropagation()}
          className="fixed bottom-2 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1.25rem)] max-w-5xl rounded-2xl bg-[#091524]/70 backdrop-blur-md border border-white/12 px-3 sm:px-4 py-2 shadow-xl"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
            <div className="flex items-center gap-3 min-w-[220px] flex-1">
              <div className="flex flex-col gap-1 w-full max-w-sm">
                <div className="flex items-center justify-between text-xs text-sky-100/95">
                  <span className="font-medium truncate">
                    {nextLockedHero
                      ? `${t.nextCharacterPrefix}: ${getLocalizedHero(nextLockedHero, language).name}`
                      : `${t.allUnlockedInEnv} · ${brandName}`}
                  </span>
                  <span className="inline-flex items-center gap-1.5 tabular-nums text-yellow-200 shrink-0 ms-2">
                    <CoinIcon size={13} />
                    <span>
                      {nextLockedHero
                        ? `${totalCoins}/${nextLockedHero.requiredCoins}`
                        : totalCoins}
                    </span>
                    <span className="text-sky-200/70">· +{runCoins}</span>
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800/80">
                  <div
                    style={{ width: `${dockProgressPercent}%` }}
                    className={`h-full rounded-full transition-all duration-300 bg-gradient-to-l ${
                      canUnlockNextHero
                        ? 'from-yellow-300 via-amber-300 to-yellow-100'
                        : isDesert
                        ? 'from-amber-300 via-orange-300 to-yellow-100'
                        : 'from-emerald-300 via-cyan-300 to-sky-200'
                    }`}
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto touch-pan-x pb-0.5">
              <button
                type="button"
                onClick={() => setGameState('TITLE_MENU')}
                className={`cursor-pointer flex items-center gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                  canUnlockNextHero
                    ? 'bg-amber-300/25 hover:bg-amber-300/35 text-amber-100 border-amber-300/55 shadow-[0_0_14px_rgba(251,191,36,0.28)]'
                    : 'bg-indigo-300/18 hover:bg-indigo-300/28 text-indigo-100 border-indigo-200/30'
                }`}
              >
                <Users className="h-3.5 w-3.5" />
                <span className="tabular-nums">
                  {t.charactersLabel} ({unlockedCharacters.length}/{envRoster.length})
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleBiomeSwitch(isDesert ? 'ice' : 'desert')}
                className="cursor-pointer flex items-center gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-medium bg-amber-200/18 hover:bg-amber-200/28 text-amber-100 border border-amber-200/30 transition-colors whitespace-nowrap shrink-0"
              >
                {isDesert ? (
                  <Snowflake className="h-3.5 w-3.5 text-sky-200" />
                ) : (
                  <Sun className="h-3.5 w-3.5 text-amber-200" />
                )}
                <span>{isDesert ? t.biomes.ice : t.biomes.desert}</span>
              </button>

              {playMode === 'FREE_SANCTUARY' && (
                <button
                  type="button"
                  onClick={handleManualDayNightToggle}
                  className="cursor-pointer flex items-center gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-medium bg-indigo-300/20 hover:bg-indigo-300/30 text-indigo-100 border border-indigo-200/35 transition-colors whitespace-nowrap shrink-0"
                >
                  {isNight ? (
                    <Sun className="h-3.5 w-3.5 text-amber-200" />
                  ) : (
                    <Moon className="h-3.5 w-3.5 text-indigo-200" />
                  )}
                  <span>{isNight ? t.dayLabel : t.nightLabel}</span>
                </button>
              )}

              <button
                type="button"
                onClick={cycleSnowDensity}
                className="cursor-pointer flex items-center gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-medium bg-white/8 hover:bg-white/15 text-sky-100 border border-white/10 transition-colors whitespace-nowrap shrink-0"
              >
                <CloudSnow className="h-3.5 w-3.5 text-sky-200" />
                <span>{densityLabel}</span>
              </button>

              <button
                type="button"
                onClick={toggleWind}
                className={`cursor-pointer flex items-center gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                  ambientWind
                    ? 'bg-sky-300/25 border-sky-300/45 text-white'
                    : 'bg-white/8 hover:bg-white/15 border-white/10 text-sky-100'
                }`}
              >
                <Wind className="h-3.5 w-3.5" />
                <span>{t.breezeLabel}</span>
              </button>

              <span aria-hidden="true" className="hidden sm:inline text-white/20">|</span>

              {decorList.map((item) => {
                const canAfford = totalCoins >= item.cost;
                const Icon =
                  item.id === 'campfire'
                    ? Flame
                    : item.id === 'paper_boat'
                    ? Sailboat
                    : Compass;
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={!item.unlocked && !canAfford}
                    onClick={() => handleToggleDecorUnlock(item)}
                    className={`flex items-center gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                      item.unlocked
                        ? item.active
                          ? 'cursor-pointer bg-amber-200/25 border-amber-200/45 text-amber-100'
                          : 'cursor-pointer bg-white/8 hover:bg-white/15 border-white/10 text-sky-100'
                        : canAfford
                        ? 'cursor-pointer bg-emerald-300/20 hover:bg-emerald-300/30 border-emerald-300/40 text-emerald-100'
                        : 'cursor-not-allowed bg-white/5 border-white/5 text-slate-400 opacity-70'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{item.label}</span>
                    {!item.unlocked && (
                      <span className="inline-flex items-center gap-0.5 tabular-nums text-[11px] opacity-90">
                        <CoinIcon size={12} />
                        {item.cost}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </footer>
      )}

      {/* Welcome Screen: Prominent Animated Logo, Game Title & Language Selector */}
      {gameState === 'WELCOME' && (
        <div
          onClick={(e) => e.stopPropagation()}
          onPointerDown={(e) => e.stopPropagation()}
          onPointerMove={(e) => e.stopPropagation()}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050E1A]/55 backdrop-blur-[5px] p-4"
        >
          <div className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto touch-pan-y rounded-3xl bg-[#0B192B]/88 backdrop-blur-xl border border-sky-200/25 p-6 sm:p-8 text-center shadow-[0_24px_64px_rgba(3,10,22,0.72)]">
            {/* Settings & Sound corner controls */}
            <button
              type="button"
              onClick={() => setShowSettings(true)}
              aria-label={t.settingsTitle}
              className="cursor-pointer absolute top-4 start-4 flex items-center justify-center px-2.5 py-1.5 text-xs font-medium rounded-lg bg-white/10 hover:bg-white/20 text-sky-100 border border-white/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            >
              <Settings className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={toggleSound}
              aria-label={muted ? t.soundLabel : t.mutedLabel}
              className="cursor-pointer absolute top-4 end-4 flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg bg-white/10 hover:bg-white/20 text-sky-100 border border-white/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>

            {/* Prominent Animated Emblem */}
            <GameLogo size={142} className="mx-auto mb-3" />

            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mb-2 [text-wrap:balance] drop-shadow-[0_2px_10px_rgba(14,165,233,0.3)]">
              {t.gameTitle}
            </h1>

            <p className="text-xs sm:text-sm text-sky-100/85 leading-relaxed max-w-md mx-auto mb-6">
              {t.welcomeSubtitle}
            </p>

            {/* Language Picker */}
            <div className="mb-6">
              <div className="flex items-center justify-center gap-1.5 text-xs font-medium text-sky-200/85 mb-2.5">
                <Globe className="h-3.5 w-3.5" />
                <span>{t.chooseLanguage}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 rounded-xl bg-slate-900/65 p-1.5 border border-white/12">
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
                        setLanguage(opt.code);
                        soundEngine.playIceChime(opt.code === 'ar' ? 2 : opt.code === 'en' ? 4 : 6, 0.09);
                      }}
                      className={`cursor-pointer py-2 px-2 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                        active
                          ? 'bg-gradient-to-r from-sky-200 to-amber-100 text-slate-950 shadow-md'
                          : 'text-sky-100/80 hover:text-white hover:bg-white/8'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Enter Game CTA */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playAuroraBloom();
                  setGameState('TITLE_MENU');
                }}
                className="cursor-pointer w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-9 py-3 rounded-2xl bg-gradient-to-r from-sky-200 via-emerald-100 to-amber-100 hover:from-white hover:to-white text-slate-950 font-bold text-sm sm:text-base shadow-[0_8px_24px_rgba(125,211,252,0.3)] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
              >
                <span>{t.enterGame}</span>
                {isRtl ? <ArrowLeft className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
              </button>
              <PWAInstallButton language={language} />
            </div>

            {/* Subtle localized developer copyright attribution */}
            <p className="mt-5 text-[11px] sm:text-xs font-normal tracking-wide text-sky-100/55 select-none">
              {t.copyrightLine}
            </p>
          </div>
        </div>
      )}

      {/* Character & Upgrades Shop Modal */}
      {gameState === 'TITLE_MENU' && (
        <CharacterShopModal
          language={language}
          t={t}
          biome={biome}
          environment={environment}
          totalCoins={totalCoins}
          bestRunCoins={bestRunCoins}
          bestScore={bestScore}
          envRoster={envRoster}
          unlockedCharacters={unlockedCharacters}
          selectedCharacter={selectedCharacter}
          activeHeroName={activeHeroL10n.name}
          iceUnlockedCount={iceUnlocked.length}
          desertUnlockedCount={desertUnlocked.length}
          upgrades={upgrades}
          onOpenWelcome={() => setGameState('WELCOME')}
          onOpenSettings={() => setShowSettings(true)}
          onSwitchBiome={handleBiomeSwitch}
          onCharacterAction={handleCharacterCardAction}
          onBuyUpgrade={handleBuyUpgrade}
          onStartChallenge={startNewChallengeRun}
          onStartFreeMode={() => {
            setPlayMode('FREE_SANCTUARY');
            setGameState('PLAYING');
            soundEngine.playIceChime(3, 0.09);
          }}
        />
      )}

      {/* Game Over Modal */}
      {gameState === 'GAME_OVER' && (
        <div
          onClick={(e) => e.stopPropagation()}
          onPointerDown={(e) => e.stopPropagation()}
          onPointerMove={(e) => e.stopPropagation()}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#06101C]/55 backdrop-blur-[4px] p-4"
        >
          <div className="w-full max-w-md rounded-2xl bg-[#0B192B]/92 backdrop-blur-xl border border-red-300/25 p-7 text-center shadow-2xl">
            <div
              className={`mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full ${
                lostByHazard === 'red'
                  ? 'bg-red-500/20 text-red-300'
                  : lostByHazard === 'wave'
                  ? 'bg-cyan-500/20 text-cyan-300'
                  : 'bg-purple-500/20 text-purple-300'
              }`}
            >
              <ShieldAlert className="h-6 w-6" />
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2 [text-wrap:balance]">
              {t.gameOverTitle}
            </h2>
            <p className="text-sm text-sky-100/85 leading-relaxed mb-4">
              {lostByHazard === 'red'
                ? t.hitRedMsg
                : lostByHazard === 'wave'
                ? isTouchDevice
                  ? t.hitWaveMsgMobile
                  : t.hitWaveMsgDesktop
                : t.hitVioletMsg}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm text-sky-100/90 mb-6 tabular-nums">
              <span className="inline-flex items-center gap-1 text-yellow-300 font-semibold">
                <CoinIcon size={15} />
                {t.runCoinsLabel}: +{runCoins}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-amber-200">
                {t.walletLabel}: {totalCoins}
              </span>
              <span aria-hidden="true">·</span>
              <span className="flex items-center gap-1">
                <Trophy className="h-4 w-4 text-amber-300" />
                {t.pointsLabel}: {runScore}
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={startNewChallengeRun}
                className="cursor-pointer flex items-center gap-2 px-6 py-2.5 rounded-xl bg-sky-200 hover:bg-white text-slate-950 font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-4 w-4" />
                <span>{t.playAgain}</span>
              </button>
              <button
                type="button"
                onClick={() => setGameState('TITLE_MENU')}
                className="cursor-pointer px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-sky-50 font-medium text-sm border border-white/15 transition-colors whitespace-nowrap shrink-0"
              >
                {t.characterMenu}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Grand Victory Modal */}
      {gameState === 'VICTORY' && (
        <div
          onClick={(e) => e.stopPropagation()}
          onPointerDown={(e) => e.stopPropagation()}
          onPointerMove={(e) => e.stopPropagation()}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#06101C]/50 backdrop-blur-[4px] p-4"
        >
          <div className="w-full max-w-lg rounded-2xl bg-[#0B192B]/92 backdrop-blur-xl border border-amber-300/35 p-6 sm:p-8 text-center shadow-2xl">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-amber-300/20 text-amber-200">
              <Crown className="h-6 w-6" />
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2 [text-wrap:balance]">
              {t.victoryTitle} ({brandName})
            </h2>
            <p className="text-sm text-sky-100/85 leading-relaxed mb-5">
              {t.victoryBody}
            </p>

            <div className="max-h-48 overflow-y-auto touch-pan-y grid grid-cols-4 gap-2 mb-5 px-1">
              {envRoster.map((hero) => (
                <div key={hero.id} className="flex flex-col items-center">
                  <CharacterPortrait id={hero.id} size={42} />
                  <span className="w-full truncate text-[10px] text-amber-200/90 mt-0.5">
                    {getLocalizedHero(hero, language).name}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-center gap-3 text-xs text-sky-100/85 mb-6 tabular-nums">
              <span className="inline-flex items-center gap-1 text-yellow-300">
                <CoinIcon size={14} />
                {t.walletLabel}: {totalCoins}
              </span>
              <span aria-hidden="true">·</span>
              <span>{t.charactersLabel}: {unlockedCharacters.length}/{envRoster.length}</span>
              <span aria-hidden="true">·</span>
              <span>{t.bestScoreLabel}: {bestScore}</span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  handleModeSwitch('FREE_SANCTUARY');
                  setGameState('PLAYING');
                }}
                className="cursor-pointer flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-200 hover:bg-amber-100 text-slate-950 font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
              >
                <Sparkles className="h-4 w-4" />
                <span>{t.playFreely}</span>
              </button>
              <button
                type="button"
                onClick={resetEnvCampaign}
                className="cursor-pointer flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-sky-50 font-medium text-sm border border-white/15 transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-4 w-4" />
                <span>{t.newJourney} ({brandName})</span>
              </button>
            </div>
          </div>
        </div>
      )}
      <SettingsModal
        open={showSettings}
        language={language}
        t={t}
        muted={muted}
        onClose={() => setShowSettings(false)}
        onChangeLanguage={setLanguage}
        onToggleSound={toggleSound}
      />
      <OfflineIndicator language={language} />
    </div>
  );
}
