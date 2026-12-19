import React, { useState } from 'react';
import { EnvironmentTheme } from '../types/game';

interface InteractiveDecorProps {
  environment: EnvironmentTheme;
  lanternsLit: [boolean, boolean];
  onToggleLantern: (index: 0 | 1, xPercent: number, yPercent: number) => void;
  onRingIcicle: (index: number, xPercent: number, yPercent: number) => void;
  onShakePine: (index: number, xPercent: number, yPercent: number) => void;
  onResonateCrystal: (index: number, xPercent: number, yPercent: number) => void;
  onTapIgloo: (xPercent: number, yPercent: number) => void;
  activeUnlockedDecor: string[];
  onTapUnlockedDecor: (id: string, xPercent: number, yPercent: number) => void;
}

export const InteractiveDecor: React.FC<InteractiveDecorProps> = ({
  environment,
  lanternsLit,
  onToggleLantern,
  onRingIcicle,
  onShakePine,
  onResonateCrystal,
  onTapIgloo,
  activeUnlockedDecor,
  onTapUnlockedDecor,
}) => {
  const [swingingChime, setSwingingChime] = useState<number | null>(null);
  const [swayingTree, setSwayingTree] = useState<number | null>(null);
  const [pulsingCrystal, setPulsingCrystal] = useState<number | null>(null);
  const [shelterPuffs, setShelterPuffs] = useState<number[]>([]);
  const [campfireStoked, setCampfireStoked] = useState(false);

  const isDesert = environment === 'desert_day' || environment === 'desert_night';
  const isDesertNight = environment === 'desert_night';
  const isIceNight = environment === 'ice_night';

  const handleChimeClick = (idx: number, x: number, y: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setSwingingChime(idx);
    onRingIcicle(idx, x, y);
    setTimeout(() => setSwingingChime((curr) => (curr === idx ? null : curr)), 900);
  };

  const handleTreeClick = (idx: number, x: number, y: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setSwayingTree(idx);
    onShakePine(idx, x, y);
    setTimeout(() => setSwayingTree((curr) => (curr === idx ? null : curr)), 650);
  };

  const handleCrystalClick = (idx: number, x: number, y: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setPulsingCrystal(idx);
    onResonateCrystal(idx, x, y);
    setTimeout(() => setPulsingCrystal((curr) => (curr === idx ? null : curr)), 900);
  };

  const handleShelterClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const puffId = Date.now();
    setShelterPuffs((prev) => [...prev.slice(-4), puffId]);
    onTapIgloo(86, isDesert ? 52 : 62);
    setTimeout(() => {
      setShelterPuffs((prev) => prev.filter((id) => id !== puffId));
    }, 2400);
  };

  const trees = isDesert
    ? [
        { id: 0, style: { left: '1%', bottom: '40%', transform: 'scale(0.84)' }, xPct: 7, yPct: 50 },
        { id: 1, style: { left: '10%', bottom: '44%', transform: 'scale(0.68)' }, xPct: 14, yPct: 46 },
        { id: 2, style: { right: '1%', bottom: '44%', transform: 'scale(0.76)' }, xPct: 92, yPct: 46 },
      ]
    : [
        { id: 0, style: { left: '3%', bottom: '28%', transform: 'scale(1)' }, xPct: 7, yPct: 62 },
        { id: 1, style: { left: '11%', bottom: '32%', transform: 'scale(0.78)' }, xPct: 14, yPct: 60 },
        { id: 2, style: { right: '2%', bottom: '34%', transform: 'scale(0.85)' }, xPct: 90, yPct: 58 },
      ];

  const crystals = isDesert
    ? [
        { idx: 0, style: { left: '19%', bottom: '17%' }, xPct: 20, yPct: 81, hue: isDesertNight ? '#A5B4FC' : '#FDE047' },
        { idx: 1, style: { left: '26%', bottom: '42%' }, xPct: 27, yPct: 56, hue: isDesertNight ? '#67E8F9' : '#FBBF24' },
        { idx: 2, style: { right: '17%', bottom: '44%' }, xPct: 82, yPct: 54, hue: isDesertNight ? '#FDE68A' : '#FB923C' },
      ]
    : [
        { idx: 0, style: { left: '25%', bottom: '33%' }, xPct: 26, yPct: 65, hue: '#67E8F9' },
        {
          idx: 1,
          style: { left: '50%', bottom: '38%', transform: 'translateX(-50%)' },
          xPct: 50,
          yPct: 60,
          hue: '#6EE7B7',
        },
        { idx: 2, style: { right: '26%', bottom: '32%' }, xPct: 73, yPct: 66, hue: '#A5B4FC' },
      ];

  const lanterns = isDesert
    ? [
        { idx: 0 as const, style: { left: '4%', bottom: '36%' }, xPct: 6, yPct: 62 },
        { idx: 1 as const, style: { right: '27%', bottom: '35%' }, xPct: 72, yPct: 63 },
      ]
    : [
        { idx: 0 as const, style: { left: '20%', bottom: '21%' }, xPct: 21, yPct: 76 },
        { idx: 1 as const, style: { right: '18%', bottom: '19%' }, xPct: 79, yPct: 77 },
      ];

  return (
    <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
      {/* 1. Hanging Musical Wind Chimes */}
      <div
        className="pointer-events-auto absolute top-14 left-3 sm:left-[7%] flex flex-col items-stretch origin-top-left scale-75 sm:scale-90 opacity-90"
        role="group"
        aria-label={isDesert ? 'أجراس الواحة النحاسية' : 'أجراس الجليد الموسيقية'}
      >
        <div
          className={`h-1 w-full rounded-full ${
            isDesert
              ? 'bg-gradient-to-r from-amber-600/80 via-amber-200/90 to-amber-600/80 shadow-[0_2px_6px_rgba(245,158,11,0.4)]'
              : 'bg-gradient-to-r from-sky-300/70 via-white/90 to-sky-300/70 shadow-[0_2px_6px_rgba(125,211,252,0.4)]'
          }`}
        />
        <div className="flex items-start gap-2 px-1.5">
          {[
            { height: 42, x: 7 },
            { height: 56, x: 9 },
            { height: 48, x: 11 },
            { height: 62, x: 13 },
            { height: 38, x: 15 },
          ].map((chime, idx) => (
            <button
              key={idx}
              type="button"
              onClick={(e) => handleChimeClick(idx, chime.x, 14, e)}
              aria-label={isDesert ? `جرس نحاسي ${idx + 1}` : `جرس جليدي ${idx + 1}`}
              className={`group relative cursor-pointer px-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 rounded-md transition-transform duration-200 hover:scale-110 ${
                swingingChime === idx ? 'animate-chime-swing' : ''
              }`}
            >
              {isDesert ? (
                <svg
                  width="18"
                  height={chime.height}
                  viewBox={`0 0 18 ${chime.height}`}
                  className="drop-shadow-[0_4px_10px_rgba(251,191,36,0.42)]"
                >
                  <defs>
                    <linearGradient id={`brassGrad-${idx}`} x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#FEF08A" />
                      <stop offset="55%" stopColor="#F59E0B" />
                      <stop offset="100%" stopColor="#B45309" />
                    </linearGradient>
                  </defs>
                  <line x1="9" y1="0" x2="9" y2={chime.height - 14} stroke="#FDE68A" strokeWidth="1.2" strokeOpacity="0.7" />
                  <rect
                    x="7"
                    y="6"
                    width="4"
                    height={chime.height - 22}
                    rx="2"
                    fill={`url(#brassGrad-${idx})`}
                    stroke="#FEF3C7"
                    strokeWidth="0.6"
                  />
                  {/* Oasis lantern-bell cap */}
                  <path
                    d={`M5,${chime.height - 8} Q9,${chime.height - 16} 13,${chime.height - 8} Z`}
                    fill="#FBBF24"
                    stroke="#FEF3C7"
                    strokeWidth="0.7"
                  />
                  <circle cx="9" cy={chime.height - 5} r="2.2" fill="#FEF08A" />
                </svg>
              ) : (
                <svg
                  width="20"
                  height={chime.height}
                  viewBox={`0 0 20 ${chime.height}`}
                  className={
                    isIceNight
                      ? 'drop-shadow-[0_4px_14px_rgba(103,232,249,0.65)]'
                      : 'drop-shadow-[0_4px_12px_rgba(125,211,252,0.45)]'
                  }
                >
                  <defs>
                    <linearGradient id={`icicleGrad-${idx}`} x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor={isIceNight ? '#DBEAFE' : '#E0F2FE'} stopOpacity="0.95" />
                      <stop offset="55%" stopColor={isIceNight ? '#60A5FA' : '#7DD3FC'} stopOpacity="0.78" />
                      <stop offset="100%" stopColor={isIceNight ? '#6366F1' : '#38BDF8'} stopOpacity="0.5" />
                    </linearGradient>
                  </defs>
                  <line x1="10" y1="0" x2="10" y2="8" stroke="#BAE6FD" strokeWidth="1.5" strokeOpacity="0.65" />
                  <polygon
                    points={`10,6 16,15 12,${chime.height - 2} 10,${chime.height} 8,${chime.height - 2} 4,15`}
                    fill={`url(#icicleGrad-${idx})`}
                    stroke="rgba(255,255,255,0.65)"
                    strokeWidth="0.9"
                  />
                  <line x1="8.5" y1="15" x2="9.5" y2={chime.height - 8} stroke="rgba(255,255,255,0.7)" strokeWidth="1" />
                </svg>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Swaying Trees */}
      {trees.map((tree) => (
        <button
          key={tree.id}
          type="button"
          onClick={(e) => handleTreeClick(tree.id, tree.xPct, tree.yPct, e)}
          aria-label={isDesert ? 'نخلة الواحة — اضغط لتحريك السعف' : 'شجرة صنوبر مثلجة — اضغط لهز الثلج'}
          style={tree.style}
          className={`pointer-events-auto absolute cursor-pointer transition-transform duration-300 ease-out hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 rounded-xl ${
            swayingTree === tree.id ? '-rotate-6 scale-105' : 'rotate-0'
          }`}
        >
          {isDesert ? (
            <svg width="96" height="126" viewBox="0 0 96 126" className="drop-shadow-[0_8px_12px_rgba(30,20,10,0.35)]">
              <path d="M46,120 Q41,80 50,40" fill="none" stroke={isDesertNight ? '#451A03' : '#78350F'} strokeWidth="9" strokeLinecap="round" />
              <path d="M46,120 Q41,80 50,40" fill="none" stroke={isDesertNight ? '#78350F' : '#92400E'} strokeWidth="5" strokeDasharray="4 6" />
              <circle cx="46" cy="45" r="3" fill="#B45309" />
              <circle cx="53" cy="45" r="3" fill="#D97706" />
              <path d="M50,38 Q24,22 10,44 Q28,36 50,41 Z" fill={isDesertNight ? '#0F5132' : '#15803D'} />
              <path d="M50,38 Q28,10 18,22 Q34,24 50,38 Z" fill={isDesertNight ? '#14532D' : '#16A34A'} />
              <path d="M50,38 Q74,20 88,42 Q70,35 50,41 Z" fill={isDesertNight ? '#0F5132' : '#15803D'} />
              <path d="M50,38 Q70,10 80,22 Q64,24 50,38 Z" fill={isDesertNight ? '#166534' : '#22C55E'} />
              <path d="M50,38 Q50,8 46,14 Q48,25 50,38 Z" fill={isDesertNight ? '#14532D' : '#16A34A'} />
            </svg>
          ) : (
            <svg width="86" height="120" viewBox="0 0 86 120" className="drop-shadow-[0_8px_12px_rgba(10,25,47,0.45)]">
              <rect x="38" y="96" width="10" height="20" rx="2" fill="#3B2F2F" />
              <polygon points="43,42 10,98 76,98" fill={isIceNight ? '#0F2E3A' : '#1B434D'} />
              <path d="M43,42 L26,70 Q35,66 43,72 Q52,66 60,70 Z" fill={isIceNight ? '#DBEAFE' : '#E0F2FE'} opacity="0.92" />
              <polygon points="43,24 16,68 70,68" fill={isIceNight ? '#16404F' : '#235763'} />
              <path d="M43,24 L29,47 Q36,44 43,49 Q50,44 57,47 Z" fill={isIceNight ? '#EFF6FF' : '#F0F9FF'} opacity="0.95" />
              <polygon points="43,6 24,40 62,40" fill={isIceNight ? '#1E5263' : '#2E6F7D'} />
              <path d="M43,6 L33,24 Q38,21 43,25 Q48,21 53,24 Z" fill={isIceNight ? '#F8FAFC' : '#FFFFFF'} opacity="0.98" />
            </svg>
          )}
        </button>
      ))}

      {/* 3. Cozy Shelter on Right Sandbank / Snowbank (Out of the water!) */}
      <button
        type="button"
        onClick={handleShelterClick}
        aria-label={isDesert ? 'الخيمة البدوية الدافئة' : 'الكوخ الجليدي الدافئ'}
        className={`pointer-events-auto absolute cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 rounded-2xl transition-transform duration-200 hover:scale-[1.03] origin-bottom-right ${
          isDesert
            ? 'right-[1%] sm:right-[4%] bottom-[35%] sm:bottom-[34%] scale-72 sm:scale-95'
            : 'right-[1%] sm:right-[7%] bottom-[22%] scale-80 sm:scale-100'
        }`}
      >
        <div className="relative">
          {shelterPuffs.map((puffId) => (
            <span
              key={puffId}
              className="animate-steam pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 h-5 w-5 rounded-full bg-amber-100/70 blur-[2px]"
            />
          ))}
          {isDesert ? (
            <svg width="148" height="98" viewBox="0 0 148 98" className="drop-shadow-[0_10px_18px_rgba(30,18,8,0.45)]">
              <defs>
                <radialGradient id="tentDoorGlow" cx="50%" cy="65%" r="55%">
                  <stop offset="0%" stopColor="#FEF08A" />
                  <stop offset="65%" stopColor="#F59E0B" />
                  <stop offset="100%" stopColor="#7C2D12" />
                </radialGradient>
              </defs>
              <line x1="16" y1="62" x2="6" y2="88" stroke="#FDE68A" strokeWidth="1.2" strokeOpacity="0.65" />
              <line x1="132" y1="62" x2="142" y2="88" stroke="#FDE68A" strokeWidth="1.2" strokeOpacity="0.65" />
              <path d="M16,86 L34,34 L74,16 L114,34 L132,86 Z" fill="#9A3412" stroke="#FDBA74" strokeWidth="1.2" />
              <path d="M27,54 L121,54" stroke="#F59E0B" strokeWidth="3.5" strokeOpacity="0.7" />
              <path d="M35,38 L113,38" stroke="#FEF3C7" strokeWidth="2.5" strokeOpacity="0.65" />
              <polygon points="56,86 74,48 92,86" fill="url(#tentDoorGlow)" className="animate-lantern-glow" />
              <circle cx="74" cy="14" r="3.5" fill="#FBBF24" />
              <ellipse cx="74" cy="89" rx="34" ry="6" fill="#FBBF24" fillOpacity="0.24" />
            </svg>
          ) : (
            <svg width="142" height="96" viewBox="0 0 142 96" className="drop-shadow-[0_10px_18px_rgba(12,26,48,0.5)]">
              <defs>
                <linearGradient id="iglooDome" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={isIceNight ? '#DBEAFE' : '#F0F9FF'} />
                  <stop offset="100%" stopColor={isIceNight ? '#60A5FA' : '#BAE6FD'} />
                </linearGradient>
                <radialGradient id="warmDoorGlow" cx="50%" cy="60%" r="55%">
                  <stop offset="0%" stopColor="#FDE68A" />
                  <stop offset="65%" stopColor="#F59E0B" />
                  <stop offset="100%" stopColor="#92400E" />
                </radialGradient>
              </defs>
              <path d="M16,84 C16,32 42,14 71,14 C100,14 126,32 126,84 Z" fill="url(#iglooDome)" stroke={isIceNight ? '#93C5FD' : '#E0F2FE'} strokeWidth="1.5" />
              <path d="M24,60 Q71,54 118,60" fill="none" stroke="#93C5FD" strokeWidth="1.1" strokeOpacity="0.55" />
              <path d="M35,38 Q71,33 107,38" fill="none" stroke="#93C5FD" strokeWidth="1.1" strokeOpacity="0.55" />
              <line x1="71" y1="14" x2="71" y2="36" stroke="#93C5FD" strokeWidth="1.1" strokeOpacity="0.5" />
              <line x1="48" y1="36" x2="42" y2="58" stroke="#93C5FD" strokeWidth="1.1" strokeOpacity="0.5" />
              <line x1="94" y1="36" x2="100" y2="58" stroke="#93C5FD" strokeWidth="1.1" strokeOpacity="0.5" />
              <path d="M46,84 C46,56 90,56 90,84 Z" fill={isIceNight ? '#BFDBFE' : '#E0F2FE'} stroke="#BAE6FD" strokeWidth="1.5" />
              <path d="M53,84 C53,63 83,63 83,84 Z" fill="url(#warmDoorGlow)" className="animate-lantern-glow" />
              <ellipse cx="68" cy="87" rx="34" ry="6" fill="#FBBF24" fillOpacity={isIceNight ? 0.34 : 0.24} />
            </svg>
          )}
        </div>
      </button>

      {/* 4. Warm Lanterns */}
      {lanterns.map(({ idx, style, xPct, yPct }) => {
        const isLit = lanternsLit[idx];
        return (
          <button
            key={idx}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleLantern(idx, xPct, yPct);
            }}
            aria-label={isLit ? 'إطفاء الفانوس' : 'إشعال الفانوس'}
            style={style}
            className="pointer-events-auto absolute cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 rounded-xl transition-transform duration-200 hover:scale-110 scale-80 sm:scale-100"
          >
            <div className="relative flex flex-col items-center">
              {isLit && (
                <div className="animate-lantern-glow pointer-events-none absolute -inset-6 rounded-full bg-amber-300/25 blur-xl" />
              )}
              <svg width="38" height="54" viewBox="0 0 38 54" className="relative drop-shadow-md">
                <polygon
                  points="19,4 5,16 33,16"
                  fill={isDesert ? '#D97706' : '#BAE6FD'}
                  stroke={isDesert ? '#FDE68A' : '#E0F2FE'}
                  strokeWidth="1"
                />
                <rect
                  x="10"
                  y="16"
                  width="18"
                  height="22"
                  rx="2"
                  fill={isLit ? '#FEF08A' : '#334155'}
                  fillOpacity={isLit ? 0.92 : 0.65}
                  stroke={isDesert ? '#FDE68A' : '#E0F2FE'}
                  strokeWidth="1.2"
                />
                {isLit && <ellipse cx="19" cy="27" rx="4" ry="7" fill="#F59E0B" />}
                <rect x="8" y="38" width="22" height="5" rx="1.5" fill={isDesert ? '#B45309' : '#93C5FD'} />
                <rect x="14" y="43" width="10" height="8" rx="1" fill={isDesert ? '#92400E' : '#7DD3FC'} />
              </svg>
            </div>
          </button>
        );
      })}

      {/* 5. Resonance Crystals (Placed on dry sand/ice banks) */}
      {crystals.map((c) => (
        <button
          key={c.idx}
          type="button"
          onClick={(e) => handleCrystalClick(c.idx, c.xPct, c.yPct, e)}
          aria-label={isDesert ? 'جوهرة العنبر المضيئة' : 'بلورة الشفق المضيئة'}
          style={c.style}
          className={`pointer-events-auto absolute cursor-pointer transition-all duration-300 hover:scale-115 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 rounded-lg scale-80 sm:scale-100 ${
            pulsingCrystal === c.idx ? 'scale-125 brightness-125' : ''
          }`}
        >
          <svg
            width="42"
            height="48"
            viewBox="0 0 42 48"
            className={
              isDesert
                ? 'drop-shadow-[0_0_12px_rgba(251,191,36,0.6)]'
                : 'drop-shadow-[0_0_12px_rgba(103,232,249,0.55)]'
            }
          >
            <polygon points="21,4 29,22 26,42 16,42 13,22" fill={c.hue} fillOpacity="0.85" stroke="#FFFFFF" strokeWidth="1" />
            <polygon points="10,18 16,28 15,42 8,42 6,28" fill={c.hue} fillOpacity="0.62" stroke="#FEF3C7" strokeWidth="0.8" />
            <polygon points="32,20 36,30 33,42 26,42 28,28" fill={c.hue} fillOpacity="0.68" stroke="#FEF3C7" strokeWidth="0.8" />
          </svg>
        </button>
      ))}

      {/* 6. Unlockable Cozy Decor Items */}
      {activeUnlockedDecor.includes('campfire') && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setCampfireStoked((s) => !s);
            onTapUnlockedDecor('campfire', 36, 80);
          }}
          aria-label="موقد الدفء"
          className="pointer-events-auto absolute left-[35%] bottom-[15%] cursor-pointer transition-transform duration-200 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 rounded-xl scale-85 sm:scale-100"
        >
          <div className="relative">
            <div
              className={`pointer-events-none absolute -inset-5 rounded-full bg-orange-400/25 blur-xl transition-opacity ${
                campfireStoked ? 'opacity-100 scale-125' : 'opacity-70'
              }`}
            />
            <svg width="58" height="52" viewBox="0 0 58 52">
              <ellipse cx="29" cy="44" rx="22" ry="5" fill="#475569" fillOpacity="0.6" />
              <rect x="13" y="39" width="32" height="6" rx="3" transform="rotate(-12 29 42)" fill="#5C4033" />
              <rect x="13" y="39" width="32" height="6" rx="3" transform="rotate(14 29 42)" fill="#4A3228" />
              <path
                d="M29,10 C38,20 40,32 29,39 C18,32 20,20 29,10 Z"
                fill="#FB923C"
                className="animate-lantern-glow"
              />
              <path d="M29,19 C34,26 35,33 29,38 C23,33 24,26 29,19 Z" fill="#FDE047" />
            </svg>
          </div>
        </button>
      )}

      {activeUnlockedDecor.includes('paper_boat') && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onTapUnlockedDecor('paper_boat', 50, 74);
          }}
          aria-label="قارب الورق المضيء"
          className={`pointer-events-auto absolute cursor-pointer animate-float-slow transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 rounded-lg scale-85 sm:scale-100 ${
            isDesert ? 'left-[48%] bottom-[25%]' : 'left-[52%] bottom-[13%]'
          }`}
        >
          <svg width="56" height="40" viewBox="0 0 56 40" className="drop-shadow-[0_6px_10px_rgba(15,23,42,0.4)]">
            <polygon points="6,26 50,26 42,35 14,35" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
            <polygon points="28,7 16,26 28,26" fill={isDesert ? '#FEF3C7' : '#E0F2FE'} />
            <polygon points="28,7 40,26 28,26" fill={isDesert ? '#FDE68A' : '#BAE6FD'} />
            <circle cx="28" cy="21" r="2.5" fill="#FBBF24" />
          </svg>
        </button>
      )}

      {activeUnlockedDecor.includes('ice_arch') && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onTapUnlockedDecor('ice_arch', 65, 62);
          }}
          aria-label={isDesert ? 'قوس النجوم الذهبي' : 'قوس البلورات المتلألئة'}
          className={`pointer-events-auto absolute cursor-pointer transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 rounded-2xl scale-80 sm:scale-100 ${
            isDesert ? 'right-[20%] bottom-[41%]' : 'right-[31%] bottom-[27%]'
          }`}
        >
          <svg width="92" height="78" viewBox="0 0 92 78" className="drop-shadow-[0_0_16px_rgba(125,211,252,0.45)]">
            <path
              d="M12,72 C12,24 80,24 80,72"
              fill="none"
              stroke={isDesert ? '#FDE68A' : '#BAE6FD'}
              strokeWidth="8"
              strokeLinecap="round"
              strokeOpacity="0.82"
            />
            <path
              d="M12,72 C12,24 80,24 80,72"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeLinecap="round"
              strokeOpacity="0.7"
            />
            <circle cx="46" cy="29" r="4" fill="#FDE68A" className="animate-lantern-glow" />
            <circle cx="27" cy="40" r="2.8" fill={isDesert ? '#FB923C' : '#67E8F9'} />
            <circle cx="65" cy="40" r="2.8" fill={isDesert ? '#FBBF24' : '#6EE7B7'} />
          </svg>
        </button>
      )}
    </div>
  );
};
