import React from 'react';
import { HeroCharacterId } from '../../data/characters';

export const DesertExtraPortraits: React.FC<{ id: HeroCharacterId; size: number }> = ({
  id,
  size,
}) => {
  switch (id) {
    /* === 10 EXTRA DESERT DAY HEROES === */
    case 'jerboa_qafiz':
      return (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-md">
          <path d="M47,57 C62,62 69,48 66,35" fill="none" stroke="#D97706" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="66" cy="33" r="4" fill="#FEF3C7" />
          <ellipse cx="36" cy="52" rx="14" ry="12" fill="#FBBF24" />
          <ellipse cx="36" cy="54" rx="8" ry="8" fill="#FFFBEB" />
          <ellipse cx="26" cy="21" rx="5" ry="11" transform="rotate(-14 26 21)" fill="#F59E0B" />
          <ellipse cx="46" cy="21" rx="5" ry="11" transform="rotate(14 46 21)" fill="#F59E0B" />
          <ellipse cx="26" cy="22" rx="2.6" ry="7" transform="rotate(-14 26 22)" fill="#FDE68A" />
          <ellipse cx="46" cy="22" rx="2.6" ry="7" transform="rotate(14 46 22)" fill="#FDE68A" />
          <circle cx="36" cy="36" r="12.5" fill="#FCD34D" />
          <circle cx="31.5" cy="35" r="2.2" fill="#0F172A" />
          <circle cx="40.5" cy="35" r="2.2" fill="#0F172A" />
          <circle cx="32.2" cy="34.2" r="0.8" fill="#FFFFFF" />
          <circle cx="41.2" cy="34.2" r="0.8" fill="#FFFFFF" />
          <circle cx="36" cy="39" r="1.8" fill="#EC4899" />
          <ellipse cx="29" cy="65" rx="6" ry="2.6" fill="#D97706" />
          <ellipse cx="43" cy="65" rx="6" ry="2.6" fill="#D97706" />
        </svg>
      );

    case 'meerkat_rashid':
      return (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-md">
          <ellipse cx="38" cy="52" rx="12" ry="16" fill="#F59E0B" />
          <ellipse cx="38" cy="54" rx="7" ry="12" fill="#FEF3C7" />
          {/* Desert Bandana */}
          <path d="M27,42 Q38,47 49,42 L47,47 Q38,51 29,47 Z" fill="#E11D48" />
          <circle cx="26" cy="29" r="3.5" fill="#92400E" />
          <circle cx="50" cy="29" r="3.5" fill="#92400E" />
          <circle cx="38" cy="30" r="11.5" fill="#FDE68A" />
          {/* Dark Eye Patches */}
          <ellipse cx="33" cy="29" rx="3.8" ry="3.2" fill="#78350F" />
          <ellipse cx="43" cy="29" rx="3.8" ry="3.2" fill="#78350F" />
          <circle cx="33" cy="29" r="1.8" fill="#0F172A" />
          <circle cx="43" cy="29" r="1.8" fill="#0F172A" />
          <circle cx="33.5" cy="28.3" r="0.7" fill="#FFFFFF" />
          <circle cx="43.5" cy="28.3" r="0.7" fill="#FFFFFF" />
          <circle cx="38" cy="34" r="1.8" fill="#451A03" />
        </svg>
      );

    case 'turtle_dana':
      return (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-md">
          <ellipse cx="26" cy="59" rx="6" ry="4" fill="#65A30D" />
          <ellipse cx="50" cy="59" rx="6" ry="4" fill="#65A30D" />
          {/* Golden Mosaic Shell */}
          <path d="M18,55 C18,27 58,27 58,55 Z" fill="#D97706" stroke="#FDE68A" strokeWidth="1.5" />
          <polygon points="38,31 30,42 46,42" fill="#F59E0B" />
          <ellipse cx="38" cy="55" rx="22" ry="4.5" fill="#FEF3C7" />
          {/* Happy Head */}
          <circle cx="20" cy="40" r="9.5" fill="#84CC16" />
          <circle cx="17.5" cy="38" r="2" fill="#0F172A" />
          <circle cx="18.2" cy="37.3" r="0.7" fill="#FFFFFF" />
          <ellipse cx="19" cy="42.5" rx="2.2" ry="1.2" fill="#FDA4AF" fillOpacity="0.75" />
        </svg>
      );

    case 'ibex_wael':
      return (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-md">
          {/* Sweeping Ridged Horns */}
          <path d="M31,24 C22,14 14,14 10,23" fill="none" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
          <path d="M45,24 C54,14 62,14 66,23" fill="none" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="38" cy="54" rx="16" ry="13" fill="#B45309" />
          <path d="M27,46 Q38,52 49,46" fill="none" stroke="#14B8A6" strokeWidth="3.2" />
          <circle cx="38" cy="50" r="2.6" fill="#5EEAD4" />
          <ellipse cx="38" cy="32" rx="11" ry="12" fill="#D97706" />
          {/* Beard Tuft */}
          <polygon points="35,42 41,42 38,49" fill="#451A03" />
          <circle cx="33" cy="30" r="2.1" fill="#0F172A" />
          <circle cx="43" cy="30" r="2.1" fill="#0F172A" />
          <circle cx="33.7" cy="29.2" r="0.8" fill="#FFFFFF" />
          <circle cx="43.7" cy="29.2" r="0.8" fill="#FFFFFF" />
        </svg>
      );

    case 'hoopoe_basim':
      return (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-md">
          {/* Striped Wings */}
          <ellipse cx="20" cy="48" rx="6" ry="12" transform="rotate(18 20 48)" fill="#1E293B" />
          <ellipse cx="56" cy="48" rx="6" ry="12" transform="rotate(-18 56 48)" fill="#1E293B" />
          <line x1="17" y1="45" x2="23" y2="45" stroke="#FFFFFF" strokeWidth="2.5" />
          <line x1="53" y1="45" x2="59" y2="45" stroke="#FFFFFF" strokeWidth="2.5" />
          <ellipse cx="38" cy="49" rx="15" ry="16" fill="#FDBA74" />
          {/* Feathered Fan Crest */}
          <polygon points="27,24 22,10 31,20" fill="#EA580C" />
          <polygon points="34,21 34,6 39,20" fill="#EA580C" />
          <polygon points="41,21 46,8 47,22" fill="#EA580C" />
          <circle cx="22" cy="10" r="1.8" fill="#0F172A" />
          <circle cx="34" cy="6" r="1.8" fill="#0F172A" />
          <circle cx="46" cy="8" r="1.8" fill="#0F172A" />
          <circle cx="38" cy="30" r="10.5" fill="#FB923C" />
          <circle cx="33.5" cy="29" r="2.1" fill="#0F172A" />
          <circle cx="42.5" cy="29" r="2.1" fill="#0F172A" />
          <polygon points="36,32 40,32 38,41" fill="#1E293B" />
        </svg>
      );

    case 'hawk_saqr':
      return (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-md">
          <path d="M36,44 C17,34 7,19 14,13 C20,18 28,28 36,38 Z" fill="#B45309" />
          <path d="M40,44 C59,34 69,19 62,13 C56,18 48,28 40,38 Z" fill="#B45309" />
          <ellipse cx="38" cy="48" rx="13" ry="16" fill="#D97706" />
          <ellipse cx="38" cy="49" rx="8" ry="11" fill="#FEF3C7" />
          <circle cx="38" cy="27" r="10.5" fill="#F59E0B" />
          <circle cx="38" cy="20" r="2.5" fill="#FDE047" />
          <circle cx="33" cy="27" r="2.2" fill="#0F172A" />
          <circle cx="43" cy="27" r="2.2" fill="#0F172A" />
          <circle cx="33.6" cy="26.3" r="0.8" fill="#FFFFFF" />
          <circle cx="43.6" cy="26.3" r="0.8" fill="#FFFFFF" />
          <polygon points="35,30 41,30 38,36" fill="#451A03" />
        </svg>
      );

    case 'oryx_aseel':
      return (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-md">
          {/* Long Straight Spear Horns */}
          <line x1="33" y1="22" x2="22" y2="3" stroke="#1E293B" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="43" y1="22" x2="54" y2="3" stroke="#1E293B" strokeWidth="2.6" strokeLinecap="round" />
          <ellipse cx="38" cy="54" rx="16" ry="13" fill="#FFFBEB" stroke="#FDE68A" strokeWidth="1" />
          <path d="M32,48 L34,30 L42,30 L44,48 Z" fill="#FFFFFF" />
          <path d="M31,43 Q38,47 45,43" fill="none" stroke="#F59E0B" strokeWidth="3.2" />
          <ellipse cx="38" cy="28" rx="11" ry="10" fill="#FFFFFF" />
          <path d="M31,24 L33,31 M45,24 L43,31" stroke="#451A03" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="33" cy="27" r="2.1" fill="#0F172A" />
          <circle cx="43" cy="27" r="2.1" fill="#0F172A" />
          <circle cx="38" cy="33" r="2" fill="#78350F" />
        </svg>
      );

    case 'cheetah_barq':
      return (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-md">
          <circle cx="25" cy="24" r="5" fill="#F59E0B" />
          <circle cx="51" cy="24" r="5" fill="#F59E0B" />
          <ellipse cx="38" cy="57" rx="16" ry="12" fill="#FBBF24" />
          <path d="M27,48 Q38,54 49,48" fill="none" stroke="#DC2626" strokeWidth="3.2" />
          <circle cx="38" cy="36" r="14" fill="#FCD34D" />
          {/* Cheetah Spots & Tear Stripes */}
          <circle cx="29" cy="31" r="1.5" fill="#451A03" />
          <circle cx="47" cy="31" r="1.5" fill="#451A03" />
          <path d="M32,37 L34,42 M44,37 L42,42" stroke="#451A03" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="32.5" cy="34" r="2.2" fill="#0F172A" />
          <circle cx="43.5" cy="34" r="2.2" fill="#0F172A" />
          <circle cx="33.2" cy="33.2" r="0.8" fill="#FFFFFF" />
          <circle cx="44.2" cy="33.2" r="0.8" fill="#FFFFFF" />
          <polygon points="36,39 40,39 38,42" fill="#1E293B" />
        </svg>
      );

    case 'stallion_rih':
      return (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-md">
          {/* Flowing Golden-Chestnut Mane */}
          <path d="M26,22 C16,28 17,44 24,52 L28,45 Z" fill="#78350F" />
          <polygon points="29,21 26,10 35,17" fill="#B45309" />
          <polygon points="47,21 50,10 41,17" fill="#B45309" />
          <ellipse cx="38" cy="56" rx="16" ry="12" fill="#D97706" />
          <path d="M28,47 Q38,53 48,47" fill="none" stroke="#FDE047" strokeWidth="3" />
          <circle cx="38" cy="50" r="2.5" fill="#38BDF8" />
          <ellipse cx="38" cy="32" rx="11.5" ry="14" fill="#F59E0B" />
          {/* White Blaze on Forehead */}
          <polygon points="36,21 40,21 39,34 37,34" fill="#FFFBEB" />
          <circle cx="32.5" cy="29" r="2.1" fill="#0F172A" />
          <circle cx="43.5" cy="29" r="2.1" fill="#0F172A" />
          <circle cx="33.2" cy="28.2" r="0.8" fill="#FFFFFF" />
          <circle cx="44.2" cy="28.2" r="0.8" fill="#FFFFFF" />
          <ellipse cx="38" cy="40" rx="6" ry="4" fill="#B45309" />
        </svg>
      );

    case 'sphinx_shams':
      return (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-[0_4px_14px_rgba(250,204,21,0.55)]">
          {/* Golden Solar Wings */}
          <path d="M35,47 C16,37 8,21 15,15 C22,20 29,30 35,40 Z" fill="#FDE047" stroke="#F59E0B" strokeWidth="1" />
          <path d="M41,47 C60,37 68,21 61,15 C54,20 47,30 41,40 Z" fill="#FDE047" stroke="#F59E0B" strokeWidth="1" />
          {/* Royal Headdress / Collar */}
          <path d="M23,38 L38,58 L53,38 L48,22 L28,22 Z" fill="#1D4ED8" stroke="#FDE047" strokeWidth="1.2" />
          <circle cx="38" cy="31" r="12" fill="#FBBF24" />
          {/* Sun Disc Crown */}
          <circle cx="38" cy="14" r="5" fill="#FACC15" stroke="#FEF9C3" strokeWidth="1.2" />
          <circle cx="33" cy="30" r="2.2" fill="#0F172A" />
          <circle cx="43" cy="30" r="2.2" fill="#0F172A" />
          <circle cx="33.7" cy="29.2" r="0.8" fill="#FFFFFF" />
          <circle cx="43.7" cy="29.2" r="0.8" fill="#FFFFFF" />
          <path d="M35,36 Q38,38.5 41,36" fill="none" stroke="#78350F" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    /* === 10 EXTRA DESERT NIGHT HEROES === */
    case 'fennec_kawkab':
      return (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-[0_4px_10px_rgba(196,181,253,0.45)]">
          <path d="M50,56 C66,56 71,38 63,31 C57,26 51,37 48,50 Z" fill="#4338CA" stroke="#A5B4FC" strokeWidth="1" />
          <ellipse cx="37" cy="52" rx="16" ry="13" fill="#4F46E5" />
          <polygon points="22,32 14,8 31,24" fill="#6366F1" />
          <polygon points="43,30 53,8 54,32" fill="#6366F1" />
          <polygon points="23,29 17,14 29,25" fill="#FDE047" fillOpacity="0.7" />
          <polygon points="45,28 51,14 51,29" fill="#FDE047" fillOpacity="0.7" />
          <circle cx="37" cy="37" r="13" fill="#818CF8" />
          <circle cx="32" cy="35" r="2.3" fill="#0F172A" />
          <circle cx="42" cy="35" r="2.3" fill="#0F172A" />
          <circle cx="32.7" cy="34.2" r="0.8" fill="#FDE047" />
          <circle cx="42.7" cy="34.2" r="0.8" fill="#FDE047" />
          <circle cx="37" cy="40" r="2" fill="#1E1B4B" />
        </svg>
      );

    case 'cat_zafir':
      return (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-md">
          <path d="M50,56 Q65,54 63,39" fill="none" stroke="#64748B" strokeWidth="5.5" strokeLinecap="round" />
          <ellipse cx="38" cy="54" rx="15" ry="12" fill="#94A3B8" />
          <polygon points="23,28 19,14 31,22" fill="#64748B" />
          <polygon points="53,28 57,14 45,22" fill="#64748B" />
          <circle cx="38" cy="34" r="13.5" fill="#CBD5E1" />
          <path d="M27,45 Q38,50 49,45" fill="none" stroke="#3B82F6" strokeWidth="3" />
          <circle cx="38" cy="48.5" r="2.6" fill="#FDE047" />
          <circle cx="32.5" cy="33" r="2.3" fill="#0284C7" />
          <circle cx="43.5" cy="33" r="2.3" fill="#0284C7" />
          <circle cx="33.2" cy="32.2" r="0.8" fill="#FFFFFF" />
          <circle cx="44.2" cy="32.2" r="0.8" fill="#FFFFFF" />
          <polygon points="36,37 40,37 38,40" fill="#FB7185" />
        </svg>
      );

    case 'hare_ghazal':
      return (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-md">
          <ellipse cx="29" cy="17" rx="4.2" ry="14" transform="rotate(-12 29 17)" fill="#CBD5E1" />
          <ellipse cx="47" cy="17" rx="4.2" ry="14" transform="rotate(12 47 17)" fill="#CBD5E1" />
          <ellipse cx="29" cy="18" rx="2" ry="9" transform="rotate(-12 29 18)" fill="#818CF8" />
          <ellipse cx="47" cy="18" rx="2" ry="9" transform="rotate(12 47 18)" fill="#818CF8" />
          <ellipse cx="38" cy="53" rx="14" ry="12" fill="#E2E8F0" />
          <circle cx="38" cy="36" r="12.5" fill="#F8FAFC" />
          <path d="M27,46 Q38,51 49,46" fill="none" stroke="#6366F1" strokeWidth="2.8" />
          <circle cx="33" cy="34" r="2.2" fill="#0F172A" />
          <circle cx="43" cy="34" r="2.2" fill="#0F172A" />
          <circle cx="33.7" cy="33.2" r="0.8" fill="#FDE047" />
          <circle cx="43.7" cy="33.2" r="0.8" fill="#FDE047" />
          <polygon points="36,38 40,38 38,41" fill="#F472B6" />
        </svg>
      );

    case 'bat_tayar':
      return (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-md">
          {/* Amethyst Bat Cape Wings */}
          <path d="M35,44 L10,26 L16,46 L26,43 L34,50 Z" fill="#4C1D95" stroke="#A78BFA" strokeWidth="1" />
          <path d="M41,44 L66,26 L60,46 L50,43 L42,50 Z" fill="#4C1D95" stroke="#A78BFA" strokeWidth="1" />
          <ellipse cx="38" cy="49" rx="12" ry="14" fill="#312E81" />
          <polygon points="28,26 24,13 34,22" fill="#4338CA" />
          <polygon points="48,26 52,13 42,22" fill="#4338CA" />
          <circle cx="38" cy="31" r="10.5" fill="#4338CA" />
          <circle cx="33.5" cy="30" r="2.2" fill="#FDE047" />
          <circle cx="42.5" cy="30" r="2.2" fill="#FDE047" />
          <circle cx="34" cy="29.4" r="0.7" fill="#FFFFFF" />
          <circle cx="43" cy="29.4" r="0.7" fill="#FFFFFF" />
          <path d="M35,35 Q38,37.5 41,35" fill="none" stroke="#E0E7FF" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'fox_qutayba':
      return (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-[0_4px_12px_rgba(129,140,248,0.5)]">
          {/* Twin Star Tails */}
          <path d="M49,56 C66,56 71,41 64,34 C59,30 52,39 48,50 Z" fill="#312E81" />
          <path d="M27,56 C10,56 5,41 12,34 C17,30 24,39 28,50 Z" fill="#312E81" />
          <circle cx="64" cy="35" r="3.5" fill="#FDE047" />
          <circle cx="12" cy="35" r="3.5" fill="#FDE047" />
          <ellipse cx="38" cy="52" rx="14" ry="12" fill="#4338CA" />
          <polygon points="25,31 20,13 34,24" fill="#312E81" />
          <polygon points="51,31 56,13 42,24" fill="#312E81" />
          <circle cx="38" cy="36" r="13" fill="#4F46E5" />
          <circle cx="33" cy="35" r="2.2" fill="#FDE047" />
          <circle cx="43" cy="35" r="2.2" fill="#FDE047" />
          <circle cx="38" cy="40" r="2" fill="#0F172A" />
        </svg>
      );

    case 'caracal_wafi':
      return (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-md">
          <ellipse cx="38" cy="54" rx="15" ry="13" fill="#475569" />
          <polygon points="23,28 17,9 32,22" fill="#64748B" />
          <polygon points="53,28 59,9 44,22" fill="#64748B" />
          {/* Caracal Long Black Ear Plumes */}
          <path d="M17,9 L12,3" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M59,9 L64,3" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="38" cy="35" r="13.5" fill="#94A3B8" />
          <path d="M27,47 Q38,52 49,47" fill="none" stroke="#EC4899" strokeWidth="3" />
          <path d="M35,49 A3.5,3.5 0 1,0 41,49 A2.4,2.4 0 1,1 35,49 Z" fill="#FDE047" />
          <circle cx="32.5" cy="34" r="2.2" fill="#0F172A" />
          <circle cx="43.5" cy="34" r="2.2" fill="#0F172A" />
          <circle cx="33.2" cy="33.2" r="0.8" fill="#FDE047" />
          <circle cx="44.2" cy="33.2" r="0.8" fill="#FDE047" />
          <polygon points="36,38 40,38 38,41" fill="#1E293B" />
        </svg>
      );

    case 'ibis_hilali':
      return (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-md">
          <path d="M36,46 C18,36 10,22 16,16 C22,20 28,30 36,40 Z" fill="#BAE6FD" />
          <path d="M40,46 C58,36 66,22 60,16 C54,20 48,30 40,40 Z" fill="#BAE6FD" />
          <ellipse cx="38" cy="52" rx="14" ry="12" fill="#F8FAFC" />
          <path d="M38,48 C34,34 33,22 40,19" fill="none" stroke="#FFFFFF" strokeWidth="6.5" strokeLinecap="round" />
          <circle cx="42" cy="20" r="6" fill="#E0F2FE" />
          {/* Curved Golden Crescent Beak */}
          <path d="M46,19 Q57,21 59,28" fill="none" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />
          <circle cx="43" cy="19.5" r="1.7" fill="#0F172A" />
        </svg>
      );

    case 'mare_qamra':
      return (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-[0_4px_12px_rgba(165,180,252,0.5)]">
          <path d="M26,22 C16,28 17,44 24,52 L28,45 Z" fill="#312E81" />
          <circle cx="21" cy="34" r="1.3" fill="#FDE047" />
          <circle cx="20" cy="41" r="1.2" fill="#67E8F9" />
          <polygon points="29,21 26,10 35,17" fill="#4338CA" />
          <polygon points="47,21 50,10 41,17" fill="#4338CA" />
          <ellipse cx="38" cy="56" rx="16" ry="12" fill="#1E1B4B" />
          <path d="M28,47 Q38,53 48,47" fill="none" stroke="#A5B4FC" strokeWidth="3" />
          <ellipse cx="38" cy="32" rx="11.5" ry="14" fill="#3730A3" />
          <path d="M35,23 A3.8,3.8 0 1,0 41,23 A2.5,2.5 0 1,1 35,23 Z" fill="#FDE047" />
          <circle cx="32.5" cy="29" r="2.1" fill="#0F172A" />
          <circle cx="43.5" cy="29" r="2.1" fill="#0F172A" />
          <circle cx="33.2" cy="28.2" r="0.8" fill="#FDE047" />
          <circle cx="44.2" cy="28.2" r="0.8" fill="#FDE047" />
          <ellipse cx="38" cy="40" rx="6" ry="4" fill="#4F46E5" />
        </svg>
      );

    case 'falcon_shahab':
      return (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-[0_4px_12px_rgba(251,191,36,0.5)]">
          <path d="M36,44 C17,34 7,19 14,13 C20,18 28,28 36,38 Z" fill="#1E1B4B" stroke="#FBBF24" strokeWidth="1" />
          <path d="M40,44 C59,34 69,19 62,13 C56,18 48,28 40,38 Z" fill="#1E1B4B" stroke="#FBBF24" strokeWidth="1" />
          <ellipse cx="38" cy="48" rx="12" ry="15" fill="#312E81" />
          <ellipse cx="38" cy="49" rx="7" ry="10" fill="#FDE68A" />
          <circle cx="38" cy="27" r="10" fill="#1E1B4B" />
          <polygon points="38,9 34,19 42,19" fill="#FDE047" />
          <circle cx="33.5" cy="27" r="2.1" fill="#FDE047" />
          <circle cx="42.5" cy="27" r="2.1" fill="#FDE047" />
          <polygon points="35,30 41,30 38,36" fill="#F59E0B" />
        </svg>
      );

    case 'simurgh_thuraya':
      return (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-[0_4px_14px_rgba(253,224,71,0.55)]">
          {/* Pleiades Star Plumage */}
          <path d="M36,45 C15,34 6,18 13,11 C20,17 28,28 36,38 Z" fill="#6D28D9" stroke="#FDE047" strokeWidth="1" />
          <path d="M40,45 C61,34 70,18 63,11 C56,17 48,28 40,38 Z" fill="#6D28D9" stroke="#FDE047" strokeWidth="1" />
          <path d="M38,56 L28,71 L38,65 L48,71 Z" fill="#F59E0B" />
          <ellipse cx="38" cy="47" rx="11.5" ry="15" fill="#4C1D95" />
          <ellipse cx="38" cy="48" rx="6.5" ry="10" fill="#FDE68A" />
          {/* Star-Crowned Crest */}
          <polygon points="29,18 33,8 38,14 43,8 47,18" fill="#FDE047" />
          <circle cx="38" cy="26" r="10" fill="#5B21B6" />
          <circle cx="33.5" cy="25" r="2.1" fill="#FDE047" />
          <circle cx="42.5" cy="25" r="2.1" fill="#FDE047" />
          <circle cx="34" cy="24.4" r="0.7" fill="#FFFFFF" />
          <circle cx="43" cy="24.4" r="0.7" fill="#FFFFFF" />
          <polygon points="35,28 41,28 38,33" fill="#FBBF24" />
        </svg>
      );

    default:
      return null;
  }
};
