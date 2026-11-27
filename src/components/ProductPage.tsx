import {
  ArrowDownToLine,
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Github,
} from 'lucide-react';
import type {MouseEvent} from 'react';
import {ECOSYSTEM_APPS} from '../data/ecosystem';
import type {AppLanguage} from '../data/i18n';
import {
  formatBytes,
  getPrimaryAssetForVisitorOS,
  useGitHubRelease,
} from '../hooks/useGitHubRelease';
import {detectVisitorOS} from '../hooks/useIsInstalledApp';
import {EcosystemDownloadsGrid} from './EcosystemDownloadsGrid';
import {Pad2PSPortalLogo} from './Pad2PSLogo';
import {PortalNavbar} from './PortalNavbar';

interface ProductPageProps {
  productId: 'launcher' | 'connect';
  lang: AppLanguage;
  onChangeLang: (lang: AppLanguage) => void;
  onNavigate: (path: string, hash?: string) => void;
}

const COPY = {
  pt: {
    backPortal: 'Voltar ao Portal Pad2PS',
    primaryFallback: 'Baixar no GitHub Releases',
    downloadForOS: {
      windows: 'Baixar para Windows',
      linux: 'Baixar para Linux',
      android: 'Baixar APK para Android',
      other: 'Baixar Última Versão',
    },
    obtainiumBtn: 'Instalar via Obtainium',
    allPlatformsHint: 'Ou escolha outro formato na central abaixo',
    featuresTitle: 'Principais Recursos',
    repoBtn: 'Código-Fonte no GitHub',
    issuesBtn: 'Reportar Problema (Issues)',
    footerNote: 'Ecossistema Pad2PS — Código aberto e execução local.',
  },
  en: {
    backPortal: 'Back to Pad2PS Portal',
    primaryFallback: 'Download on GitHub Releases',
    downloadForOS: {
      windows: 'Download for Windows',
      linux: 'Download for Linux',
      android: 'Download Android APK',
      other: 'Download Latest Release',
    },
    obtainiumBtn: 'Install via Obtainium',
    allPlatformsHint: 'Or pick a specific package format below',
    featuresTitle: 'Key Capabilities',
    repoBtn: 'Source Code on GitHub',
    issuesBtn: 'Report Issue (GitHub)',
    footerNote: 'Pad2PS Ecosystem — Open source and local-first.',
  },
} as const;

export function ProductPage({
  productId,
  lang,
  onChangeLang,
  onNavigate,
}: ProductPageProps) {
  const app = ECOSYSTEM_APPS[productId];
  const copy = COPY[lang];
  const visitorOS = detectVisitorOS();
  const {release, groups} = useGitHubRelease(app.repo);
  const recommended = getPrimaryAssetForVisitorOS(groups, visitorOS);
  const recommendedSize = recommended
    ? formatBytes(recommended.asset.size, lang)
    : '';

  const handleRouteClick = (
    event: MouseEvent<HTMLAnchorElement>,
    path: string,
    hash?: string
  ) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
    onNavigate(path, hash);
  };

  return (
    <div className="h-dvh w-full overflow-y-auto bg-[#09090D] text-[#FAFAFA]">
      <PortalNavbar
        lang={lang}
        onChangeLang={onChangeLang}
        currentPath={app.route}
        onNavigate={onNavigate}
      />

      <main className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-14 space-y-16 sm:space-y-20">
        {/* Back Breadcrumb + Product Hero */}
        <section className="space-y-8 border-b border-white/[0.08] pb-12 sm:pb-14">
          <a
            href="/"
            onClick={(e) => handleRouteClick(e, '/')}
            className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{copy.backPortal}</span>
          </a>

          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8 space-y-5">
              <div className="flex items-center gap-4">
                <img
                  src={productId === 'launcher' ? '/logos/launcher-logo.png' : '/logos/connect-logo.svg'}
                  alt={`Logo ${app.name}`}
                  width={56}
                  height={56}
                  className="h-14 w-14 shrink-0 rounded-2xl object-contain"
                />
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#F472B6]">
                    {app.badge[lang]} · {app.platforms.join(' · ')}
                  </p>
                  <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white mt-1">
                    {app.name}
                  </h1>
                </div>
              </div>

              <p className="text-lg sm:text-xl font-medium text-zinc-200 leading-relaxed">
                {app.tagline[lang]}
              </p>

              <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-zinc-400">
                {app.description[lang]}
              </p>

              {/* Smart OS Primary CTA + Repo/Obtainium actions */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {recommended ? (
                  <a
                    href={recommended.asset.browser_download_url}
                    className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#FF2E93] to-[#C026D3] px-6 py-3.5 text-sm sm:text-base font-bold text-white shadow-[0_0_28px_rgba(255,46,147,0.3)] transition hover:brightness-110"
                  >
                    <ArrowDownToLine className="h-4 w-4" />
                    <span>
                      {copy.downloadForOS[visitorOS]} (.{recommended.kind})
                    </span>
                    {recommendedSize && (
                      <span className="font-mono text-xs text-white/80">
                        · {recommendedSize}
                      </span>
                    )}
                  </a>
                ) : (
                  <a
                    href={release?.html_url || app.releasesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#FF2E93] to-[#C026D3] px-6 py-3.5 text-sm sm:text-base font-bold text-white shadow-[0_0_28px_rgba(255,46,147,0.3)] transition hover:brightness-110"
                  >
                    <ArrowDownToLine className="h-4 w-4" />
                    <span>{copy.primaryFallback}</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}

                {visitorOS === 'android' && (
                  <a
                    href={app.obtainiumUrl}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#FF2E93]/40 bg-[#FF2E93]/10 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#FF2E93]/20"
                  >
                    <ExternalLink className="h-4 w-4 text-[#F472B6]" />
                    <span>{copy.obtainiumBtn}</span>
                  </a>
                )}

                <a
                  href={app.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-5 py-3.5 text-sm font-semibold text-zinc-200 transition hover:border-white/30 hover:text-white"
                >
                  <Github className="h-4 w-4 text-zinc-400" />
                  <span>{copy.repoBtn}</span>
                </a>
              </div>

              <p className="text-xs text-zinc-500">
                {copy.allPlatformsHint}
                {release?.tag_name ? ` · ${release.tag_name}` : ''}
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-white/10 bg-[#101016] p-6 space-y-4">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-400">
                  {app.repo}
                </p>
                <div className="space-y-2.5 text-sm text-zinc-300">
                  <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
                    <span className="text-zinc-500">Linux</span>
                    <span className="font-mono text-xs text-white">
                      .rpm · .deb · .AppImage · .flatpak
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
                    <span className="text-zinc-500">Windows</span>
                    <span className="font-mono text-xs text-white">
                      Setup.exe · Portable.exe
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-500">Android</span>
                    <span className="font-mono text-xs text-white">
                      .apk · Obtainium
                    </span>
                  </div>
                </div>
                <a
                  href={app.issuesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2 text-xs font-medium text-zinc-300 hover:border-white/25 hover:text-white transition-colors"
                >
                  <span>{copy.issuesBtn}</span>
                  <ExternalLink className="h-3 w-3 text-zinc-500" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Highlights Grid */}
        <section className="space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            {copy.featuresTitle}
          </h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {app.features[lang].map((feat, idx) => (
              <div
                key={feat.title}
                className="rounded-2xl border border-white/[0.09] bg-[#101016] p-6 space-y-2.5"
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F472B6]" />
                  <span className="font-mono text-xs text-zinc-500">
                    0{idx + 1}.
                  </span>
                  <h3 className="text-base font-bold text-white">{feat.title}</h3>
                </div>
                <p className="text-sm leading-relaxed text-zinc-400">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Dynamic Downloads Center */}
        <EcosystemDownloadsGrid app={app} lang={lang} />
      </main>

      <footer className="mt-10 border-t border-white/[0.07] bg-[#07070A]">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="flex items-center gap-3">
            <Pad2PSPortalLogo size="sm" />
            <span className="text-xs text-zinc-500">{copy.footerNote}</span>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs text-zinc-400">
            <a
              href="/"
              onClick={(e) => handleRouteClick(e, '/')}
              className="hover:text-white transition-colors"
            >
              Portal
            </a>
            <a
              href="/controller"
              onClick={(e) => handleRouteClick(e, '/controller')}
              className="hover:text-white transition-colors"
            >
              Controller
            </a>
            <a
              href="/termos-de-uso"
              onClick={(e) => handleRouteClick(e, '/termos-de-uso')}
              className="hover:text-white transition-colors"
            >
              {lang === 'pt' ? 'Termos' : 'Terms'}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
