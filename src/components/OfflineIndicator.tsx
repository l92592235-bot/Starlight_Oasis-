import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { Language } from '../types/game';

interface OfflineIndicatorProps {
  language: Language;
}

const OFFLINE_COPY: Record<Language, string> = {
  ar: 'وضع بدون إنترنت — يتم استخدام النسخة المحفوظة',
  en: 'Offline mode — using cached assets',
  fr: 'Mode hors ligne — version enregistrée active',
};

export const OfflineIndicator: React.FC<OfflineIndicatorProps> = ({ language }) => {
  const isOnline = useOnlineStatus();

  if (isOnline) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-3 left-1/2 -translate-x-1/2 z-[80] flex items-center gap-2 rounded-xl bg-amber-500/95 backdrop-blur-md border border-amber-200/50 px-3.5 py-2 text-xs font-semibold text-slate-950 shadow-lg whitespace-nowrap"
    >
      <WifiOff className="h-3.5 w-3.5 shrink-0" />
      <span>{OFFLINE_COPY[language] ?? OFFLINE_COPY.ar}</span>
    </div>
  );
};
