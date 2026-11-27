import {
  ArrowDownToLine,
  Check,
  Copy,
  ExternalLink,
  LoaderCircle,
  Monitor,
  PanelsTopLeft,
  Smartphone,
  Terminal,
} from 'lucide-react';
import {useState} from 'react';
import {ObtainiumGuideCard} from './ObtainiumGuideCard';
import type {EcosystemAppMeta} from '../data/ecosystem';
import type {AppLanguage} from '../data/i18n';
import {
  formatBytes,
  formatReleaseDate,
  type CategorizedReleaseAsset,
  type GitHubLatestRelease,
  type ReleaseAssetKind,
  useGitHubRelease,
} from '../hooks/useGitHubRelease';

interface EcosystemDownloadsGridProps {
  app: EcosystemAppMeta;
  lang: AppLanguage;
}

const COPY = {
  pt: {
    sectionTitle: 'Central de Downloads',
    sectionSubtitle: 'Pacotes e instaladores obtidos automaticamente da última versão publicada no GitHub.',
    latestVersion: 'Última versão',
    published: 'Publicado em',
    loading: 'Consultando releases no GitHub...',
    linuxTitle: 'Linux',
    linuxSubtitle: 'Pacotes nativos (.rpm, .deb) e formatos portáteis universais (.AppImage, .flatpak)',
    windowsTitle: 'Windows',
    windowsSubtitle: 'Instalador padrão (Setup) e executável portátil sem instalação',
    androidTitle: 'Android',
    androidSubtitle: 'APK oficial direto ou atualizações automáticas via Obtainium',
    githubReleases: 'Ver releases no GitHub',
    noAssets: 'Nenhum pacote direto encontrado nesta release. Acesse a página oficial de releases no GitHub.',
    download: 'Baixar',
    copyCmd: 'Copiar comando',
    copied: 'Copiado!',
    releaseNotes: 'Notas desta versão',
  },
  en: {
    sectionTitle: 'Downloads Center',
    sectionSubtitle: 'Packages and installers fetched automatically from the latest GitHub release.',
    latestVersion: 'Latest release',
    published: 'Published on',
    loading: 'Checking latest release on GitHub...',
    linuxTitle: 'Linux',
    linuxSubtitle: 'Native distro packages (.rpm, .deb) and universal formats (.AppImage, .flatpak)',
    windowsTitle: 'Windows',
    windowsSubtitle: 'Standard installer (Setup) and standalone portable executable',
    androidTitle: 'Android',
    androidSubtitle: 'Direct official APK or automatic updates through Obtainium',
    githubReleases: 'View GitHub Releases',
    noAssets: 'No direct package found in this release yet. Open the official GitHub Releases page.',
    download: 'Download',
    copyCmd: 'Copy command',
    copied: 'Copied!',
    releaseNotes: 'Release notes',
  },
} as const;

function getKindMeta(
  kind: ReleaseAssetKind,
  filename: string,
  lang: AppLanguage
): {
  title: string;
  subtitle: string;
  installCmd?: string;
} {
  if (kind === 'deb') {
    return {
      title: 'Pacote .deb',
      subtitle:
        lang === 'pt'
          ? 'Ubuntu, Debian, Linux Mint, Zorin OS, Pop!_OS'
          : 'Ubuntu, Debian, Linux Mint, Zorin OS, Pop!_OS',
      installCmd: `sudo apt install ./${filename}`,
    };
  }
  if (kind === 'rpm') {
    return {
      title: 'Pacote .rpm',
      subtitle:
        lang === 'pt'
          ? 'Fedora, Red Hat, openSUSE, Nobara'
          : 'Fedora, Red Hat, openSUSE, Nobara',
      installCmd: `sudo dnf install ./${filename}`,
    };
  }
  if (kind === 'appimage') {
    return {
      title: 'AppImage',
      subtitle:
        lang === 'pt'
          ? 'Portátil universal para qualquer distribuição Linux'
          : 'Universal portable binary for any Linux distro',
      installCmd: `chmod +x ${filename} && ./${filename}`,
    };
  }
  if (kind === 'flatpak') {
    return {
      title: 'Flatpak',
      subtitle:
        lang === 'pt'
          ? 'Pacote isolado via Flatpak'
          : 'Sandboxed Flatpak bundle',
      installCmd: `flatpak install --user ${filename}`,
    };
  }
  if (kind === 'tar.gz') {
    return {
      title: 'Arquivo .tar.gz',
      subtitle:
        lang === 'pt' ? 'Binário compactado para Linux' : 'Compressed Linux archive',
      installCmd: `tar -xzf ${filename}`,
    };
  }
  if (kind === 'setup.exe') {
    return {
      title: lang === 'pt' ? 'Instalador Windows (Setup .exe)' : 'Windows Installer (Setup .exe)',
      subtitle:
        lang === 'pt'
          ? 'Instalação tradicional com atalhos no Menu Iniciar'
          : 'Standard installer with Start Menu shortcuts',
    };
  }
  if (kind === 'portable.exe') {
    return {
      title: lang === 'pt' ? 'Versão Portátil (Portable .exe)' : 'Portable Version (Portable .exe)',
      subtitle:
        lang === 'pt'
          ? 'Execute direto de qualquer pasta ou pendrive'
          : 'Run directly from any folder or USB drive',
    };
  }
  if (kind === 'exe') {
    return {
      title: 'Executável Windows (.exe)',
      subtitle: lang === 'pt' ? 'Aplicativo Windows x64' : 'Windows x64 executable',
    };
  }
  return {
    title: 'Android APK (.apk)',
    subtitle:
      lang === 'pt'
        ? 'Instalador oficial direto para Android'
        : 'Direct official Android installer',
  };
}

function LinuxAssetRow({
  item,
  lang,
}: {
  item: CategorizedReleaseAsset;
  lang: AppLanguage;
}) {
  const [copied, setCopied] = useState(false);
  const copy = COPY[lang];
  const meta = getKindMeta(item.kind, item.asset.name, lang);
  const sizeStr = formatBytes(item.asset.size, lang);

  const handleCopy = async () => {
    if (!meta.installCmd) return;
    try {
      await navigator.clipboard.writeText(meta.installCmd);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="rounded-xl border border-white/[0.08] bg-[#0B0B10] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#F472B6]">
              .{item.kind}
            </span>
            <h4 className="text-sm font-semibold text-white">{meta.title}</h4>
            {sizeStr && (
              <span className="font-mono text-xs text-zinc-500">· {sizeStr}</span>
            )}
          </div>
          <p className="mt-1 text-xs text-zinc-400">{meta.subtitle}</p>
        </div>

        <a
          href={item.asset.browser_download_url}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#FF2E93] to-[#C026D3] px-3.5 py-2 text-xs font-semibold text-white transition hover:brightness-110"
        >
          <ArrowDownToLine className="h-3.5 w-3.5" />
          <span>{copy.download}</span>
        </a>
      </div>

      {meta.installCmd && (
        <div className="flex items-center justify-between gap-2 rounded-lg border border-white/[0.06] bg-black/50 px-3 py-2">
          <div className="flex min-w-0 items-center gap-2">
            <Terminal className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
            <code className="truncate font-mono text-[11px] text-zinc-300">
              {meta.installCmd}
            </code>
          </div>
          <button
            type="button"
            onClick={() => void handleCopy()}
            className="inline-flex shrink-0 items-center gap-1 rounded px-2 py-1 text-[11px] font-medium text-zinc-400 hover:bg-white/5 hover:text-white cursor-pointer"
          >
            {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
            <span>{copied ? copy.copied : copy.copyCmd}</span>
          </button>
        </div>
      )}
    </div>
  );
}

function ReleaseNotesCollapsible({
  release,
  lang,
}: {
  release: GitHubLatestRelease | null;
  lang: AppLanguage;
}) {
  const copy = COPY[lang];
  if (!release?.body?.trim() || release.isFallback) return null;

  return (
    <details className="rounded-2xl border border-white/[0.08] bg-[#101016] px-5 py-4">
      <summary className="cursor-pointer text-sm font-semibold text-zinc-200 hover:text-white">
        {copy.releaseNotes} ({release.tag_name})
      </summary>
      <div className="mt-3 border-t border-white/[0.06] pt-3">
        <p className="whitespace-pre-wrap break-words font-sans text-xs sm:text-sm leading-relaxed text-zinc-300">
          {release.body.trim()}
        </p>
      </div>
    </details>
  );
}

export function EcosystemDownloadsGrid({app, lang}: EcosystemDownloadsGridProps) {
  const {release, groups, loading} = useGitHubRelease(app.repo);
  const copy = COPY[lang];
  const releasesHref = release?.html_url || app.releasesUrl;
  const publishedStr = formatReleaseDate(release?.published_at, lang);

  return (
    <section id="downloads" className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.08] pb-5">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            {copy.sectionTitle}
          </h2>
          <p className="mt-1.5 text-sm text-zinc-400">{copy.sectionSubtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-zinc-400">
          {loading ? (
            <span className="inline-flex items-center gap-2 text-zinc-300">
              <LoaderCircle className="h-3.5 w-3.5 animate-spin text-[#FF2E93]" />
              {copy.loading}
            </span>
          ) : (
            <>
              {release?.tag_name && (
                <span className="text-white font-semibold">
                  {copy.latestVersion}: <span className="text-[#F472B6]">{release.tag_name}</span>
                </span>
              )}
              {publishedStr && (
                <span>
                  · {copy.published} {publishedStr}
                </span>
              )}
            </>
          )}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* LINUX */}
        <article className="flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#101016] p-5 sm:p-6">
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#F472B6]">
                <Monitor className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{copy.linuxTitle}</h3>
                <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">
                  {copy.linuxSubtitle}
                </p>
              </div>
            </div>

            {loading && !release ? (
              <div className="flex items-center gap-2 rounded-xl border border-white/[0.07] bg-[#0B0B10] p-4 text-xs text-zinc-400">
                <LoaderCircle className="h-4 w-4 animate-spin text-[#FF2E93]" />
                {copy.loading}
              </div>
            ) : groups.linux.length > 0 ? (
              <div className="space-y-3">
                {groups.linux.map((item) => (
                  <LinuxAssetRow key={item.asset.browser_download_url} item={item} lang={lang} />
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-white/[0.07] bg-[#0B0B10] p-4 text-xs leading-relaxed text-zinc-400">
                {copy.noAssets}
              </div>
            )}
          </div>

          <div className="mt-5 border-t border-white/[0.06] pt-4">
            <a
              href={releasesHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 hover:text-white transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5 text-[#F472B6]" />
              <span>{copy.githubReleases}</span>
            </a>
          </div>
        </article>

        {/* WINDOWS */}
        <article className="flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#101016] p-5 sm:p-6">
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#F472B6]">
                <PanelsTopLeft className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{copy.windowsTitle}</h3>
                <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">
                  {copy.windowsSubtitle}
                </p>
              </div>
            </div>

            {loading && !release ? (
              <div className="flex items-center gap-2 rounded-xl border border-white/[0.07] bg-[#0B0B10] p-4 text-xs text-zinc-400">
                <LoaderCircle className="h-4 w-4 animate-spin text-[#FF2E93]" />
                {copy.loading}
              </div>
            ) : groups.windows.length > 0 ? (
              <div className="space-y-3">
                {groups.windows.map((item) => {
                  const meta = getKindMeta(item.kind, item.asset.name, lang);
                  const sizeStr = formatBytes(item.asset.size, lang);
                  return (
                    <div
                      key={item.asset.browser_download_url}
                      className="rounded-xl border border-white/[0.08] bg-[#0B0B10] p-4 flex flex-col justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="text-sm font-semibold text-white">{meta.title}</h4>
                          {sizeStr && (
                            <span className="font-mono text-xs text-zinc-500">{sizeStr}</span>
                          )}
                        </div>
                        <p className="mt-1 text-xs text-zinc-400">{meta.subtitle}</p>
                      </div>
                      <a
                        href={item.asset.browser_download_url}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#FF2E93] to-[#C026D3] px-3.5 py-2.5 text-xs font-semibold text-white transition hover:brightness-110"
                      >
                        <ArrowDownToLine className="h-3.5 w-3.5" />
                        <span>{copy.download}</span>
                      </a>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-xl border border-white/[0.07] bg-[#0B0B10] p-4 text-xs leading-relaxed text-zinc-400">
                {copy.noAssets}
              </div>
            )}
          </div>

          <div className="mt-5 border-t border-white/[0.06] pt-4">
            <a
              href={releasesHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 hover:text-white transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5 text-[#F472B6]" />
              <span>{copy.githubReleases}</span>
            </a>
          </div>
        </article>

        {/* ANDROID */}
        <article className="flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#101016] p-5 sm:p-6">
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#F472B6]">
                <Smartphone className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{copy.androidTitle}</h3>
                <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">
                  {copy.androidSubtitle}
                </p>
              </div>
            </div>

            {loading && !release ? (
              <div className="flex items-center gap-2 rounded-xl border border-white/[0.07] bg-[#0B0B10] p-4 text-xs text-zinc-400">
                <LoaderCircle className="h-4 w-4 animate-spin text-[#FF2E93]" />
                {copy.loading}
              </div>
            ) : groups.android.length > 0 ? (
              <div className="space-y-3">
                {groups.android.map((item) => {
                  const meta = getKindMeta(item.kind, item.asset.name, lang);
                  const sizeStr = formatBytes(item.asset.size, lang);
                  return (
                    <div
                      key={item.asset.browser_download_url}
                      className="rounded-xl border border-white/[0.08] bg-[#0B0B10] p-4 space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-sm font-semibold text-white">{meta.title}</h4>
                        {sizeStr && (
                          <span className="font-mono text-xs text-zinc-500">{sizeStr}</span>
                        )}
                      </div>
                      <p className="text-xs text-zinc-400">{meta.subtitle}</p>
                      <a
                        href={item.asset.browser_download_url}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#FF2E93] to-[#C026D3] px-3.5 py-2.5 text-xs font-semibold text-white transition hover:brightness-110"
                      >
                        <ArrowDownToLine className="h-3.5 w-3.5" />
                        <span>{copy.download} .apk</span>
                      </a>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-xl border border-white/[0.07] bg-[#0B0B10] p-4 text-xs leading-relaxed text-zinc-400">
                {copy.noAssets}
              </div>
            )}

            <ObtainiumGuideCard app={app} lang={lang} />
          </div>

          <div className="mt-5 border-t border-white/[0.06] pt-4">
            <a
              href={releasesHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 hover:text-white transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5 text-[#F472B6]" />
              <span>{copy.githubReleases}</span>
            </a>
          </div>
        </article>
      </div>

      <ReleaseNotesCollapsible release={release} lang={lang} />
    </section>
  );
}
