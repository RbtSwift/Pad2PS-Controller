import {
  ArrowDownToLine,
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  MonitorSmartphone,
  Palette,
  Sparkles,
  Terminal,
} from 'lucide-react';
import type {MouseEvent} from 'react';
import {ECOSYSTEM_APPS} from '../data/ecosystem';
import type {AppLanguage} from '../data/i18n';
import {
  formatBytes,
  formatReleaseDate,
  type GitHubReleaseAsset,
  useGitHubRelease,
} from '../hooks/useGitHubRelease';
import {Pad2PSPortalLogo} from './Pad2PSLogo';
import {PortalNavbar} from './PortalNavbar';

interface DockPageProps {
  lang: AppLanguage;
  onChangeLang: (lang: AppLanguage) => void;
  onNavigate: (path: string, hash?: string) => void;
}

const COPY = {
  pt: {
    backPortal: 'Voltar ao Portal Pad2PS',
    primaryCta: 'Baixar para Linux',
    primaryFallback: 'Baixar no GitHub Releases',
    repoBtn: 'Código-Fonte no GitHub',
    issuesBtn: 'Reportar Problema (Issues)',
    latestVersion: 'Última versão',
    published: 'Publicado em',
    loading: 'Consultando releases no GitHub...',
    highlightsTitle: 'Feito para o seu ambiente',
    highlights: [
      {
        title: 'Dois modos, uma dock',
        body: 'Alterne em um clique entre ilha flutuante com cantos arredondados e barra completa em qualquer borda, com relógio, controles rápidos e indicadores de janelas.',
      },
      {
        title: 'Quatro menus, um clique',
        body: 'Windows 7, Windows 10, Windows 11 e GNOME/iOS: escolha o estilo de menu de aplicativos que combina com o seu fluxo, sem reiniciar o Shell.',
      },
      {
        title: 'Ícones que seguem o sistema',
        body: 'Compatibilidade nativa com o Reversal Icon Theme: todos os ícones são resolvidos pelo tema ativo e atualizados na hora, com enquadramento circular para apps sem ícone próprio.',
      },
    ],
    featuresTitle: 'Principais Recursos',
    downloadsTitle: 'Central de Downloads',
    downloadsSubtitle:
      'Pacotes obtidos automaticamente da última versão publicada no GitHub.',
    installTitle: 'Instalação rápida',
    rpmSubtitle: 'Fedora, Nobara, openSUSE e Red Hat',
    debSubtitle: 'Ubuntu, Debian, Linux Mint, Zorin OS e Pop!_OS',
    zipSubtitle: 'Qualquer distribuição com GNOME Shell 45 ou superior',
    zipTitle: 'Extensão .zip',
    download: 'Baixar',
    copyCmd: 'Copiar comando',
    copied: 'Copiado!',
    localTitle: 'Instalar a partir do código',
    localBody:
      'Compile o schema GSettings e instale a extensão, os ícones e as preferências no seu usuário:',
    waylandNote:
      'No Wayland, saia da sessão e entre novamente para o GNOME Shell carregar a extensão. No X11, use Alt+F2 → r.',
    openPrefs: 'Abrir preferências',
    enableCmd: 'Habilitar extensão',
    noAssets:
      'Nenhum pacote direto encontrado nesta release. Acesse a página oficial de releases no GitHub.',
    githubReleases: 'Ver releases no GitHub',
    footerNote: 'Ecossistema Pad2PS — Código aberto e execução local.',
  },
  en: {
    backPortal: 'Back to Pad2PS Portal',
    primaryCta: 'Download for Linux',
    primaryFallback: 'Download on GitHub Releases',
    repoBtn: 'Source Code on GitHub',
    issuesBtn: 'Report Issue (GitHub)',
    latestVersion: 'Latest release',
    published: 'Published on',
    loading: 'Checking latest release on GitHub...',
    highlightsTitle: 'Built for your desktop',
    highlights: [
      {
        title: 'Two modes, one dock',
        body: 'Switch in one click between a rounded floating island and a full bar on any edge, complete with clock, quick settings and window indicators.',
      },
      {
        title: 'Four menus, one click',
        body: 'Windows 7, Windows 10, Windows 11 and GNOME/iOS: pick the applications-menu style that fits your workflow, with no Shell restart.',
      },
      {
        title: 'Icons that follow your theme',
        body: 'Native Reversal Icon Theme support: every icon resolves through the active theme and refreshes instantly, with circular framing for apps without their own icon.',
      },
    ],
    featuresTitle: 'Key Capabilities',
    downloadsTitle: 'Downloads Center',
    downloadsSubtitle:
      'Packages fetched automatically from the latest GitHub release.',
    installTitle: 'Quick install',
    rpmSubtitle: 'Fedora, Nobara, openSUSE and Red Hat',
    debSubtitle: 'Ubuntu, Debian, Linux Mint, Zorin OS and Pop!_OS',
    zipSubtitle: 'Any distribution running GNOME Shell 45 or newer',
    zipTitle: 'Extension .zip',
    download: 'Download',
    copyCmd: 'Copy command',
    copied: 'Copied!',
    localTitle: 'Install from source',
    localBody:
      'Compile the GSettings schema and install the extension, icons and preferences for your user:',
    waylandNote:
      'On Wayland, log out and back in so GNOME Shell loads the extension. On X11, press Alt+F2 → r.',
    openPrefs: 'Open preferences',
    enableCmd: 'Enable extension',
    noAssets:
      'No direct package found in this release yet. Open the official GitHub Releases page.',
    githubReleases: 'View GitHub Releases',
    footerNote: 'Pad2PS Ecosystem — Open source and local-first.',
  },
} as const;

function findByExtension(assets: GitHubReleaseAsset[], extension: string) {
  return assets.find((asset) => asset.name.toLowerCase().endsWith(extension)) ?? null;
}

export function DockPage({lang, onChangeLang, onNavigate}: DockPageProps) {
  const app = ECOSYSTEM_APPS.dock;
  const copy = COPY[lang];
  const {release, loading} = useGitHubRelease(app.repo);
  const assets = release?.assets ?? [];
  const rpm = findByExtension(assets, '.rpm');
  const deb = findByExtension(assets, '.deb');
  const zip = findByExtension(assets, '.zip');
  const primary = rpm ?? deb ?? zip;
  const publishedStr = formatReleaseDate(release?.published_at, lang);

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

  const downloads = [
    {
      kind: 'rpm',
      title: 'Fedora / openSUSE (.rpm)',
      subtitle: copy.rpmSubtitle,
      asset: rpm,
      command: rpm ? `sudo dnf install ./${rpm.name}` : null,
    },
    {
      kind: 'deb',
      title: 'Debian / Ubuntu (.deb)',
      subtitle: copy.debSubtitle,
      asset: deb,
      command: deb ? `sudo apt install ./${deb.name}` : null,
    },
    {
      kind: 'zip',
      title: copy.zipTitle,
      subtitle: copy.zipSubtitle,
      asset: zip,
      command: zip ? `gnome-extensions install --force ${zip.name}` : null,
    },
  ];

  return (
    <div className="h-dvh w-full overflow-y-auto bg-[#09090D] text-[#FAFAFA]">
      <PortalNavbar
        lang={lang}
        onChangeLang={onChangeLang}
        currentPath={app.route}
        onNavigate={onNavigate}
      />

      <main className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-14 space-y-16 sm:space-y-20">
        {/* Hero */}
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
                  src="/logos/dock.svg"
                  alt="Logo Pad2PS Dock"
                  width={64}
                  height={64}
                  className="h-16 w-16 shrink-0 rounded-2xl object-contain"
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

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={primary?.browser_download_url || release?.html_url || app.releasesUrl}
                  target={primary ? undefined : '_blank'}
                  rel={primary ? undefined : 'noopener noreferrer'}
                  className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#FF2E93] to-[#C026D3] px-6 py-3.5 text-sm sm:text-base font-bold text-white shadow-[0_0_28px_rgba(255,46,147,0.3)] transition hover:brightness-110"
                >
                  <ArrowDownToLine className="h-4 w-4" />
                  <span>{primary ? copy.primaryCta : copy.primaryFallback}</span>
                  {primary && (
                    <span className="font-mono text-xs text-white/80">
                      · {formatBytes(primary.size, lang)}
                    </span>
                  )}
                </a>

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
                {release?.tag_name ? `${release.tag_name} · ` : ''}
                {loading ? copy.loading : copy.installTitle}
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-white/10 bg-[#101016] p-6 space-y-4">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-400">
                  {app.repo}
                </p>
                <div className="space-y-2.5 text-sm text-zinc-300">
                  <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
                    <span className="text-zinc-500">GNOME Shell</span>
                    <span className="font-mono text-xs text-white">45 → 51</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
                    <span className="text-zinc-500">Wayland · X11</span>
                    <span className="font-mono text-xs text-white">GJS · ESM</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-500">Icon theme</span>
                    <span className="font-mono text-xs text-white">Reversal-ready</span>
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

        {/* Highlights */}
        <section className="space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            {copy.highlightsTitle}
          </h2>
          <div className="grid gap-5 md:grid-cols-3">
            {copy.highlights.map((highlight, index) => {
              const Icon = [MonitorSmartphone, Layers, Palette][index] ?? Sparkles;
              return (
                <article
                  key={highlight.title}
                  className="rounded-2xl border border-white/[0.09] bg-[#101016] p-6 space-y-3"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#FF2E93]/30 bg-[#FF2E93]/10 text-[#F472B6]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">{highlight.title}</h3>
                  <p className="text-sm leading-relaxed text-zinc-400">{highlight.body}</p>
                </article>
              );
            })}
          </div>
        </section>

        {/* Features */}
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
                  <span className="font-mono text-xs text-zinc-500">0{idx + 1}.</span>
                  <h3 className="text-base font-bold text-white">{feat.title}</h3>
                </div>
                <p className="text-sm leading-relaxed text-zinc-400">{feat.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Dynamic downloads */}
        <section id="downloads" className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.08] pb-5">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                {copy.downloadsTitle}
              </h2>
              <p className="mt-1.5 text-sm text-zinc-400">{copy.downloadsSubtitle}</p>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-zinc-400">
              {release?.tag_name && (
                <span className="text-white font-semibold">
                  {copy.latestVersion}: <span className="text-[#F472B6]">{release.tag_name}</span>
                </span>
              )}
              {publishedStr && <span>· {copy.published} {publishedStr}</span>}
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {downloads.map((item) => (
              <article
                key={item.kind}
                className="flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#101016] p-5 sm:p-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#F472B6]">
                      .{item.kind}
                    </span>
                    {item.asset && (
                      <span className="font-mono text-xs text-zinc-500">
                        {formatBytes(item.asset.size, lang)}
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-bold text-white">{item.title}</h3>
                  <p className="text-xs leading-relaxed text-zinc-400">{item.subtitle}</p>

                  {item.command && (
                    <code className="block overflow-x-auto rounded-lg border border-white/[0.06] bg-black/50 px-3 py-2 font-mono text-[11px] text-zinc-300">
                      {item.command}
                    </code>
                  )}
                </div>

                <div className="mt-5">
                  {item.asset ? (
                    <a
                      href={item.asset.browser_download_url}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#FF2E93] to-[#C026D3] px-3.5 py-2.5 text-xs font-semibold text-white transition hover:brightness-110"
                    >
                      <ArrowDownToLine className="h-3.5 w-3.5" />
                      <span>{copy.download} .{item.kind}</span>
                    </a>
                  ) : (
                    <p className="rounded-lg border border-white/[0.07] bg-[#0B0B10] p-3 text-xs leading-relaxed text-zinc-400">
                      {copy.noAssets}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>

          <a
            href={release?.html_url || app.releasesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 hover:text-white transition-colors"
          >
            <ExternalLink className="h-3.5 w-3.5 text-[#F472B6]" />
            <span>{copy.githubReleases}</span>
          </a>
        </section>

        {/* Local install */}
        <section className="space-y-5 rounded-2xl border border-white/10 bg-[#101016] p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <Terminal className="h-4 w-4 text-[#F472B6]" />
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
              {copy.localTitle}
            </h2>
          </div>
          <p className="max-w-2xl text-sm leading-relaxed text-zinc-400">{copy.localBody}</p>

          <pre className="overflow-x-auto rounded-xl border border-white/[0.07] bg-black/60 p-4 font-mono text-[12px] leading-relaxed text-zinc-200">
{`git clone https://github.com/RbtSwift/Pad2PS-Dock.git
cd Pad2PS-Dock
./scripts/install-local.sh

gnome-extensions enable pad2ps-dock@rbtswift
gnome-extensions prefs pad2ps-dock@rbtswift`}
          </pre>

          <p className="text-xs leading-relaxed text-zinc-500">{copy.waylandNote}</p>
        </section>
      </main>

      <footer className="mt-10 border-t border-white/[0.07] bg-[#07070A]">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="flex items-center gap-3">
            <Pad2PSPortalLogo size="sm" />
            <span className="text-xs text-zinc-500">{copy.footerNote}</span>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs text-zinc-400">
            <a href="/" onClick={(e) => handleRouteClick(e, '/')} className="hover:text-white transition-colors">
              Portal
            </a>
            <a href="/launcher" onClick={(e) => handleRouteClick(e, '/launcher')} className="hover:text-white transition-colors">
              Launcher
            </a>
            <a href="/connect" onClick={(e) => handleRouteClick(e, '/connect')} className="hover:text-white transition-colors">
              Connect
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
