import {Download, Gamepad2, ImageDown} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import type {Translations} from '../data/i18n';
import {useIsInstalledApp} from '../hooks/useIsInstalledApp';
import {exportLogoIconToPng, exportLogoToPng} from '../utils/exportLogoPng';

interface Pad2PSIconProps {
  className?: string;
  accentColor?: string;
  cropToController?: boolean;
}

/**
 * Classic DualShock silhouette emblem — exclusively represents Pad2PS Controller.
 */
export function Pad2PSIcon({className = 'w-12 h-8'}: Pad2PSIconProps) {
  return (
    <img
      src="/logos/controller-logo.svg"
      alt=""
      aria-hidden="true"
      className={`${className} object-contain`}
    />
  );
}

/**
 * New Umbrella Portal SVG Emblem ("Pad2PS"):
 * Modular triad of geometric nodes united in a magenta-to-purple link,
 * symbolizing Controller + Launcher + Connect working together.
 */
export function Pad2PSPortalIcon({className = 'w-9 h-9'}: {className?: string}) {
  return (
    <img
      src="/logos/pad2ps-logo.svg"
      alt=""
      aria-hidden="true"
      className={`${className} object-contain`}
    />
  );
}

/**
 * Custom SVG icon for Pad2PS Launcher (console grid / library showcase).
 */
export function Pad2PSLauncherIcon({className = 'w-9 h-9'}: {className?: string}) {
  return (
    <img
      src="/logos/launcher-logo.svg"
      alt=""
      aria-hidden="true"
      className={`${className} object-contain`}
    />
  );
}

/**
 * Custom SVG icon for Pad2PS Connect (bidirectional PC <-> Android local bridge).
 */
export function Pad2PSConnectIcon({className = 'w-9 h-9'}: {className?: string}) {
  return (
    <img
      src="/logos/connect-logo.svg"
      alt=""
      aria-hidden="true"
      className={`${className} object-contain`}
    />
  );
}

/**
 * Clean Portal Wordmark lockup ("Pad2PS") for Home, Launcher, Connect & Support headers.
 */
export function Pad2PSPortalLogo({size = 'md'}: {size?: 'sm' | 'md'}) {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <Pad2PSPortalIcon className={size === 'sm' ? 'w-8 h-8' : 'w-9 h-9'} />
      <span
        className={`tracking-tight leading-none text-[#FAFAFA] ${
          size === 'sm' ? 'text-lg' : 'text-xl'
        }`}
        style={{
          fontFamily: '"Orbitron", "Outfit", ui-sans-serif, sans-serif',
          fontWeight: 800,
        }}
      >
        Pad
        <span className="mx-[1px] bg-gradient-to-r from-[#FF2E93] via-[#D946EF] to-[#A855F7] bg-clip-text text-transparent">
          2
        </span>
        PS
      </span>
    </div>
  );
}

interface Pad2PSLogoProps {
  compact?: boolean;
  isApp?: boolean;
  t?: Translations;
}

/**
 * Pad2PS Controller wordmark + classic controller icon (for /controller and native apps).
 */
export function Pad2PSLogo({compact = false, isApp, t}: Pad2PSLogoProps) {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const detectedIsApp = useIsInstalledApp();
  const isInstalledApp = isApp ?? detectedIsApp;
  const [isDownloading, setIsDownloading] = useState<boolean>(false);
  const menuContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }
    const handlePointerDown = (e: PointerEvent) => {
      if (menuContainerRef.current && !menuContainerRef.current.contains(e.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  const handleDownload = async (mode: 'full' | 'icon') => {
    if (isDownloading) {
      return;
    }
    setIsDownloading(true);
    setIsMenuOpen(false);
    try {
      if (mode === 'full') {
        await exportLogoToPng();
      } else {
        await exportLogoIconToPng();
      }
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div ref={menuContainerRef} className="group relative inline-flex items-center gap-2 sm:gap-3 min-w-0 select-none">
      <div
        className="shrink-0 transition-all duration-200 group-hover:scale-105"
        style={{
          filter: 'drop-shadow(0 0 8px rgba(var(--accent-rgb), 0.35))',
        }}
      >
        <Pad2PSIcon
          cropToController
          className={compact ? 'w-10 h-6 sm:w-12 sm:h-8' : 'w-11 h-7 sm:w-[64px] sm:h-[42px]'}
        />
      </div>

      <div className="min-w-0">
        <div className="flex items-center gap-1.5">
          <h1
            className={`flex items-baseline gap-1.5 tracking-tight leading-none transition-all duration-200 group-hover:drop-shadow-[0_0_14px_rgba(var(--accent-rgb),0.75)] ${
              compact ? 'text-sm sm:text-base' : 'text-base sm:text-[20px]'
            }`}
            style={{
              fontFamily: '"Orbitron", "Outfit", ui-sans-serif, sans-serif',
              fontWeight: 800,
            }}
          >
            <span>
              <span className="text-[#FAFAFA]">Pad</span>
              <span
                className="mx-[1px] transition-all duration-200 group-hover:brightness-125"
                style={{
                  color: 'var(--accent-color)',
                  textShadow: '0 0 12px rgba(var(--accent-rgb), 0.85)',
                }}
              >
                2
              </span>
              <span className="text-[#FAFAFA]">PS</span>
            </span>
            <span
              className={`font-display font-bold tracking-normal text-zinc-300 ${
                compact ? 'text-xs sm:text-sm' : 'text-xs sm:text-[15px]'
              }`}
              style={{fontFamily: '"Outfit", ui-sans-serif, sans-serif'}}
            >
              Controller
            </span>
          </h1>

          {!isInstalledApp && (
            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              disabled={isDownloading}
              aria-expanded={isMenuOpen}
              aria-haspopup="menu"
              title="Baixar logo Pad2PS Controller em PNG"
              aria-label="Baixar logo Pad2PS Controller em PNG"
              className={`w-6 h-6 rounded-md flex items-center justify-center text-[#A1A1AA] hover:text-white hover:bg-white/10 transition-all cursor-pointer shrink-0 disabled:opacity-30 ${
                isMenuOpen
                  ? 'opacity-100 bg-white/10'
                  : 'opacity-45 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100'
              }`}
            >
              <Download className="w-3 h-3" style={{color: 'var(--accent-color)'}} />
            </button>
          )}
        </div>

        {!compact && (
          <p className="text-[9px] sm:text-xs text-[#A1A1AA] truncate mt-0.5">
            {t?.appSubtitle ?? 'Tradutor Visual X-Input para PlayStation'}
          </p>
        )}
      </div>

      {/* Discrete 2-Option PNG Download Popover */}
      {!isInstalledApp && isMenuOpen && (
        <div
          role="menu"
          aria-label="PNG Logo"
          className="absolute left-0 top-full mt-2 z-50 w-56 rounded-xl bg-[#121216] border p-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.85)] neon-glow-accent"
          style={{borderColor: 'rgba(var(--accent-rgb), 0.35)'}}
        >
          <button
            type="button"
            role="menuitem"
            onClick={() => handleDownload('full')}
            className="w-full px-2.5 py-2 rounded-lg flex items-center gap-2 text-left text-xs text-[#FAFAFA] hover:bg-white/5 transition-colors cursor-pointer"
          >
            <ImageDown className="w-3.5 h-3.5 shrink-0" style={{color: 'var(--accent-color)'}} />
            <div className="min-w-0">
              <p className="font-medium leading-tight">{t?.logoMenuFull ?? 'Logo completa (.png)'}</p>
              <p className="text-[10px] text-[#A1A1AA]">{t?.logoMenuFullSub ?? 'Ícone + Pad2PS Controller'}</p>
            </div>
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={() => handleDownload('icon')}
            className="w-full px-2.5 py-2 rounded-lg flex items-center gap-2 text-left text-xs text-[#FAFAFA] hover:bg-white/5 transition-colors cursor-pointer"
          >
            <Gamepad2 className="w-3.5 h-3.5 shrink-0" style={{color: 'var(--accent-color)'}} />
            <div className="min-w-0">
              <p className="font-medium leading-tight">{t?.logoMenuIcon ?? 'Apenas logo controle (.png)'}</p>
              <p className="text-[10px] text-[#A1A1AA]">{t?.logoMenuIconSub ?? 'Ícone quadrado 1:1 (512px)'}</p>
            </div>
          </button>
        </div>
      )}
    </div>
  );
}
