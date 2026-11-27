import {
  ArrowDownToLine,
  Check,
  Download,
  ExternalLink,
  LoaderCircle,
  Monitor,
  PanelsTopLeft,
  Smartphone,
  X,
  type LucideIcon,
} from 'lucide-react';
import {useEffect, useState} from 'react';
import {ECOSYSTEM_APPS} from '../data/ecosystem';
import {ObtainiumGuideCard} from './ObtainiumGuideCard';
import type {AppLanguage, Translations} from '../data/i18n';
import {
  formatBytes,
  formatReleaseDate,
  type CategorizedReleaseAsset,
  type ReleaseAssetKind,
  useGitHubRelease,
} from '../hooks/useGitHubRelease';

type Platform = 'linux' | 'windows' | 'android';

interface InstallAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  isApp: boolean;
  lang: AppLanguage;
  t: Translations;
  onNavigatePortal?: () => void;
}

const PLATFORM_ICONS: Record<Platform, LucideIcon> = {
  linux: Monitor,
  windows: PanelsTopLeft,
  android: Smartphone,
};

const COPY = {
  pt: {
    modalTitle: 'Baixar Pad2PS Controller (PC / Android)',
    modalSubtitle: 'Instaladores nativos para usar offline com PiP Desktop, leitura de bateria e zero latência.',
    recommended: 'Recomendado para seu sistema',
    loading: 'Consultando última versão no GitHub...',
    noBuild: 'Nenhum instalador direto encontrado para esta plataforma nesta release.',
    openReleases: 'Ver todas as versões no GitHub Releases',
    portalHint: 'Quer conhecer o Pad2PS Launcher ou Pad2PS Connect?',
    portalLink: 'Ir para o Portal Pad2PS',
    published: 'Publicado em',
    download: 'Baixar',
    linuxTab: 'Linux',
    windowsTab: 'Windows',
    androidTab: 'Android',
  },
  en: {
    modalTitle: 'Download Pad2PS Controller (PC / Android)',
    modalSubtitle: 'Native installers for offline use, Desktop PiP overlay, battery telemetry, and low latency.',
    recommended: 'Recommended for your system',
    loading: 'Fetching latest release from GitHub...',
    noBuild: 'No direct installer found for this platform in this release.',
    openReleases: 'View all builds on GitHub Releases',
    portalHint: 'Looking for Pad2PS Launcher or Pad2PS Connect?',
    portalLink: 'Visit Pad2PS Portal',
    published: 'Published on',
    download: 'Download',
    linuxTab: 'Linux',
    windowsTab: 'Windows',
    androidTab: 'Android',
  },
} as const;

function detectVisitorPlatform(): Platform {
  const nav = navigator as Navigator & {userAgentData?: {platform?: string}};
  const platform = `${nav.userAgentData?.platform ?? ''} ${navigator.platform ?? ''} ${navigator.userAgent ?? ''}`;
  if (/android/i.test(platform)) return 'android';
  if (/windows/i.test(platform)) return 'windows';
  return 'linux';
}

function formatAssetTitle(kind: ReleaseAssetKind, lang: AppLanguage): string {
  switch (kind) {
    case 'deb':
      return lang === 'pt'
        ? 'Pacote .deb (Ubuntu, Debian, Mint, Zorin)'
        : '.deb Package (Ubuntu, Debian, Mint, Zorin)';
    case 'rpm':
      return lang === 'pt'
        ? 'Pacote .rpm (Fedora, openSUSE)'
        : '.rpm Package (Fedora, openSUSE)';
    case 'appimage':
      return lang === 'pt'
        ? 'AppImage (Portátil Universal)'
        : 'AppImage (Universal Portable)';
    case 'flatpak':
      return 'Flatpak';
    case 'tar.gz':
      return lang === 'pt' ? 'Arquivo .tar.gz' : '.tar.gz Archive';
    case 'setup.exe':
      return lang === 'pt'
        ? 'Instalador Windows (Setup .exe)'
        : 'Windows Installer (Setup .exe)';
    case 'portable.exe':
      return lang === 'pt'
        ? 'Versão Portátil (Portable .exe)'
        : 'Portable Version (Portable .exe)';
    case 'exe':
      return lang === 'pt' ? 'Executável Windows (.exe)' : 'Windows Executable (.exe)';
    case 'apk':
      return lang === 'pt' ? 'Instalador Android (.apk)' : 'Android Installer (.apk)';
  }
}

export function InstallAppModal({
  isOpen,
  onClose,
  isApp,
  lang,
  t,
  onNavigatePortal,
}: InstallAppModalProps) {
  const app = ECOSYSTEM_APPS.controller;
  const {release, groups, loading} = useGitHubRelease(
    isOpen && !isApp ? app.repo : null
  );
  const [platform, setPlatform] = useState<Platform>(detectVisitorPlatform);
  const c = COPY[lang];

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || isApp) return null;

  const platforms: Platform[] = ['linux', 'windows', 'android'];
  const platformNames: Record<Platform, string> = {
    linux: c.linuxTab,
    windows: c.windowsTab,
    android: c.androidTab,
  };
  const assetsForPlatform: CategorizedReleaseAsset[] = groups[platform];
  const releasesUrl = release?.html_url || app.releasesUrl;
  const publishedDate = formatReleaseDate(release?.published_at, lang);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-app-modal-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-fuchsia-300/30 bg-[#0B0B10] shadow-[0_24px_90px_rgba(0,0,0,0.85)]"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <header className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-[#111118] px-5 py-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-fuchsia-300/25 bg-fuchsia-400/10 text-fuchsia-200">
              <Download className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <h2
                id="install-app-modal-title"
                className="truncate text-base font-bold text-white sm:text-lg"
              >
                {c.modalTitle}
              </h2>
              <p className="mt-0.5 line-clamp-1 text-xs text-zinc-400">
                {c.modalSubtitle}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 text-zinc-400 transition hover:border-fuchsia-300/40 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </header>

        {/* Body */}
        <div className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-6">
          {/* Release Metadata Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-zinc-400">
            <span>{app.repo}</span>
            <div className="flex items-center gap-2">
              {release?.tag_name && (
                <span className="font-semibold text-[#F472B6]">
                  {release.tag_name}
                </span>
              )}
              {publishedDate && <span>· {c.published} {publishedDate}</span>}
            </div>
          </div>

          {/* OS Tabs */}
          <div
            role="tablist"
            aria-label="Operating system"
            className="grid grid-cols-3 gap-2 rounded-2xl border border-white/[0.07] bg-black/40 p-1.5"
          >
            {platforms.map((item) => {
              const Icon = PLATFORM_ICONS[item];
              const active = platform === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setPlatform(item)}
                  className={`flex items-center justify-center gap-2 rounded-xl px-2 py-2.5 text-xs font-bold transition sm:text-sm cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-fuchsia-500/25 to-pink-500/20 text-white'
                      : 'text-zinc-500 hover:bg-white/[0.04] hover:text-zinc-200'
                  }`}
                >
                  <Icon className={`h-4 w-4 ${active ? 'text-pink-300' : ''}`} />
                  <span>{platformNames[item]}</span>
                  {active && <Check className="h-3.5 w-3.5 text-pink-300" />}
                </button>
              );
            })}
          </div>

          {/* Assets for Selected OS */}
          {loading && !release ? (
            <div className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-black/30 p-5 text-xs text-zinc-300">
              <LoaderCircle className="h-4 w-4 animate-spin text-[#FF2E93]" />
              <span>{c.loading}</span>
            </div>
          ) : assetsForPlatform.length > 0 ? (
            <div className="space-y-3">
              {assetsForPlatform.map((item, idx) => {
                const size = formatBytes(item.asset.size, lang);
                const isFirst = idx === 0;
                return (
                  <a
                    key={item.asset.browser_download_url}
                    href={item.asset.browser_download_url}
                    className={`group flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 transition ${
                      isFirst
                        ? 'border-fuchsia-300/60 bg-gradient-to-r from-[#FF2E93] to-[#C026D3] text-white hover:brightness-110'
                        : 'border-white/10 bg-[#121218] text-zinc-200 hover:border-fuchsia-300/40 hover:text-white'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-bold truncate">
                        {formatAssetTitle(item.kind, lang)}
                      </p>
                      <p
                        className={`mt-0.5 text-xs ${
                          isFirst ? 'text-white/80' : 'text-zinc-400'
                        }`}
                      >
                        {isFirst ? `${c.recommended}${size ? ` · ${size}` : ''}` : size || item.asset.name}
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold">
                      <ArrowDownToLine className="h-4 w-4" />
                      <span>{c.download}</span>
                    </span>
                  </a>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-white/10 bg-black/30 p-5 space-y-3">
              <p className="text-xs leading-relaxed text-zinc-300">{c.noBuild}</p>
              <a
                href={releasesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-fuchsia-300/40 bg-fuchsia-400/10 px-4 py-2 text-xs font-semibold text-fuchsia-100 hover:bg-fuchsia-400/20"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>{c.openReleases}</span>
              </a>
            </div>
          )}

          {/* Android Obtainium Quick Guide & Deep Link */}
          {platform === 'android' && <ObtainiumGuideCard app={app} lang={lang} />}

          {/* GitHub Releases & Portal Cross-link */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4 text-xs">
            <a
              href={releasesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5 text-[#F472B6]" />
              <span>{c.openReleases}</span>
            </a>

            {onNavigatePortal && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigatePortal();
                }}
                className="text-zinc-400 hover:text-[#F472B6] transition-colors cursor-pointer"
              >
                {c.portalHint} <span className="underline underline-offset-4">{c.portalLink}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
