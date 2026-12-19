import React from 'react';
import { HeroCharacterId } from '../../data/characters';

export const IceExtraPortraits: React.FC<{ id: HeroCharacterId; size: number }> = ({
  id,
  size,
}) => {
  switch (id) {
    /* === 10 EXTRA ICE DAY HEROES === */
    case 'snow_bunny':
      return (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-md">
          <ellipse cx="29" cy="18" rx="4.5" ry="13" transform="rotate(-10 29 18)" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="1" />
          <ellipse cx="47" cy="18" rx="4.5" ry="13" transform="rotate(10 47 18)" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="1" />
          <ellipse cx="29" cy="19" rx="2.2" ry="8" transform="rotate(-10 29 19)" fill="#FBCFE8" />
          <ellipse cx="47" cy="19" rx="2.2" ry="8" transform="rotate(10 47 19)" fill="#FBCFE8" />
          <ellipse cx="38" cy="54" rx="15" ry="12" fill="#F8FAFC" />
          <circle cx="53" cy="56" r="5" fill="#FFFFFF" />
          <path d="M27,46 Q38,51 49,46" fill="none" stroke="#F472B6" strokeWidth="3" strokeLinecap="round" />
          <circle cx="38" cy="36" r="13" fill="#FFFFFF" />
          <circle cx="33" cy="35" r="2.2" fill="#0F172A" />
          <circle cx="43" cy="35" r="2.2" fill="#0F172A" />
          <circle cx="33.7" cy="34.2" r="0.8" fill="#FFFFFF" />
          <circle cx="43.7" cy="34.2" r="0.8" fill="#FFFFFF" />
          <ellipse cx="29" cy="39" rx="2.4" ry="1.3" fill="#FDA4AF" fillOpacity="0.7" />
          <ellipse cx="47" cy="39" rx="2.4" ry="1.3" fill="#FDA4AF" fillOpacity="0.7" />
          <polygon points="36,38 40,38 38,41" fill="#F472B6" />
        </svg>
      );

    case 'walrus_faris':
      return (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-md">
          <ellipse cx="38" cy="52" rx="20" ry="16" fill="#64748B" />
          <ellipse cx="38" cy="56" rx="13" ry="11" fill="#94A3B8" />
          <circle cx="38" cy="35" r="15" fill="#64748B" />
          {/* Cozy Blue Knit Beanie */}
          <path d="M25,27 Q38,14 51,27 Z" fill="#0284C7" />
          <circle cx="38" cy="15" r="3.5" fill="#E0F2FE" />
          <ellipse cx="38" cy="40" rx="10" ry="6" fill="#CBD5E1" />
          {/* Ivory Tusks */}
          <polygon points="31,43 34,43 32,53" fill="#FEF9C3" />
          <polygon points="42,43 45,43 44,53" fill="#FEF9C3" />
          <circle cx="32" cy="32" r="2.2" fill="#0F172A" />
          <circle cx="44" cy="32" r="2.2" fill="#0F172A" />
          <circle cx="32.7" cy="31.2" r="0.8" fill="#FFFFFF" />
          <circle cx="44.7" cy="31.2" r="0.8" fill="#FFFFFF" />
          <circle cx="38" cy="37" r="2.2" fill="#1E293B" />
          <path d="M25,39 L31,38 M25,42 L31,40 M51,39 L45,38 M51,42 L45,40" stroke="#F8FAFC" strokeWidth="1.1" />
        </svg>
      );

    case 'husky_rahal':
      return (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-md">
          <path d="M51,56 C66,55 70,39 62,32 C56,28 50,39 48,51 Z" fill="#64748B" />
          <ellipse cx="37" cy="54" rx="16" ry="13" fill="#E2E8F0" />
          <polygon points="24,29 19,11 33,22" fill="#475569" />
          <polygon points="43,29 50,11 52,29" fill="#475569" />
          <polygon points="25,27 21,16 31,23" fill="#CBD5E1" />
          <polygon points="44,27 48,16 49,27" fill="#CBD5E1" />
          <circle cx="37" cy="35" r="14" fill="#475569" />
          <path d="M25,36 C25,26 32,26 37,31 C42,26 49,26 49,36 C49,44 43,48 37,48 C31,48 25,44 25,36 Z" fill="#FFFFFF" />
          <path d="M26,46 Q37,51 48,46" fill="none" stroke="#EF4444" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="32" cy="34" r="2.3" fill="#0EA5E9" />
          <circle cx="42" cy="34" r="2.3" fill="#0EA5E9" />
          <circle cx="32.7" cy="33.2" r="0.8" fill="#FFFFFF" />
          <circle cx="42.7" cy="33.2" r="0.8" fill="#FFFFFF" />
          <circle cx="37" cy="39" r="2.1" fill="#0F172A" />
        </svg>
      );

    case 'ermine_loaloa':
      return (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-md">
          <path d="M48,58 C64,58 69,43 63,34" fill="none" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
          <circle cx="63" cy="33" r="3.5" fill="#0F172A" />
          <ellipse cx="36" cy="51" rx="11" ry="15" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
          <circle cx="29" cy="21" r="4.5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="0.9" />
          <circle cx="43" cy="21" r="4.5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="0.9" />
          <circle cx="29" cy="21" r="2.2" fill="#99F6E4" />
          <circle cx="43" cy="21" r="2.2" fill="#99F6E4" />
          <circle cx="36" cy="30" r="11" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
          <path d="M27,40 Q36,44 45,40" fill="none" stroke="#14B8A6" strokeWidth="3" strokeLinecap="round" />
          <circle cx="36" cy="42.5" r="2.3" fill="#5EEAD4" />
          <circle cx="32" cy="29" r="2.1" fill="#0F172A" />
          <circle cx="40" cy="29" r="2.1" fill="#0F172A" />
          <circle cx="32.6" cy="28.3" r="0.7" fill="#FFFFFF" />
          <circle cx="40.6" cy="28.3" r="0.7" fill="#FFFFFF" />
          <circle cx="36" cy="33" r="1.7" fill="#FB7185" />
        </svg>
      );

    case 'puffin_bareq':
      return (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-md">
          <ellipse cx="38" cy="46" rx="18" ry="21" fill="#0F172A" />
          <ellipse cx="38" cy="49" rx="12" ry="16" fill="#FFFFFF" />
          <ellipse cx="20" cy="47" rx="5" ry="11" transform="rotate(14 20 47)" fill="#1E293B" />
          <ellipse cx="56" cy="47" rx="5" ry="11" transform="rotate(-14 56 47)" fill="#1E293B" />
          <ellipse cx="38" cy="27" rx="12" ry="10" fill="#F8FAFC" />
          {/* Frost Goggles */}
          <rect x="25" y="21" width="11" height="7" rx="3" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.4" />
          <rect x="40" y="21" width="11" height="7" rx="3" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.4" />
          <line x1="36" y1="24" x2="40" y2="24" stroke="#0284C7" strokeWidth="2" />
          <polygon points="33,30 43,30 38,37" fill="#F97316" />
          <polygon points="35,30 41,30 38,33" fill="#FACC15" />
          <ellipse cx="31" cy="68" rx="5.5" ry="2.8" fill="#F97316" />
          <ellipse cx="45" cy="68" rx="5.5" ry="2.8" fill="#F97316" />
        </svg>
      );

    case 'lynx_wameed':
      return (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-md">
          <ellipse cx="38" cy="54" rx="16" ry="13" fill="#E2E8F0" />
          <polygon points="23,28 18,10 31,22" fill="#CBD5E1" />
          <polygon points="53,28 58,10 45,22" fill="#CBD5E1" />
          <line x1="18" y1="10" x2="16" y2="5" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="58" y1="10" x2="60" y2="5" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="38" cy="35" r="14" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
          {/* Cheek Ruff */}
          <polygon points="22,36 27,42 25,33" fill="#E2E8F0" />
          <polygon points="54,36 49,42 51,33" fill="#E2E8F0" />
          <path d="M27,47 Q38,52 49,47" fill="none" stroke="#06B6D4" strokeWidth="3" />
          <polygon points="38,47 35,51 38,55 41,51" fill="#67E8F9" />
          <circle cx="32.5" cy="34" r="2.3" fill="#06B6D4" />
          <circle cx="43.5" cy="34" r="2.3" fill="#06B6D4" />
          <circle cx="33.2" cy="33.2" r="0.9" fill="#FFFFFF" />
          <circle cx="44.2" cy="33.2" r="0.9" fill="#FFFFFF" />
          <polygon points="36,38 40,38 38,41" fill="#FB7185" />
        </svg>
      );

    case 'otter_murjan':
      return (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-md">
          <ellipse cx="38" cy="52" rx="16" ry="15" fill="#78350F" />
          <ellipse cx="38" cy="54" rx="10" ry="11" fill="#FDE68A" />
          <circle cx="24" cy="24" r="4.5" fill="#78350F" />
          <circle cx="52" cy="24" r="4.5" fill="#78350F" />
          <circle cx="38" cy="32" r="13" fill="#92400E" />
          <ellipse cx="38" cy="36" rx="9" ry="7" fill="#FEF3C7" />
          {/* Glowing Pearl Held in Paws */}
          <circle cx="38" cy="52" r="6" fill="#67E8F9" stroke="#E0F2FE" strokeWidth="1.5" />
          <circle cx="29" cy="52" r="4" fill="#78350F" />
          <circle cx="47" cy="52" r="4" fill="#78350F" />
          <circle cx="33" cy="30" r="2.2" fill="#0F172A" />
          <circle cx="43" cy="30" r="2.2" fill="#0F172A" />
          <circle cx="33.7" cy="29.2" r="0.8" fill="#FFFFFF" />
          <circle cx="43.7" cy="29.2" r="0.8" fill="#FFFFFF" />
          <ellipse cx="38" cy="35" rx="2.4" ry="1.8" fill="#1E293B" />
        </svg>
      );

    case 'narwhal_safi':
      return (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-[0_4px_12px_rgba(253,224,71,0.45)]">
          {/* Spiral Golden Horn */}
          <polygon points="36,24 40,24 38,3" fill="#FDE047" stroke="#F59E0B" strokeWidth="0.9" />
          <line x1="37" y1="18" x2="39.5" y2="16" stroke="#F59E0B" strokeWidth="1" />
          <line x1="37.3" y1="12" x2="39.2" y2="10.5" stroke="#F59E0B" strokeWidth="1" />
          {/* Body */}
          <ellipse cx="38" cy="44" rx="19" ry="18" fill="#7DD3FC" />
          <ellipse cx="38" cy="50" rx="13" ry="11" fill="#F0F9FF" />
          {/* Flippers */}
          <ellipse cx="18" cy="48" rx="6" ry="3.5" transform="rotate(-20 18 48)" fill="#38BDF8" />
          <ellipse cx="58" cy="48" rx="6" ry="3.5" transform="rotate(20 58 48)" fill="#38BDF8" />
          <circle cx="31" cy="39" r="2.3" fill="#0F172A" />
          <circle cx="45" cy="39" r="2.3" fill="#0F172A" />
          <circle cx="31.7" cy="38.2" r="0.8" fill="#FFFFFF" />
          <circle cx="45.7" cy="38.2" r="0.8" fill="#FFFFFF" />
          <ellipse cx="27" cy="43" rx="2.4" ry="1.3" fill="#FDA4AF" fillOpacity="0.65" />
          <ellipse cx="49" cy="43" rx="2.4" ry="1.3" fill="#FDA4AF" fillOpacity="0.65" />
          <path d="M35,44 Q38,47 41,44" fill="none" stroke="#0369A1" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'moose_raed':
      return (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-md">
          {/* Broad Palmated Antlers */}
          <path d="M29,24 C19,19 11,14 13,8 C16,11 19,11 21,8 C23,11 26,12 28,10 L31,21 Z" fill="#FDE68A" stroke="#D97706" strokeWidth="1" />
          <path d="M47,24 C57,19 65,14 63,8 C60,11 57,11 55,8 C53,11 50,12 48,10 L45,21 Z" fill="#FDE68A" stroke="#D97706" strokeWidth="1" />
          <ellipse cx="38" cy="56" rx="17" ry="12" fill="#78350F" />
          <path d="M25,48 Q38,56 51,48" fill="none" stroke="#10B981" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="38" cy="34" rx="12" ry="14" fill="#92400E" />
          <ellipse cx="38" cy="41" rx="11" ry="7" fill="#B45309" />
          <circle cx="33" cy="30" r="2.2" fill="#0F172A" />
          <circle cx="43" cy="30" r="2.2" fill="#0F172A" />
          <circle cx="33.7" cy="29.2" r="0.8" fill="#FFFFFF" />
          <circle cx="43.7" cy="29.2" r="0.8" fill="#FFFFFF" />
          <circle cx="34" cy="41" r="1.4" fill="#451A03" />
          <circle cx="42" cy="41" r="1.4" fill="#451A03" />
        </svg>
      );

    case 'yeti_jawwad':
      return (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-[0_4px_14px_rgba(125,211,252,0.55)]">
          {/* Fluffy Yeti Silhouette */}
          <ellipse cx="38" cy="49" rx="22" ry="20" fill="#E0F2FE" stroke="#BAE6FD" strokeWidth="1.2" />
          <circle cx="38" cy="30" r="15" fill="#F8FAFC" />
          {/* Little Curved Glacial Horns */}
          <path d="M26,21 C20,16 19,10 23,7 C25,11 26,15 30,18 Z" fill="#38BDF8" />
          <path d="M50,21 C56,16 57,10 53,7 C51,11 50,15 46,18 Z" fill="#38BDF8" />
          {/* Ice Crystal Crown */}
          <polygon points="31,17 34,9 38,14 42,9 45,17" fill="#FDE047" />
          {/* Friendly Face */}
          <ellipse cx="38" cy="33" rx="11" ry="8" fill="#BAE6FD" />
          <circle cx="33" cy="31" r="2.2" fill="#0F172A" />
          <circle cx="43" cy="31" r="2.2" fill="#0F172A" />
          <circle cx="33.7" cy="30.2" r="0.8" fill="#FFFFFF" />
          <circle cx="43.7" cy="30.2" r="0.8" fill="#FFFFFF" />
          <path d="M34,37 Q38,40 42,37" fill="none" stroke="#0369A1" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    /* === 10 EXTRA ICE NIGHT HEROES === */
    case 'seal_ghaym':
      return (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-[0_4px_10px_rgba(165,180,252,0.45)]">
          <path d="M16,54 C14,38 28,28 45,34 C57,38 64,45 69,49 C60,56 32,59 16,54 Z" fill="#CBD5E1" />
          <circle cx="28" cy="36" r="13" fill="#E0E7FF" />
          <circle cx="46" cy="43" r="2" fill="#818CF8" />
          <circle cx="53" cy="47" r="1.5" fill="#FDE047" />
          <path d="M20,45 Q28,49 36,45" fill="none" stroke="#6366F1" strokeWidth="2.8" />
          <circle cx="23" cy="34" r="2.3" fill="#0F172A" />
          <circle cx="32" cy="34" r="2.3" fill="#0F172A" />
          <circle cx="23.7" cy="33.2" r="0.8" fill="#67E8F9" />
          <circle cx="32.7" cy="33.2" r="0.8" fill="#67E8F9" />
          <circle cx="27.5" cy="38" r="1.8" fill="#1E1B4B" />
        </svg>
      );

    case 'lemming_qabas':
      return (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-[0_4px_10px_rgba(253,224,71,0.45)]">
          <ellipse cx="36" cy="49" rx="16" ry="15" fill="#94A3B8" />
          <ellipse cx="36" cy="52" rx="11" ry="11" fill="#F8FAFC" />
          <circle cx="25" cy="27" r="5" fill="#64748B" />
          <circle cx="47" cy="27" r="5" fill="#64748B" />
          <circle cx="36" cy="35" r="12" fill="#CBD5E1" />
          {/* Mini Star Lantern */}
          <line x1="54" y1="38" x2="62" y2="38" stroke="#FDE68A" strokeWidth="1.8" />
          <rect x="57" y="40" width="9" height="12" rx="3" fill="#FDE047" stroke="#F59E0B" strokeWidth="1.2" />
          <circle cx="61.5" cy="46" r="2.5" fill="#FFFFFF" />
          <circle cx="31.5" cy="34" r="2.2" fill="#0F172A" />
          <circle cx="40.5" cy="34" r="2.2" fill="#0F172A" />
          <circle cx="32.2" cy="33.2" r="0.8" fill="#FFFFFF" />
          <circle cx="41.2" cy="33.2" r="0.8" fill="#FFFFFF" />
          <circle cx="36" cy="38.5" r="1.8" fill="#F472B6" />
        </svg>
      );

    case 'fox_sadeem':
      return (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-[0_4px_12px_rgba(192,132,252,0.5)]">
          <path d="M49,56 C66,56 71,38 63,31 C57,26 51,37 48,50 Z" fill="#4C1D95" />
          <circle cx="63" cy="33" r="4.5" fill="#67E8F9" />
          <ellipse cx="37" cy="52" rx="16" ry="12" fill="#5B21B6" />
          <polygon points="24,31 19,12 33,24" fill="#4C1D95" />
          <polygon points="43,31 50,12 52,31" fill="#4C1D95" />
          <polygon points="25,29 21,18 31,25" fill="#C084FC" />
          <polygon points="44,29 48,18 49,29" fill="#C084FC" />
          <circle cx="37" cy="37" r="13" fill="#6D28D9" />
          <ellipse cx="37" cy="41" rx="8" ry="6" fill="#EDE9FE" />
          <circle cx="32" cy="35" r="2.2" fill="#67E8F9" />
          <circle cx="42" cy="35" r="2.2" fill="#67E8F9" />
          <circle cx="37" cy="40" r="2" fill="#0F172A" />
        </svg>
      );

    case 'ram_suhaili':
      return (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-md">
          {/* Curled Silver Horns */}
          <path d="M27,28 C16,22 14,34 21,39 C25,41 28,37 25,34" fill="none" stroke="#94A3B8" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M49,28 C60,22 62,34 55,39 C51,41 48,37 51,34" fill="none" stroke="#94A3B8" strokeWidth="4.5" strokeLinecap="round" />
          <ellipse cx="38" cy="54" rx="16" ry="13" fill="#E2E8F0" />
          <path d="M27,46 Q38,52 49,46" fill="none" stroke="#38BDF8" strokeWidth="3" />
          <polygon points="38,47 35,51 38,55 41,51" fill="#0284C7" />
          <circle cx="38" cy="34" r="12" fill="#F8FAFC" />
          <circle cx="33" cy="32" r="2.1" fill="#0F172A" />
          <circle cx="43" cy="32" r="2.1" fill="#0F172A" />
          <circle cx="33.7" cy="31.2" r="0.8" fill="#38BDF8" />
          <circle cx="43.7" cy="31.2" r="0.8" fill="#38BDF8" />
          <path d="M36,38 L38,40 L40,38" fill="none" stroke="#475569" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'marten_shurooq':
      return (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-md">
          <path d="M48,57 C64,58 69,43 62,33" fill="none" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" />
          <ellipse cx="36" cy="51" rx="12" ry="15" fill="#1E293B" />
          <ellipse cx="36" cy="52" rx="7" ry="10" fill="#6EE7B7" fillOpacity="0.85" />
          <circle cx="28" cy="21" r="4.5" fill="#334155" />
          <circle cx="44" cy="21" r="4.5" fill="#334155" />
          <circle cx="36" cy="30" r="11" fill="#334155" />
          <circle cx="32" cy="29" r="2.1" fill="#6EE7B7" />
          <circle cx="40" cy="29" r="2.1" fill="#6EE7B7" />
          <circle cx="32.6" cy="28.3" r="0.7" fill="#FFFFFF" />
          <circle cx="40.6" cy="28.3" r="0.7" fill="#FFFFFF" />
          <circle cx="36" cy="33.5" r="1.8" fill="#0F172A" />
        </svg>
      );

    case 'whale_noor':
      return (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-[0_4px_12px_rgba(125,211,252,0.5)]">
          <ellipse cx="38" cy="43" rx="21" ry="19" fill="#F8FAFC" stroke="#BAE6FD" strokeWidth="1.2" />
          <ellipse cx="17" cy="48" rx="6" ry="3.5" transform="rotate(-24 17 48)" fill="#E0F2FE" />
          <ellipse cx="59" cy="48" rx="6" ry="3.5" transform="rotate(24 59 48)" fill="#E0F2FE" />
          {/* Constellation Stars on Forehead */}
          <circle cx="32" cy="29" r="1.5" fill="#67E8F9" />
          <circle cx="38" cy="26" r="1.8" fill="#FDE047" />
          <circle cx="44" cy="29" r="1.5" fill="#67E8F9" />
          <line x1="32" y1="29" x2="38" y2="26" stroke="#A5B4FC" strokeWidth="0.9" />
          <line x1="38" y1="26" x2="44" y2="29" stroke="#A5B4FC" strokeWidth="0.9" />
          <circle cx="30" cy="40" r="2.3" fill="#0F172A" />
          <circle cx="46" cy="40" r="2.3" fill="#0F172A" />
          <circle cx="30.7" cy="39.2" r="0.8" fill="#FFFFFF" />
          <circle cx="46.7" cy="39.2" r="0.8" fill="#FFFFFF" />
          <path d="M34,46 Q38,50 42,46" fill="none" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'bear_naseem':
      return (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-md">
          <circle cx="24" cy="25" r="5.5" fill="#E0E7FF" />
          <circle cx="52" cy="25" r="5.5" fill="#E0E7FF" />
          <ellipse cx="38" cy="57" rx="18" ry="12" fill="#CBD5E1" />
          {/* Astronomer Scarf */}
          <path d="M25,48 Q38,56 51,48" fill="none" stroke="#4F46E5" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M36,49 A3.5,3.5 0 1,0 41,49 A2.4,2.4 0 1,1 36,49 Z" fill="#FDE047" />
          <circle cx="38" cy="36" r="15" fill="#F1F5F9" />
          <circle cx="32" cy="34" r="2.2" fill="#0F172A" />
          <circle cx="44" cy="34" r="2.2" fill="#0F172A" />
          <circle cx="32.7" cy="33.2" r="0.8" fill="#818CF8" />
          <circle cx="44.7" cy="33.2" r="0.8" fill="#818CF8" />
          <ellipse cx="38" cy="40" rx="5.5" ry="4" fill="#E0E7FF" />
          <circle cx="38" cy="38.5" r="2.1" fill="#1E1B4B" />
        </svg>
      );

    case 'stag_majd':
      return (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-[0_4px_12px_rgba(52,211,153,0.5)]">
          {/* Glowing Aurora Antlers */}
          <path d="M30,22 C23,14 19,10 16,5 M24,14 L27,7 M20,10 L14,11" fill="none" stroke="#34D399" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M46,22 C53,14 57,10 60,5 M52,14 L49,7 M56,10 L62,11" fill="none" stroke="#67E8F9" strokeWidth="2.8" strokeLinecap="round" />
          <ellipse cx="38" cy="54" rx="16" ry="13" fill="#475569" />
          <path d="M32,48 L34,30 L42,30 L44,48 Z" fill="#64748B" />
          <path d="M31,43 Q38,47 45,43" fill="none" stroke="#67E8F9" strokeWidth="3.2" />
          <ellipse cx="38" cy="28" rx="11" ry="10" fill="#94A3B8" />
          <circle cx="33" cy="27" r="2.2" fill="#0F172A" />
          <circle cx="43" cy="27" r="2.2" fill="#0F172A" />
          <circle cx="33.7" cy="26.2" r="0.8" fill="#6EE7B7" />
          <circle cx="43.7" cy="26.2" r="0.8" fill="#6EE7B7" />
          <circle cx="38" cy="33" r="2" fill="#0F172A" />
        </svg>
      );

    case 'griffin_zomorrod':
      return (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-[0_4px_12px_rgba(45,212,191,0.5)]">
          <path d="M36,46 C15,36 7,20 14,14 C20,18 28,28 36,39 Z" fill="#2DD4BF" />
          <path d="M40,46 C61,36 69,20 62,14 C56,18 48,28 40,39 Z" fill="#2DD4BF" />
          <ellipse cx="38" cy="50" rx="14" ry="14" fill="#E0F2FE" />
          <polygon points="26,22 20,10 32,18" fill="#5EEAD4" />
          <polygon points="50,22 56,10 44,18" fill="#5EEAD4" />
          <circle cx="38" cy="28" r="11" fill="#F8FAFC" />
          <circle cx="33" cy="27" r="2.1" fill="#0F172A" />
          <circle cx="43" cy="27" r="2.1" fill="#0F172A" />
          <circle cx="33.6" cy="26.3" r="0.8" fill="#2DD4BF" />
          <circle cx="43.6" cy="26.3" r="0.8" fill="#2DD4BF" />
          <polygon points="35,30 41,30 38,36" fill="#FDE047" />
        </svg>
      );

    case 'dragon_almas':
      return (
        <svg width={size} height={size} viewBox="0 0 76 76" className="drop-shadow-[0_4px_14px_rgba(103,232,249,0.55)]">
          {/* Iridescent Wings */}
          <path d="M33,44 L10,24 L15,43 L28,48 Z" fill="#38BDF8" stroke="#E0F2FE" strokeWidth="1" />
          <path d="M43,44 L66,24 L61,43 L48,48 Z" fill="#38BDF8" stroke="#E0F2FE" strokeWidth="1" />
          {/* Tail */}
          <path d="M44,60 Q60,64 64,52" fill="none" stroke="#0284C7" strokeWidth="4.5" strokeLinecap="round" />
          <ellipse cx="38" cy="52" rx="14" ry="15" fill="#0EA5E9" />
          <ellipse cx="38" cy="53" rx="8" ry="11" fill="#BAE6FD" />
          {/* Crystal Horns & Crown */}
          <polygon points="28,22 23,8 33,18" fill="#67E8F9" />
          <polygon points="48,22 53,8 43,18" fill="#67E8F9" />
          <polygon points="34,18 38,8 42,18" fill="#FDE047" />
          <ellipse cx="38" cy="30" rx="12" ry="10.5" fill="#38BDF8" />
          <circle cx="33" cy="29" r="2.2" fill="#0F172A" />
          <circle cx="43" cy="29" r="2.2" fill="#0F172A" />
          <circle cx="33.7" cy="28.2" r="0.9" fill="#67E8F9" />
          <circle cx="43.7" cy="28.2" r="0.9" fill="#67E8F9" />
          <circle cx="35.5" cy="34" r="1.1" fill="#0F172A" />
          <circle cx="40.5" cy="34" r="1.1" fill="#0F172A" />
        </svg>
      );

    default:
      return null;
  }
};
