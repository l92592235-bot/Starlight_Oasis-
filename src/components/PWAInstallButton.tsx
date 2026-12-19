import React, { useState } from 'react';
import { Download, Share2, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { Language } from '../types/game';

interface PWAInstallButtonProps {
  language: Language;
  compact?: boolean;
}

const COPY: Record<
  Language,
  {
    installBtn: string;
    iosTitle: string;
    iosStep1: string;
    iosStep2: string;
    close: string;
  }
> = {
  ar: {
    installBtn: 'إضافة للشاشة',
    iosTitle: 'إضافة اللعبة للشاشة الرئيسية',
    iosStep1: 'اضغط على زر المشاركة في شريط Safari بالأسفل.',
    iosStep2: 'اختر «إضافة إلى الشاشة الرئيسية» لتظهر أيقونة اللعبة.',
    close: 'إغلاق',
  },
  en: {
    installBtn: 'Add to Home',
    iosTitle: 'Add Game to Home Screen',
    iosStep1: 'Tap the Share button in the Safari toolbar.',
    iosStep2: 'Scroll down and tap "Add to Home Screen" to display the game icon.',
    close: 'Close',
  },
  fr: {
    installBtn: 'Installer',
    iosTitle: 'Ajouter à l’écran d’accueil',
    iosStep1: 'Appuyez sur le bouton Partager dans la barre Safari.',
    iosStep2: 'Sélectionnez « Sur l’écran d’accueil » pour afficher l’icône du jeu.',
    close: 'Fermer',
  },
};

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  language,
  compact = false,
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const text = COPY[language] ?? COPY.ar;

  if (isInstalled || (!isInstallable && !isIOS)) {
    return null;
  }

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isInstallable) {
      void install();
    } else if (isIOS) {
      setShowIOSGuide(true);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        aria-label={text.installBtn}
        className={`cursor-pointer inline-flex items-center gap-1.5 font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 ${
          compact
            ? 'p-1.5 sm:px-3 sm:py-2 text-xs bg-amber-300/18 hover:bg-amber-300/28 text-amber-100 border-amber-200/35'
            : 'px-4 py-2 text-xs sm:text-sm bg-white/10 hover:bg-white/20 text-sky-50 border-white/15'
        }`}
      >
        {isIOS && !isInstallable ? (
          <Share2 className="h-4 w-4 shrink-0" />
        ) : (
          <Download className="h-4 w-4 shrink-0" />
        )}
        <span className={compact ? 'hidden sm:inline' : ''}>{text.installBtn}</span>
      </button>

      {showIOSGuide && (
        <div
          onClick={(e) => {
            e.stopPropagation();
            setShowIOSGuide(false);
          }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#06101C]/70 backdrop-blur-sm p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-sm rounded-2xl bg-[#0B192B]/95 border border-sky-200/25 p-6 text-center shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              aria-label={text.close}
              className="cursor-pointer absolute top-3 end-3 rounded-lg p-1 text-sky-200/75 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <img
              src="/apple-touch-icon.png"
              alt={text.iosTitle}
              referrerPolicy="no-referrer"
              className="mx-auto mb-3 h-16 w-16 rounded-2xl border border-sky-200/25 shadow-lg"
            />
            <h3 className="font-display text-lg font-bold text-white mb-2">
              {text.iosTitle}
            </h3>
            <p className="text-xs sm:text-sm text-sky-100/85 leading-relaxed mb-4">
              1. {text.iosStep1}
              <br />
              2. {text.iosStep2}
            </p>
            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="cursor-pointer w-full rounded-xl bg-sky-200 hover:bg-white py-2 text-sm font-semibold text-slate-950 transition-colors"
            >
              {text.close}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
