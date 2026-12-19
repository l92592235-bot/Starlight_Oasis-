import React from 'react';
import { HeroCharacterId } from '../data/characters';
import { IceExtraPortraits } from './portraits/IceExtraPortraits';
import { DesertExtraPortraits } from './portraits/DesertExtraPortraits';

interface CharacterPortraitProps {
  id: HeroCharacterId;
  size?: number;
  locked?: boolean;
  className?: string;
}

export const CharacterPortrait: React.FC<CharacterPortraitProps> = ({
  id,
  size = 68,
  locked = false,
  className = '',
}) => {
  const filterClass = locked ? 'grayscale brightness-75 opacity-65' : '';

  return (
    <div className={`inline-flex items-center justify-center ${filterClass} ${className}`}>
      {/* === DAYTIME ICE HEROES === */}
      {id === 'koko' && (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-md">
          <ellipse cx="38" cy="44" rx="20" ry="24" fill="#1E293B" />
          <ellipse cx="39" cy="47" rx="13" ry="18" fill="#F8FAFC" />
          <ellipse cx="19" cy="46" rx="5.5" ry="12" transform="rotate(14 19 46)" fill="#334155" />
          <ellipse cx="57" cy="46" rx="5.5" ry="12" transform="rotate(-14 57 46)" fill="#334155" />
          <path d="M22,30 Q38,37 54,30 L52,35 Q38,41 24,35 Z" fill="#38BDF8" />
          <rect x="27" y="34" width="5.5" height="10" rx="2" fill="#0284C7" />
          <circle cx="32" cy="24" r="2.7" fill="#0F172A" />
          <circle cx="44" cy="24" r="2.7" fill="#0F172A" />
          <circle cx="32.8" cy="23.2" r="0.9" fill="#FFFFFF" />
          <circle cx="44.8" cy="23.2" r="0.9" fill="#FFFFFF" />
          <polygon points="34,27 42,27 38,32" fill="#FB923C" />
          <ellipse cx="30" cy="68" rx="6" ry="3" fill="#FB923C" />
          <ellipse cx="46" cy="68" rx="6" ry="3" fill="#FB923C" />
        </svg>
      )}

      {id === 'sakeena' && (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-md">
          <path d="M16,54 C14,38 28,28 45,34 C57,38 64,45 69,49 C60,56 32,59 16,54 Z" fill="#E2E8F0" />
          <circle cx="28" cy="36" r="13" fill="#FFFFFF" />
          <ellipse cx="35" cy="52" rx="8" ry="4" transform="rotate(8 35 52)" fill="#CBD5E1" />
          <path d="M20,45 Q28,49 36,45" fill="none" stroke="#38BDF8" strokeWidth="2.5" />
          <circle cx="23" cy="34" r="2.3" fill="#0F172A" />
          <circle cx="23.7" cy="33.2" r="0.8" fill="#FFFFFF" />
          <circle cx="32" cy="34" r="2.3" fill="#0F172A" />
          <circle cx="32.7" cy="33.2" r="0.8" fill="#FFFFFF" />
          <ellipse cx="20" cy="39" rx="2.4" ry="1.3" fill="#FDA4AF" fillOpacity="0.65" />
          <ellipse cx="35" cy="39" rx="2.4" ry="1.3" fill="#FDA4AF" fillOpacity="0.65" />
          <circle cx="27.5" cy="38" r="1.8" fill="#1E293B" />
        </svg>
      )}

      {id === 'thalji' && (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-md">
          <path d="M49,56 C65,56 70,39 62,32 C56,27 50,37 47,50 Z" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
          <circle cx="62" cy="34" r="4" fill="#BAE6FD" />
          <ellipse cx="37" cy="52" rx="16" ry="12" fill="#F1F5F9" />
          <polygon points="24,31 19,14 33,24" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="0.9" />
          <polygon points="43,31 50,14 52,31" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="0.9" />
          <polygon points="25,29 21,19 31,25" fill="#7DD3FC" />
          <polygon points="44,29 48,19 49,29" fill="#7DD3FC" />
          <circle cx="37" cy="37" r="13" fill="#FFFFFF" />
          <path d="M27,46 Q37,51 47,46" fill="none" stroke="#38BDF8" strokeWidth="2.5" />
          <circle cx="32" cy="35" r="2.2" fill="#0F172A" />
          <circle cx="42" cy="35" r="2.2" fill="#0F172A" />
          <circle cx="32.7" cy="34.2" r="0.8" fill="#FFFFFF" />
          <circle cx="42.7" cy="34.2" r="0.8" fill="#FFFFFF" />
          <circle cx="37" cy="40" r="2" fill="#1E293B" />
        </svg>
      )}

      {id === 'qutbi' && (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-md">
          <path d="M30,22 C24,14 20,10 17,6 M24,14 L27,8" fill="none" stroke="#BAE6FD" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M46,22 C52,14 56,10 59,6 M52,14 L49,8" fill="none" stroke="#BAE6FD" strokeWidth="2.8" strokeLinecap="round" />
          <ellipse cx="38" cy="54" rx="16" ry="13" fill="#CBD5E1" />
          <path d="M32,48 L34,30 L42,30 L44,48 Z" fill="#E2E8F0" />
          <path d="M31,43 Q38,47 45,43" fill="none" stroke="#34D399" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="38" cy="46" r="2.5" fill="#A7F3D0" />
          <ellipse cx="26" cy="26" rx="5" ry="2.5" transform="rotate(-24 26 26)" fill="#E2E8F0" />
          <ellipse cx="50" cy="26" rx="5" ry="2.5" transform="rotate(24 50 26)" fill="#E2E8F0" />
          <ellipse cx="38" cy="28" rx="11" ry="10" fill="#F8FAFC" />
          <circle cx="33" cy="27" r="2.2" fill="#0F172A" />
          <circle cx="43" cy="27" r="2.2" fill="#0F172A" />
          <circle cx="33.7" cy="26.2" r="0.8" fill="#FFFFFF" />
          <circle cx="43.7" cy="26.2" r="0.8" fill="#FFFFFF" />
          <circle cx="38" cy="33" r="2" fill="#334155" />
        </svg>
      )}

      {id === 'balloor' && (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-[0_4px_12px_rgba(165,180,252,0.5)]">
          <path d="M36,48 C18,38 10,24 16,18 C22,22 28,32 36,42 Z" fill="#E0F2FE" stroke="#BAE6FD" strokeWidth="1" />
          <path d="M40,48 C58,38 66,24 60,18 C54,22 48,32 40,42 Z" fill="#E0F2FE" stroke="#BAE6FD" strokeWidth="1" />
          <ellipse cx="38" cy="53" rx="15" ry="11" fill="#FFFFFF" />
          <path d="M38,48 C34,34 33,22 41,19" fill="none" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
          <circle cx="43" cy="20" r="6" fill="#FFFFFF" />
          <polygon points="39,14 43,7 47,14" fill="#67E8F9" />
          <circle cx="44" cy="19.5" r="1.6" fill="#0F172A" />
          <polygon points="48,19 54,21 48,23" fill="#F59E0B" />
        </svg>
      )}

      {id === 'polar_king' && (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-[0_4px_14px_rgba(125,211,252,0.55)]">
          <circle cx="24" cy="25" r="6" fill="#E2E8F0" />
          <circle cx="52" cy="25" r="6" fill="#E2E8F0" />
          <circle cx="24" cy="25" r="3" fill="#BAE6FD" />
          <circle cx="52" cy="25" r="3" fill="#BAE6FD" />
          <ellipse cx="38" cy="58" rx="18" ry="12" fill="#F1F5F9" />
          <path d="M26,49 Q38,56 50,49" fill="none" stroke="#0284C7" strokeWidth="3.5" />
          <circle cx="38" cy="52" r="2.8" fill="#FDE047" />
          <circle cx="38" cy="36" r="15" fill="#FFFFFF" stroke="#E0F2FE" strokeWidth="1" />
          <polygon points="27,20 29,10 34,16 38,8 42,16 47,10 49,20" fill="#FDE047" stroke="#FEF9C3" strokeWidth="0.9" />
          <circle cx="38" cy="15" r="2.2" fill="#38BDF8" />
          <circle cx="32" cy="34" r="2.3" fill="#0F172A" />
          <circle cx="44" cy="34" r="2.3" fill="#0F172A" />
          <circle cx="32.7" cy="33.2" r="0.8" fill="#FFFFFF" />
          <circle cx="44.7" cy="33.2" r="0.8" fill="#FFFFFF" />
          <ellipse cx="38" cy="40" rx="5.5" ry="4" fill="#E0F2FE" />
          <circle cx="38" cy="38.5" r="2.2" fill="#0F172A" />
        </svg>
      )}

      {/* === NIGHTTIME ICE HEROES === */}
      {id === 'qamar' && (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-[0_4px_10px_rgba(56,189,248,0.45)]">
          {/* Night Puffin Qamar */}
          <ellipse cx="38" cy="44" rx="19" ry="22" fill="#0F172A" />
          <ellipse cx="38" cy="47" rx="12" ry="17" fill="#F8FAFC" />
          <ellipse cx="19" cy="46" rx="5" ry="11" transform="rotate(12 19 46)" fill="#1E293B" />
          <ellipse cx="57" cy="46" rx="5" ry="11" transform="rotate(-12 57 46)" fill="#1E293B" />
          <ellipse cx="38" cy="25" rx="12" ry="10" fill="#F1F5F9" />
          {/* Crescent Moon Forehead Mark */}
          <path d="M35,16 A4,4 0 1,0 41,16 A2.8,2.8 0 1,1 35,16 Z" fill="#FDE047" />
          {/* Glowing Star Scarf */}
          <path d="M24,33 Q38,39 52,33 L50,37 Q38,42 26,37 Z" fill="#6366F1" />
          <circle cx="32" cy="24" r="2.5" fill="#0F172A" />
          <circle cx="44" cy="24" r="2.5" fill="#0F172A" />
          <circle cx="32.7" cy="23.2" r="0.9" fill="#FFFFFF" />
          <circle cx="44.7" cy="23.2" r="0.9" fill="#FFFFFF" />
          {/* Colorful Puffin Beak */}
          <polygon points="34,27 42,27 38,33" fill="#F59E0B" />
          <polygon points="35.5,27 40.5,27 38,30" fill="#EF4444" />
          <ellipse cx="30" cy="67" rx="6" ry="3" fill="#F59E0B" />
          <ellipse cx="46" cy="67" rx="6" ry="3" fill="#F59E0B" />
        </svg>
      )}

      {id === 'shihab' && (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-[0_4px_10px_rgba(125,211,252,0.45)]">
          {/* Arctic Night Hare Shihab */}
          <ellipse cx="29" cy="18" rx="4.5" ry="14" transform="rotate(-12 29 18)" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth="1" />
          <ellipse cx="47" cy="18" rx="4.5" ry="14" transform="rotate(12 47 18)" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth="1" />
          <ellipse cx="29" cy="19" rx="2.2" ry="9" transform="rotate(-12 29 19)" fill="#67E8F9" />
          <ellipse cx="47" cy="19" rx="2.2" ry="9" transform="rotate(12 47 19)" fill="#67E8F9" />
          <circle cx="54" cy="54" r="6" fill="#FFFFFF" />
          <ellipse cx="38" cy="53" rx="15" ry="13" fill="#F8FAFC" />
          <path d="M27,46 Q38,51 49,46" fill="none" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
          <circle cx="38" cy="36" r="13" fill="#FFFFFF" />
          <circle cx="33" cy="34" r="2.3" fill="#0F172A" />
          <circle cx="43" cy="34" r="2.3" fill="#0F172A" />
          <circle cx="33.7" cy="33.2" r="0.8" fill="#67E8F9" />
          <circle cx="43.7" cy="33.2" r="0.8" fill="#67E8F9" />
          <ellipse cx="30" cy="39" rx="2.3" ry="1.3" fill="#A5B4FC" fillOpacity="0.7" />
          <ellipse cx="46" cy="39" rx="2.3" ry="1.3" fill="#A5B4FC" fillOpacity="0.7" />
          <polygon points="36,38 40,38 38,41" fill="#F472B6" />
        </svg>
      )}

      {id === 'fajr' && (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-[0_4px_12px_rgba(165,180,252,0.5)]">
          {/* Polar Night Owl Fajr */}
          <ellipse cx="38" cy="47" rx="19" ry="22" fill="#E2E8F0" />
          <ellipse cx="38" cy="51" rx="12" ry="15" fill="#FFFFFF" />
          <ellipse cx="19" cy="48" rx="5.5" ry="13" transform="rotate(8 19 48)" fill="#94A3B8" />
          <ellipse cx="57" cy="48" rx="5.5" ry="13" transform="rotate(-8 57 48)" fill="#94A3B8" />
          <polygon points="22,25 16,12 29,21" fill="#64748B" />
          <polygon points="54,25 60,12 47,21" fill="#64748B" />
          <circle cx="38" cy="18" r="3" fill="#67E8F9" />
          <circle cx="30" cy="32" r="7" fill="#F8FAFC" stroke="#A5B4FC" strokeWidth="1" />
          <circle cx="46" cy="32" r="7" fill="#F8FAFC" stroke="#A5B4FC" strokeWidth="1" />
          <circle cx="30" cy="32" r="3" fill="#1E1B4B" />
          <circle cx="46" cy="32" r="3" fill="#1E1B4B" />
          <circle cx="31" cy="31" r="1.1" fill="#FDE047" />
          <circle cx="47" cy="31" r="1.1" fill="#FDE047" />
          <polygon points="35,35 41,35 38,41" fill="#FBBF24" />
        </svg>
      )}

      {id === 'hilal' && (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-[0_4px_12px_rgba(103,232,249,0.5)]">
          {/* Arctic Moon Wolf Hilal */}
          <path d="M49,56 C66,56 71,38 63,31 C57,26 51,37 48,50 Z" fill="#CBD5E1" stroke="#67E8F9" strokeWidth="1" />
          <ellipse cx="37" cy="53" rx="16" ry="12" fill="#E2E8F0" />
          <polygon points="24,31 19,11 33,24" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="0.9" />
          <polygon points="43,31 51,11 52,31" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="0.9" />
          <polygon points="25,29 21,17 31,25" fill="#67E8F9" />
          <polygon points="44,29 49,17 49,29" fill="#67E8F9" />
          <circle cx="37" cy="37" r="13.5" fill="#F8FAFC" />
          {/* Crescent Brow Emblem */}
          <path d="M34,27 A3.8,3.8 0 1,0 40,27 A2.5,2.5 0 1,1 34,27 Z" fill="#38BDF8" />
          <path d="M27,46 Q37,51 47,46" fill="none" stroke="#6366F1" strokeWidth="3" />
          <circle cx="32" cy="35" r="2.3" fill="#0F172A" />
          <circle cx="42" cy="35" r="2.3" fill="#0F172A" />
          <circle cx="32.7" cy="34.2" r="0.9" fill="#67E8F9" />
          <circle cx="42.7" cy="34.2" r="0.9" fill="#67E8F9" />
          <ellipse cx="37" cy="40.5" rx="4.5" ry="3" fill="#E0F2FE" />
          <circle cx="37" cy="39.5" r="2" fill="#0F172A" />
        </svg>
      )}

      {id === 'shafaq' && (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-[0_4px_12px_rgba(110,231,183,0.5)]">
          {/* Aurora Gyrfalcon Shafaq */}
          <path d="M36,44 C17,34 7,19 14,13 C20,18 28,28 36,38 Z" fill="#E0F2FE" stroke="#6EE7B7" strokeWidth="1" />
          <path d="M40,44 C59,34 69,19 62,13 C56,18 48,28 40,38 Z" fill="#E0F2FE" stroke="#6EE7B7" strokeWidth="1" />
          <path d="M34,47 C18,43 12,33 18,28 C24,32 30,39 35,43 Z" fill="#6EE7B7" fillOpacity="0.85" />
          <path d="M42,47 C58,43 64,33 58,28 C52,32 46,39 41,43 Z" fill="#6EE7B7" fillOpacity="0.85" />
          <path d="M38,56 L30,70 L38,64 L46,70 Z" fill="#38BDF8" />
          <ellipse cx="38" cy="46" rx="11" ry="15" fill="#F8FAFC" />
          <ellipse cx="38" cy="47" rx="6" ry="10" fill="#BAE6FD" />
          <circle cx="38" cy="26" r="9.5" fill="#FFFFFF" />
          <polygon points="38,8 34,18 42,18" fill="#67E8F9" />
          <circle cx="34" cy="25" r="2.1" fill="#0F172A" />
          <circle cx="42" cy="25" r="2.1" fill="#0F172A" />
          <circle cx="34.6" cy="24.4" r="0.8" fill="#6EE7B7" />
          <circle cx="42.6" cy="24.4" r="0.8" fill="#6EE7B7" />
          <polygon points="35,28 41,28 38,33" fill="#FBBF24" />
        </svg>
      )}

      {id === 'layth' && (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-[0_4px_14px_rgba(253,224,71,0.55)]">
          {/* Royal Crowned Snow Leopard Layth */}
          <circle cx="24" cy="24" r="6" fill="#E2E8F0" />
          <circle cx="52" cy="24" r="6" fill="#E2E8F0" />
          <circle cx="24" cy="24" r="3" fill="#A5B4FC" />
          <circle cx="52" cy="24" r="3" fill="#A5B4FC" />
          <ellipse cx="38" cy="58" rx="17" ry="12" fill="#F1F5F9" />
          <path d="M26,49 Q38,56 50,49" fill="none" stroke="#6366F1" strokeWidth="3.5" />
          <circle cx="38" cy="52" r="2.8" fill="#67E8F9" />
          <circle cx="38" cy="36" r="15" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
          {/* Snow Leopard Rosette Spots */}
          <circle cx="28" cy="31" r="1.8" fill="#94A3B8" />
          <circle cx="48" cy="31" r="1.8" fill="#94A3B8" />
          <circle cx="31" cy="43" r="1.6" fill="#94A3B8" />
          <circle cx="45" cy="43" r="1.6" fill="#94A3B8" />
          {/* Starry Royal Crown */}
          <polygon points="27,20 29,9 34,15 38,7 42,15 47,9 49,20" fill="#FDE047" stroke="#FEF9C3" strokeWidth="0.9" />
          <circle cx="38" cy="14" r="2.3" fill="#6366F1" />
          <circle cx="32" cy="35" r="2.3" fill="#0F172A" />
          <circle cx="44" cy="35" r="2.3" fill="#0F172A" />
          <circle cx="32.7" cy="34.2" r="0.9" fill="#67E8F9" />
          <circle cx="44.7" cy="34.2" r="0.9" fill="#67E8F9" />
          <polygon points="35.5,39 40.5,39 38,42" fill="#1E293B" />
          <path d="M35,44 Q38,46 41,44" fill="none" stroke="#334155" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )}

      {/* === DESERT ENVIRONMENT HEROES === */}
      {id === 'samar' && (
        <svg width={size} height={size} viewBox="0 0 86 78" className="drop-shadow-md">
          <rect x="26" y="48" width="5" height="22" rx="2.5" fill="#D97706" />
          <rect x="35" y="50" width="5" height="20" rx="2.5" fill="#B45309" />
          <rect x="48" y="50" width="5" height="20" rx="2.5" fill="#B45309" />
          <rect x="55" y="48" width="5" height="22" rx="2.5" fill="#D97706" />
          <path d="M22,42 Q14,48 16,56" fill="none" stroke="#B45309" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M22,46 C22,30 33,18 42,18 C51,18 58,30 60,44 C60,52 22,54 22,46 Z" fill="#F59E0B" />
          <path d="M31,26 Q42,20 52,27 L54,41 Q42,45 30,41 Z" fill="#B91C1C" />
          <path d="M32,33 L52,33" stroke="#FDE68A" strokeWidth="2" />
          <path d="M56,42 Q66,34 68,20" fill="none" stroke="#F59E0B" strokeWidth="10" strokeLinecap="round" />
          <ellipse cx="72" cy="18" rx="10" ry="7" fill="#FBBF24" />
          <ellipse cx="66" cy="12" rx="3" ry="4" fill="#F59E0B" />
          <circle cx="74" cy="17" r="2" fill="#1E293B" />
          <circle cx="74.6" cy="16.4" r="0.7" fill="#FFFFFF" />
          <ellipse cx="71" cy="21" rx="2.5" ry="1.3" fill="#FDA4AF" fillOpacity="0.65" />
        </svg>
      )}

      {id === 'ramli' && (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-md">
          <path d="M50,56 C66,56 71,38 63,31 C57,26 51,37 48,50 Z" fill="#FDE68A" stroke="#F59E0B" strokeWidth="1" />
          <ellipse cx="37" cy="52" rx="16" ry="13" fill="#FEF3C7" />
          <polygon points="22,32 14,8 31,24" fill="#FDE68A" stroke="#F59E0B" strokeWidth="1" />
          <polygon points="43,30 53,8 54,32" fill="#FDE68A" stroke="#F59E0B" strokeWidth="1" />
          <polygon points="23,29 17,14 29,25" fill="#FDA4AF" fillOpacity="0.65" />
          <polygon points="45,28 51,14 51,29" fill="#FDA4AF" fillOpacity="0.65" />
          <circle cx="37" cy="37" r="13" fill="#FFFBEB" />
          <path d="M27,46 Q37,51 47,46" fill="none" stroke="#F59E0B" strokeWidth="2.5" />
          <circle cx="37" cy="49" r="2.6" fill="#38BDF8" />
          <circle cx="32" cy="35" r="2.3" fill="#1E293B" />
          <circle cx="42" cy="35" r="2.3" fill="#1E293B" />
          <circle cx="32.7" cy="34.2" r="0.8" fill="#FFFFFF" />
          <circle cx="42.7" cy="34.2" r="0.8" fill="#FFFFFF" />
          <circle cx="37" cy="40" r="2" fill="#451A03" />
        </svg>
      )}

      {id === 'suhail' && (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-md">
          <ellipse cx="38" cy="47" rx="19" ry="22" fill="#B45309" />
          <ellipse cx="38" cy="51" rx="12" ry="15" fill="#FEF3C7" />
          <ellipse cx="19" cy="48" rx="5.5" ry="13" transform="rotate(8 19 48)" fill="#92400E" />
          <ellipse cx="57" cy="48" rx="5.5" ry="13" transform="rotate(-8 57 48)" fill="#92400E" />
          <polygon points="22,25 16,12 29,21" fill="#92400E" />
          <polygon points="54,25 60,12 47,21" fill="#92400E" />
          <path d="M35,17 A5,5 0 1,0 42,17 A3.5,3.5 0 1,1 35,17 Z" fill="#FDE68A" />
          <circle cx="30" cy="32" r="7" fill="#FEF3C7" />
          <circle cx="46" cy="32" r="7" fill="#FEF3C7" />
          <circle cx="30" cy="32" r="3" fill="#0F172A" />
          <circle cx="46" cy="32" r="3" fill="#0F172A" />
          <circle cx="31" cy="31" r="1" fill="#FFFFFF" />
          <circle cx="47" cy="31" r="1" fill="#FFFFFF" />
          <polygon points="35,35 41,35 38,41" fill="#F59E0B" />
        </svg>
      )}

      {id === 'reem' && (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-md">
          <path d="M33,22 C28,13 24,8 20,5" fill="none" stroke="#92400E" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M43,22 C48,13 52,8 56,5" fill="none" stroke="#92400E" strokeWidth="2.4" strokeLinecap="round" />
          <ellipse cx="38" cy="54" rx="16" ry="13" fill="#D97706" />
          <path d="M32,48 L34,30 L42,30 L44,48 Z" fill="#F59E0B" />
          <path d="M31,43 Q38,47 45,43" fill="none" stroke="#34D399" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="38" cy="46" r="2.5" fill="#A7F3D0" />
          <ellipse cx="26" cy="26" rx="5" ry="2.5" transform="rotate(-24 26 26)" fill="#FBBF24" />
          <ellipse cx="50" cy="26" rx="5" ry="2.5" transform="rotate(24 50 26)" fill="#FBBF24" />
          <ellipse cx="38" cy="28" rx="11" ry="10" fill="#FDE68A" />
          <circle cx="33" cy="27" r="2.2" fill="#0F172A" />
          <circle cx="43" cy="27" r="2.2" fill="#0F172A" />
          <circle cx="33.7" cy="26.2" r="0.8" fill="#FFFFFF" />
          <circle cx="43.7" cy="26.2" r="0.8" fill="#FFFFFF" />
          <circle cx="38" cy="33" r="2" fill="#78350F" />
        </svg>
      )}

      {id === 'sidra' && (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-[0_4px_12px_rgba(251,146,60,0.45)]">
          <path d="M36,44 C18,34 8,20 14,14 C20,18 28,28 36,38 Z" fill="#FB923C" />
          <path d="M40,44 C58,34 68,20 62,14 C56,18 48,28 40,38 Z" fill="#FB923C" />
          <path d="M34,46 C18,42 12,32 18,28 C24,32 30,38 35,42 Z" fill="#FDE047" />
          <path d="M42,46 C58,42 64,32 58,28 C52,32 46,38 41,42 Z" fill="#FDE047" />
          <path d="M38,56 L30,70 L38,64 L46,70 Z" fill="#F97316" />
          <ellipse cx="38" cy="45" rx="11" ry="15" fill="#EA580C" />
          <ellipse cx="38" cy="46" rx="6.5" ry="10" fill="#FEF08A" />
          <circle cx="38" cy="26" r="9.5" fill="#F97316" />
          <polygon points="38,8 34,19 42,19" fill="#FDE047" />
          <circle cx="34" cy="25" r="2" fill="#0F172A" />
          <circle cx="42" cy="25" r="2" fill="#0F172A" />
          <circle cx="34.6" cy="24.4" r="0.7" fill="#FFFFFF" />
          <circle cx="42.6" cy="24.4" r="0.7" fill="#FFFFFF" />
          <polygon points="35,28 41,28 38,32" fill="#FDE047" />
        </svg>
      )}

      {id === 'taj' && (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-[0_4px_14px_rgba(252,211,77,0.55)]">
          <circle cx="38" cy="37" r="21" fill="#B45309" />
          <circle cx="38" cy="37" r="18" fill="#D97706" />
          <ellipse cx="38" cy="59" rx="15" ry="11" fill="#F59E0B" />
          <path d="M29,51 Q38,56 47,51" fill="none" stroke="#38BDF8" strokeWidth="3" />
          <polygon points="27,19 29,9 34,15 38,7 42,15 47,9 49,19" fill="#FDE047" stroke="#FEF9C3" strokeWidth="0.9" />
          <circle cx="38" cy="14" r="2" fill="#38BDF8" />
          <circle cx="38" cy="36" r="13" fill="#FDE68A" />
          <circle cx="33" cy="34" r="2.2" fill="#1E293B" />
          <circle cx="43" cy="34" r="2.2" fill="#1E293B" />
          <circle cx="33.7" cy="33.2" r="0.8" fill="#FFFFFF" />
          <circle cx="43.7" cy="33.2" r="0.8" fill="#FFFFFF" />
          <polygon points="35,38 41,38 38,42" fill="#92400E" />
          <path d="M35,44 Q38,46 41,44" fill="none" stroke="#92400E" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )}

      {/* === DESERT NIGHT HEROES === */}
      {id === 'badr' && (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-md">
          <path d="M47,57 C62,62 69,48 66,35" fill="none" stroke="#C7D2FE" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="66" cy="33" r="4" fill="#FDE68A" />
          <ellipse cx="36" cy="52" rx="14" ry="12" fill="#CBD5E1" />
          <ellipse cx="36" cy="54" rx="8" ry="8" fill="#F8FAFC" />
          <ellipse cx="26" cy="21" rx="5" ry="11" transform="rotate(-14 26 21)" fill="#94A3B8" />
          <ellipse cx="46" cy="21" rx="5" ry="11" transform="rotate(14 46 21)" fill="#94A3B8" />
          <ellipse cx="26" cy="22" rx="2.6" ry="7" transform="rotate(-14 26 22)" fill="#C7D2FE" />
          <ellipse cx="46" cy="22" rx="2.6" ry="7" transform="rotate(14 46 22)" fill="#C7D2FE" />
          <circle cx="36" cy="36" r="12.5" fill="#E2E8F0" />
          <path d="M27,45 Q36,50 45,45" fill="none" stroke="#6366F1" strokeWidth="2.5" />
          <circle cx="36" cy="48" r="2.2" fill="#FDE047" />
          <circle cx="31.5" cy="35" r="2.2" fill="#0F172A" />
          <circle cx="40.5" cy="35" r="2.2" fill="#0F172A" />
          <circle cx="32.2" cy="34.2" r="0.8" fill="#FFFFFF" />
          <circle cx="41.2" cy="34.2" r="0.8" fill="#FFFFFF" />
          <circle cx="36" cy="39" r="1.8" fill="#EC4899" />
          <ellipse cx="29" cy="65" rx="6" ry="2.6" fill="#94A3B8" />
          <ellipse cx="43" cy="65" rx="6" ry="2.6" fill="#94A3B8" />
        </svg>
      )}

      {id === 'najm' && (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-md">
          <path d="M16,52 C14,31 27,20 40,20 C54,20 63,31 60,52 Z" fill="#312E81" stroke="#818CF8" strokeWidth="1" />
          <polygon points="24,25 27,16 32,23" fill="#4338CA" />
          <polygon points="36,20 39,11 43,20" fill="#4338CA" />
          <polygon points="48,24 53,16 54,26" fill="#4338CA" />
          <circle cx="39" cy="18" r="1.6" fill="#FDE047" />
          <ellipse cx="38" cy="49" rx="16" ry="12" fill="#E2E8F0" />
          <circle cx="26" cy="35" r="4" fill="#CBD5E1" />
          <circle cx="50" cy="35" r="4" fill="#CBD5E1" />
          <circle cx="38" cy="44" r="11" fill="#F8FAFC" />
          <path d="M28,53 Q38,57 48,53" fill="none" stroke="#38BDF8" strokeWidth="2.5" />
          <circle cx="33.5" cy="42" r="2.2" fill="#0F172A" />
          <circle cx="42.5" cy="42" r="2.2" fill="#0F172A" />
          <circle cx="34.2" cy="41.2" r="0.8" fill="#FFFFFF" />
          <circle cx="43.2" cy="41.2" r="0.8" fill="#FFFFFF" />
          <circle cx="38" cy="46.5" r="2" fill="#1E293B" />
        </svg>
      )}

      {id === 'layla' && (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-md">
          <ellipse cx="38" cy="47" rx="19" ry="22" fill="#312E81" />
          <ellipse cx="38" cy="51" rx="12" ry="15" fill="#E0E7FF" />
          <ellipse cx="19" cy="48" rx="5.5" ry="13" transform="rotate(8 19 48)" fill="#1E1B4B" />
          <ellipse cx="57" cy="48" rx="5.5" ry="13" transform="rotate(-8 57 48)" fill="#1E1B4B" />
          <polygon points="22,25 16,12 29,21" fill="#4338CA" />
          <polygon points="54,25 60,12 47,21" fill="#4338CA" />
          <path d="M35,17 A5,5 0 1,0 42,17 A3.5,3.5 0 1,1 35,17 Z" fill="#FDE047" />
          <circle cx="30" cy="32" r="7" fill="#E0E7FF" />
          <circle cx="46" cy="32" r="7" fill="#E0E7FF" />
          <circle cx="30" cy="32" r="3" fill="#0F172A" />
          <circle cx="46" cy="32" r="3" fill="#0F172A" />
          <circle cx="31" cy="31" r="1.1" fill="#FDE047" />
          <circle cx="47" cy="31" r="1.1" fill="#FDE047" />
          <polygon points="35,35 41,35 38,41" fill="#FBBF24" />
        </svg>
      )}

      {id === 'maha' && (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-md">
          <path d="M33,22 C29,11 25,6 22,3" fill="none" stroke="#334155" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M43,22 C47,11 51,6 54,3" fill="none" stroke="#334155" strokeWidth="2.6" strokeLinecap="round" />
          <ellipse cx="38" cy="54" rx="16" ry="13" fill="#E2E8F0" />
          <path d="M32,48 L34,30 L42,30 L44,48 Z" fill="#F8FAFC" />
          <path d="M31,43 Q38,47 45,43" fill="none" stroke="#6EE7B7" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="38" cy="46" r="2.5" fill="#FDE047" />
          <ellipse cx="26" cy="26" rx="5" ry="2.5" transform="rotate(-24 26 26)" fill="#CBD5E1" />
          <ellipse cx="50" cy="26" rx="5" ry="2.5" transform="rotate(24 50 26)" fill="#CBD5E1" />
          <ellipse cx="38" cy="28" rx="11" ry="10" fill="#FFFFFF" />
          <path d="M31,24 L33,31 M45,24 L43,31" stroke="#334155" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="33" cy="27" r="2.1" fill="#0F172A" />
          <circle cx="43" cy="27" r="2.1" fill="#0F172A" />
          <circle cx="33.7" cy="26.2" r="0.8" fill="#FFFFFF" />
          <circle cx="43.7" cy="26.2" r="0.8" fill="#FFFFFF" />
          <circle cx="38" cy="33" r="2" fill="#1E293B" />
        </svg>
      )}

      {id === 'suha' && (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-[0_4px_12px_rgba(167,139,250,0.48)]">
          <path d="M36,44 C18,34 8,20 14,14 C20,18 28,28 36,38 Z" fill="#6366F1" />
          <path d="M40,44 C58,34 68,20 62,14 C56,18 48,28 40,38 Z" fill="#6366F1" />
          <path d="M34,46 C18,42 12,32 18,28 C24,32 30,38 35,42 Z" fill="#C4B5FD" />
          <path d="M42,46 C58,42 64,32 58,28 C52,32 46,38 41,42 Z" fill="#C4B5FD" />
          <path d="M38,56 L30,70 L38,64 L46,70 Z" fill="#4F46E5" />
          <ellipse cx="38" cy="45" rx="11" ry="15" fill="#4338CA" />
          <ellipse cx="38" cy="46" rx="6.5" ry="10" fill="#E0E7FF" />
          <circle cx="38" cy="26" r="9.5" fill="#4F46E5" />
          <polygon points="38,8 34,19 42,19" fill="#FDE047" />
          <circle cx="34" cy="25" r="2" fill="#0F172A" />
          <circle cx="42" cy="25" r="2" fill="#0F172A" />
          <circle cx="34.6" cy="24.4" r="0.8" fill="#FDE047" />
          <circle cx="42.6" cy="24.4" r="0.8" fill="#FDE047" />
          <polygon points="35,28 41,28 38,32" fill="#FBBF24" />
        </svg>
      )}

      {id === 'qaswar' && (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-[0_4px_14px_rgba(250,204,21,0.55)]">
          <circle cx="24" cy="25" r="5.5" fill="#475569" />
          <circle cx="52" cy="25" r="5.5" fill="#475569" />
          <circle cx="24" cy="25" r="2.8" fill="#C4B5FD" />
          <circle cx="52" cy="25" r="2.8" fill="#C4B5FD" />
          <ellipse cx="38" cy="58" rx="17" ry="12" fill="#64748B" />
          <path d="M27,50 Q38,56 49,50" fill="none" stroke="#4F46E5" strokeWidth="3.2" />
          <circle cx="38" cy="53" r="2.6" fill="#FDE047" />
          <circle cx="38" cy="37" r="14.5" fill="#94A3B8" stroke="#E2E8F0" strokeWidth="1" />
          <circle cx="30" cy="34" r="1.4" fill="#334155" />
          <circle cx="46" cy="34" r="1.4" fill="#334155" />
          <circle cx="31" cy="43" r="1.5" fill="#334155" />
          <circle cx="45" cy="43" r="1.5" fill="#334155" />
          <polygon points="27,20 29,9 34,15 38,7 42,15 47,9 49,20" fill="#FDE047" stroke="#FEF9C3" strokeWidth="0.9" />
          <circle cx="38" cy="14" r="2.3" fill="#6366F1" />
          <circle cx="32.5" cy="35" r="2.2" fill="#0F172A" />
          <circle cx="43.5" cy="35" r="2.2" fill="#0F172A" />
          <circle cx="33.2" cy="34.2" r="0.9" fill="#FDE047" />
          <circle cx="44.2" cy="34.2" r="0.9" fill="#FDE047" />
          <polygon points="35.5,39 40.5,39 38,42" fill="#1E293B" />
          <path d="M35,44 Q38,46 41,44" fill="none" stroke="#1E293B" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )}

      <IceExtraPortraits id={id} size={size} />
      <DesertExtraPortraits id={id} size={size} />
    </div>
  );
};
