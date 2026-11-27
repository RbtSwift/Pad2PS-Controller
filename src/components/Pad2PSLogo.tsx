import {Download, Gamepad2, ImageDown} from 'lucide-react';
import {useEffect, useId, useRef, useState} from 'react';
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
export function Pad2PSIcon({
  className = 'w-12 h-8',
  accentColor = 'var(--accent-color)',
  cropToController = false,
}: Pad2PSIconProps) {
  return (
    <svg
      viewBox={cropToController ? '1.5 8 29 18.5' : '0 0 32 32'}
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <g transform="translate(-1.2 -1.2) scale(1.075)">
        <path
          d="M8.8 10.2C6.4 10.2 4.8 12.1 4.4 14.8L3.4 20.6C3.1 22.6 4.4 24.2 6.1 24.2C7.6 24.2 8.7 22.8 9.6 20.8C10.2 19.4 10.9 19 11.9 19.6C12.8 20.2 14.1 20.5 16 20.5C17.9 20.5 19.2 20.2 20.1 19.6C21.1 19 21.8 19.4 22.4 20.8C23.3 22.8 24.4 24.2 25.9 24.2C27.6 24.2 28.9 22.6 28.6 20.6L27.6 14.8C27.2 12.1 25.6 10.2 23.2 10.2C21.6 10.2 20.6 11 19.5 11.2H12.5C11.4 11 10.4 10.2 8.8 10.2Z"
          fill="#121216"
          stroke={accentColor}
          strokeWidth="1.55"
          strokeLinejoin="round"
        />
        <path
          d="M8.1 15.1H10.9M9.5 13.7V16.5"
          stroke="#FAFAFA"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <circle cx="22.5" cy="13.2" r="0.95" fill="#34D399" />
        <circle cx="24.2" cy="14.9" r="0.95" fill="#FB7185" />
        <circle cx="22.5" cy="16.6" r="0.95" fill="#60A5FA" />
        <circle cx="20.8" cy="14.9" r="0.95" fill="#F472B6" />
        <text
          x="16"
          y="17.8"
          textAnchor="middle"
          fill="#FAFAFA"
          stroke={accentColor}
          strokeWidth="0.35"
          style={{
            fontFamily: '"Orbitron", "Outfit", sans-serif',
            fontWeight: 900,
            fontSize: '8.5px',
          }}
        >
          2
        </text>
      </g>
    </svg>
  );
}

/**
 * New Umbrella Portal SVG Emblem ("Pad2PS"):
 * Modular triad of geometric nodes united in a magenta-to-purple link,
 * symbolizing Controller + Launcher + Connect working together.
 */
export function Pad2PSPortalIcon({className = 'w-9 h-9'}: {className?: string}) {
  const uid = useId().replace(/:/g, '');
  const gradId = `pad2ps-portal-grad-${uid}`;
  const linkGradId = `pad2ps-portal-link-${uid}`;

  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF2E93" />
          <stop offset="55%" stopColor="#D946EF" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
        <linearGradient id={linkGradId} x1="8" y1="8" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF2E93" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#A855F7" stopOpacity="0.95" />
        </linearGradient>
      </defs>

      {/* Outer dark squircle badge */}
      <rect
        x="2"
        y="2"
        width="36"
        height="36"
        rx="10"
        fill="#121218"
        stroke={`url(#${gradId})`}
        strokeWidth="1.5"
      />

      {/* Interconnecting triad edges (Controller + Launcher + Connect) */}
      <path
        d="M12.5 13.5L27.5 13.5L20 27.5Z"
        stroke={`url(#${linkGradId})`}
        strokeWidth="2"
        strokeLinejoin="round"
        strokeOpacity="0.85"
      />

      {/* Top-Left Node (Controller) */}
      <rect
        x="8.5"
        y="9.5"
        width="8"
        height="8"
        rx="2.4"
        fill="#181820"
        stroke="#FF2E93"
        strokeWidth="1.75"
      />
      <circle cx="12.5" cy="13.5" r="1.6" fill="#FF2E93" />

      {/* Top-Right Node (Launcher) */}
      <rect
        x="23.5"
        y="9.5"
        width="8"
        height="8"
        rx="2.4"
        fill="#181820"
        stroke="#D946EF"
        strokeWidth="1.75"
      />
      <rect x="26.1" y="12.1" width="2.8" height="2.8" rx="0.8" fill="#E879F9" />

      {/* Bottom Center Hub Node (Connect) */}
      <circle
        cx="20"
        cy="27.2"
        r="4.6"
        fill="#181820"
        stroke="#A855F7"
        strokeWidth="1.75"
      />
      <circle cx="20" cy="27.2" r="1.8" fill="#FAFAFA" />
    </svg>
  );
}

/**
 * Custom SVG icon for Pad2PS Launcher (console grid / library showcase).
 */
export function Pad2PSLauncherIcon({className = 'w-9 h-9'}: {className?: string}) {
  const uid = useId().replace(/:/g, '');
  const gradId = `pad2ps-launcher-grad-${uid}`;

  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EC4899" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
      <rect
        x="2"
        y="2"
        width="36"
        height="36"
        rx="10"
        fill="#121218"
        stroke={`url(#${gradId})`}
        strokeWidth="1.5"
      />
      <rect x="9" y="10" width="9.5" height="9.5" rx="2.5" fill="#EC4899" fillOpacity="0.22" stroke="#F472B6" strokeWidth="1.5" />
      <rect x="21.5" y="10" width="9.5" height="9.5" rx="2.5" fill="#181820" stroke="#A78BFA" strokeWidth="1.5" />
      <rect x="9" y="22.5" width="9.5" height="7.5" rx="2.2" fill="#181820" stroke="#C084FC" strokeWidth="1.5" />
      <path d="M23.5 23.2L29.8 26.25L23.5 29.3V23.2Z" fill="#FAFAFA" />
    </svg>
  );
}

/**
 * Custom SVG icon for Pad2PS Connect (bidirectional PC <-> Android local bridge).
 */
export function Pad2PSConnectIcon({className = 'w-9 h-9'}: {className?: string}) {
  const uid = useId().replace(/:/g, '');
  const gradId = `pad2ps-connect-grad-${uid}`;

  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF2E93" />
          <stop offset="100%" stopColor="#A855F7" />
        </linearGradient>
      </defs>
      <rect
        x="2"
        y="2"
        width="36"
        height="36"
        rx="10"
        fill="#121218"
        stroke={`url(#${gradId})`}
        strokeWidth="1.5"
      />
      {/* Desktop screen on left */}
      <rect x="8.5" y="12" width="12" height="9" rx="2" fill="#181820" stroke="#F472B6" strokeWidth="1.5" />
      <path d="M12.5 24H16.5" stroke="#F472B6" strokeWidth="1.5" strokeLinecap="round" />
      {/* Phone device on right */}
      <rect x="24" y="13.5" width="7.5" height="13" rx="2" fill="#181820" stroke="#A855F7" strokeWidth="1.5" />
      <circle cx="27.75" cy="23.8" r="0.8" fill="#FAFAFA" />
      {/* Sync waves / bridge arrow */}
      <path d="M17 15.5H26.5M24 13.5L26.5 15.5L24 17.5" stroke="#FAFAFA" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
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

export function buildPad2PSFaviconDataUri(accentHex = '#FF2E93'): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none">
  <g transform="translate(-1.2 -1.2) scale(1.075)">
    <path d="M8.8 10.2C6.4 10.2 4.8 12.1 4.4 14.8L3.4 20.6C3.1 22.6 4.4 24.2 6.1 24.2C7.6 24.2 8.7 22.8 9.6 20.8C10.2 19.4 10.9 19 11.9 19.6C12.8 20.2 14.1 20.5 16 20.5C17.9 20.5 19.2 20.2 20.1 19.6C21.1 19 21.8 19.4 22.4 20.8C23.3 22.8 24.4 24.2 25.9 24.2C27.6 24.2 28.9 22.6 28.6 20.6L27.6 14.8C27.2 12.1 25.6 10.2 23.2 10.2C21.6 10.2 20.6 11 19.5 11.2H12.5C11.4 11 10.4 10.2 8.8 10.2Z" fill="#121216" stroke="${accentHex}" stroke-width="1.65" stroke-linejoin="round"/>
    <path d="M8.1 15.1H10.9M9.5 13.7V16.5" stroke="#FAFAFA" stroke-width="1.5" stroke-linecap="round"/>
    <circle cx="22.5" cy="13.2" r="1.05" fill="#34D399"/>
    <circle cx="24.2" cy="14.9" r="1.05" fill="#FB7185"/>
    <circle cx="22.5" cy="16.6" r="1.05" fill="#60A5FA"/>
    <circle cx="20.8" cy="14.9" r="1.05" fill="#F472B6"/>
    <text x="16" y="18" text-anchor="middle" fill="#FAFAFA" font-family="Arial Black, sans-serif" font-weight="900" font-size="8.5">2</text>
  </g>
</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
