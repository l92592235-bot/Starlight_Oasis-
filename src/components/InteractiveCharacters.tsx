import React, { useEffect, useRef, useState } from 'react';
import { EnvironmentTheme } from '../types/game';
import { getCharactersForEnv, HeroCharacterId } from '../data/characters';
import { CharacterPortrait } from './CharacterPortrait';

export type CharacterId = HeroCharacterId | 'snowman' | 'turtle';

interface InteractiveCharactersProps {
  environment: EnvironmentTheme;
  selectedCharacter: HeroCharacterId;
  playerX: number;
  facing: 'left' | 'right';
  isMoving: boolean;
  jumpHeightPx: number;
  justCaught: boolean;
  hasShield?: boolean;
  magnetActive?: boolean;
  doubleActive?: boolean;
  onHeroTap: (characterId: CharacterId, xPercent: number, yPercent: number) => void;
  onInteractCharacter: (
    characterId: CharacterId,
    xPercent: number,
    yPercent: number
  ) => void;
}

export const InteractiveCharacters: React.FC<InteractiveCharactersProps> = ({
  environment,
  selectedCharacter,
  playerX,
  facing,
  isMoving,
  jumpHeightPx,
  justCaught,
  hasShield = false,
  magnetActive = false,
  doubleActive = false,
  onHeroTap,
  onInteractCharacter,
}) => {
  const isDesert = environment === 'desert_day' || environment === 'desert_night';
  const isIceNight = environment === 'ice_night';
  const envRoster = getCharactersForEnv(environment);
  const activeHero =
    envRoster.find((c) => c.id === selectedCharacter) ?? envRoster[0];

  const [leftBankActive, setLeftBankActive] = useState(false);
  const [poolEdgeActive, setPoolEdgeActive] = useState(false);

  // Track jump phase for juicy squash & stretch (vertical stretch rising, soft landing squash)
  const prevJumpRef = useRef(0);
  const wasAirborneRef = useRef(false);
  const landingTimerRef = useRef<number | null>(null);
  const [isLandingSquash, setIsLandingSquash] = useState(false);

  const isAirborne = jumpHeightPx > 2;
  const isRising = isAirborne && jumpHeightPx >= prevJumpRef.current;

  useEffect(() => {
    if (jumpHeightPx > 6) {
      wasAirborneRef.current = true;
    } else if (wasAirborneRef.current && jumpHeightPx <= 1) {
      wasAirborneRef.current = false;
      setIsLandingSquash(true);
      if (landingTimerRef.current) {
        window.clearTimeout(landingTimerRef.current);
      }
      landingTimerRef.current = window.setTimeout(() => {
        setIsLandingSquash(false);
      }, 270);
    }
    prevJumpRef.current = jumpHeightPx;
  }, [jumpHeightPx]);

  useEffect(() => {
    return () => {
      if (landingTimerRef.current) {
        window.clearTimeout(landingTimerRef.current);
      }
    };
  }, []);

  const handleHeroClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onHeroTap(activeHero.id, playerX, isDesert ? 54 : 72);
  };

  const handleSnowmanClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLeftBankActive(true);
    onInteractCharacter('snowman', 12, 67);
    setTimeout(() => setLeftBankActive(false), 850);
  };

  const handleTurtleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPoolEdgeActive(true);
    onInteractCharacter('turtle', 48, 80);
    setTimeout(() => setPoolEdgeActive(false), 950);
  };

  const safeLeft = `${Math.min(90, Math.max(10, playerX))}%`;
  const groundBottom = isDesert ? '39%' : '21%';

  // Dynamic shadow shrinks and softens as the hero rises off the ground
  const jumpNorm = Math.min(1, Math.max(0, jumpHeightPx / 76));
  const shadowScaleX = Number((1 - jumpNorm * 0.56).toFixed(3));
  const shadowScaleY = Number((1 - jumpNorm * 0.32).toFixed(3));
  const shadowOpacity = Number((0.46 - jumpNorm * 0.31).toFixed(3));

  // Squash & stretch during jump/fall; subtle idle/moving breathing when grounded
  const jumpStretchStyle: React.CSSProperties = isAirborne
    ? {
        transform: isRising
          ? 'scaleX(0.9) scaleY(1.13)'
          : 'scaleX(0.95) scaleY(1.06)',
        transformOrigin: 'bottom center',
      }
    : {};

  const renderActiveHero = () => (
    <>
      {/* Grounded Dynamic Shadow anchored on the terrain beneath the hero */}
      <div
        aria-hidden="true"
        style={{
          left: safeLeft,
          bottom: groundBottom,
          opacity: shadowOpacity,
          transform: `translate(-50%, 4px) scaleX(${shadowScaleX}) scaleY(${shadowScaleY})`,
        }}
        className="pointer-events-none absolute h-3.5 w-16 sm:w-20 rounded-full bg-slate-950/90 blur-[4px] will-change-transform origin-center"
      />

      <button
        type="button"
        onClick={handleHeroClick}
        aria-label={`${activeHero.name} — ${activeHero.title}`}
        style={{
          left: safeLeft,
          bottom: groundBottom,
          transform: `translate(-50%, ${-jumpHeightPx}px) scaleX(${facing === 'left' ? -1 : 1})`,
        }}
        className="pointer-events-auto touch-none absolute cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 rounded-full scale-95 sm:scale-110 origin-bottom will-change-transform"
      >
        <div className="relative flex flex-col items-center">
          {/* Soft aura under controlled hero */}
          <div
            style={{ backgroundColor: doubleActive ? '#FACC15' : activeHero.accentColor }}
            className={`pointer-events-none absolute inset-1 rounded-full blur-xl transition-opacity duration-200 ${
              justCaught || doubleActive
                ? 'opacity-65 scale-125'
                : activeHero.rank >= 2
                ? 'opacity-30'
                : 'opacity-18'
            }`}
          />

          {/* Active magnet pulse ring */}
          {magnetActive && (
            <div
              className="pointer-events-none absolute -inset-3 rounded-full border-2 border-dashed border-rose-300/75 animate-spin"
              style={{ animationDuration: '5s' }}
              aria-hidden="true"
            />
          )}

          {/* Active protective shield dome */}
          {hasShield && (
            <div
              className="pointer-events-none absolute -inset-1.5 rounded-full border-2 border-cyan-300/85 bg-cyan-300/12 shadow-[0_0_20px_rgba(34,211,238,0.45)]"
              aria-hidden="true"
            />
          )}

          {/* Outer squash & stretch wrapper */}
          <div
            style={jumpStretchStyle}
            className={`origin-bottom transition-transform duration-100 will-change-transform ${
              !isAirborne && isLandingSquash
                ? 'animate-landing-squash'
                : justCaught && !isAirborne
                ? '-translate-y-1.5 scale-x-106 scale-y-112'
                : ''
            }`}
          >
            {/* Inner gentle idle/moving breathing cycle */}
            <div
              className={
                isAirborne
                  ? ''
                  : isMoving
                  ? 'animate-breath-moving'
                  : 'animate-breath'
              }
            >
              <CharacterPortrait id={activeHero.id} size={92} />
            </div>
          </div>
        </div>
      </button>
    </>
  );

  if (isDesert) {
    return (
      <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
        {renderActiveHero()}

        {/* Zumurrud the Oasis Turtle (Scenic shore friend) */}
        <button
          type="button"
          onClick={handleTurtleClick}
          aria-label="سلحفاة الواحة زمرد — اضغط للتفاعل"
          className={`pointer-events-auto absolute left-[45%] sm:left-[48%] bottom-[19%] sm:bottom-[17%] cursor-pointer transition-transform duration-300 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 rounded-2xl scale-80 sm:scale-100 ${
            poolEdgeActive ? '-translate-y-2 scale-108' : 'animate-float-slow'
          }`}
        >
          <svg width="76" height="52" viewBox="0 0 76 52" className="drop-shadow-[0_8px_12px_rgba(30,18,8,0.35)]">
            <ellipse cx="40" cy="46" rx="23" ry="4" fill="#1E140A" fillOpacity="0.22" />
            <ellipse cx="28" cy="41" rx="6" ry="4" fill="#65A30D" />
            <ellipse cx="52" cy="41" rx="6" ry="4" fill="#65A30D" />
            <circle cx="19" cy="30" r="8" fill="#84CC16" />
            <circle cx="17" cy="28" r="1.8" fill="#0F172A" />
            <circle cx="17.5" cy="27.4" r="0.6" fill="#FFFFFF" />
            <ellipse cx="18" cy="32" rx="2" ry="1.2" fill="#FDA4AF" fillOpacity="0.7" />
            <path d="M23,38 C23,16 61,16 61,38 Z" fill="#B45309" stroke="#FDE68A" strokeWidth="1.2" />
            <polygon points="42,20 35,28 49,28" fill="#D97706" />
            <ellipse cx="42" cy="38" rx="21" ry="3.5" fill="#FDE68A" />
          </svg>
        </button>
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
      {renderActiveHero()}

      {/* Dafi the Snowman (Scenic snowbank friend) */}
      <button
        type="button"
        onClick={handleSnowmanClick}
        aria-label="رجل الثلج دافئ — اضغط لتحريكه"
        className={`pointer-events-auto absolute left-[3%] sm:left-[12%] bottom-[27%] sm:bottom-[24%] cursor-pointer transition-transform duration-300 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 rounded-2xl scale-80 sm:scale-100 ${
          leftBankActive ? '-translate-y-4 rotate-3' : ''
        }`}
      >
        <svg width="76" height="96" viewBox="0 0 76 96" className="drop-shadow-[0_10px_14px_rgba(10,25,47,0.35)]">
          <ellipse cx="38" cy="90" rx="20" ry="4" fill="#0F172A" fillOpacity="0.22" />
          <line x1="20" y1="54" x2="6" y2="42" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="56" y1="54" x2="70" y2="42" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="38" cy="70" r="19" fill="#F8FAFC" stroke="#E0F2FE" strokeWidth="1" />
          <circle cx="38" cy="48" r="14" fill="#FFFFFF" stroke="#E0F2FE" strokeWidth="1" />
          <path d="M25,38 Q38,44 51,38 L50,43 Q38,49 26,43 Z" fill={isIceNight ? '#38BDF8' : '#EF4444'} />
          <rect x="42" y="41" width="5" height="12" rx="2" fill={isIceNight ? '#0284C7' : '#DC2626'} />
          <circle cx="38" cy="30" r="11" fill="#FFFFFF" stroke="#E0F2FE" strokeWidth="1" />
          <g className={leftBankActive ? '-translate-y-2 transition-transform' : 'transition-transform'}>
            <rect x="24" y="18" width="28" height="4" rx="2" fill="#1E293B" />
            <rect x="29" y="6" width="18" height="13" rx="2" fill="#334155" />
            <rect x="29" y="15" width="18" height="3" fill={isIceNight ? '#38BDF8' : '#EF4444'} />
          </g>
          <circle cx="34" cy="28" r="1.6" fill="#0F172A" />
          <circle cx="42" cy="28" r="1.6" fill="#0F172A" />
          <polygon points="38,30 46,32 38,34" fill="#F97316" />
          <circle cx="38" cy="52" r="1.8" fill="#334155" />
          <circle cx="38" cy="60" r="1.8" fill="#334155" />
        </svg>
      </button>
    </div>
  );
};
