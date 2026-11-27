import {useEffect, useState} from 'react';
import type {AppLanguage} from '../data/i18n';
import type {VisitorOS} from './useIsInstalledApp';

export interface GitHubReleaseAsset {
  name: string;
  browser_download_url: string;
  size: number;
  download_count?: number;
}

export interface GitHubLatestRelease {
  tag_name: string;
  name: string;
  html_url: string;
  published_at: string | null;
  body: string;
  assets: GitHubReleaseAsset[];
  isFallback?: boolean;
}

export type ReleaseAssetKind =
  | 'rpm'
  | 'deb'
  | 'appimage'
  | 'flatpak'
  | 'tar.gz'
  | 'setup.exe'
  | 'portable.exe'
  | 'exe'
  | 'apk';

export interface CategorizedReleaseAsset {
  asset: GitHubReleaseAsset;
  kind: ReleaseAssetKind;
  os: 'linux' | 'windows' | 'android';
}

export interface CategorizedReleaseGroups {
  linux: CategorizedReleaseAsset[];
  windows: CategorizedReleaseAsset[];
  android: CategorizedReleaseAsset[];
}

const CACHE_TTL_MS = 5 * 60 * 1000;

function cacheKey(repo: string): string {
  return `pad2ps:gh-release:${repo}`;
}

function readCachedRelease(repo: string): GitHubLatestRelease | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(cacheKey(repo));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as {ts: number; data: GitHubLatestRelease};
    if (Date.now() - parsed.ts > CACHE_TTL_MS) {
      return null;
    }
    return parsed.data;
  } catch {
    return null;
  }
}

function writeCachedRelease(repo: string, data: GitHubLatestRelease): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(
      cacheKey(repo),
      JSON.stringify({ts: Date.now(), data})
    );
  } catch {
    // Ignore storage quota errors
  }
}

export function classifyReleaseAsset(filename: string): {
  kind: ReleaseAssetKind;
  os: 'linux' | 'windows' | 'android';
} | null {
  const lower = filename.toLowerCase();
  if (lower.endsWith('.blockmap') || lower.endsWith('.yml') || lower.endsWith('.yaml') || lower.endsWith('.sha256')) {
    return null;
  }
  if (lower.endsWith('.rpm')) return {kind: 'rpm', os: 'linux'};
  if (lower.endsWith('.deb')) return {kind: 'deb', os: 'linux'};
  if (lower.endsWith('.appimage')) return {kind: 'appimage', os: 'linux'};
  if (lower.endsWith('.flatpak')) return {kind: 'flatpak', os: 'linux'};
  if (lower.endsWith('.tar.gz') || lower.endsWith('.tar.xz')) return {kind: 'tar.gz', os: 'linux'};
  if (lower.endsWith('.apk')) return {kind: 'apk', os: 'android'};
  if (lower.endsWith('.exe')) {
    if (lower.includes('portable')) return {kind: 'portable.exe', os: 'windows'};
    if (lower.includes('setup') || lower.includes('installer')) return {kind: 'setup.exe', os: 'windows'};
    return {kind: 'exe', os: 'windows'};
  }
  return null;
}

export function groupReleaseAssets(
  release: GitHubLatestRelease | null | undefined
): CategorizedReleaseGroups {
  const groups: CategorizedReleaseGroups = {
    linux: [],
    windows: [],
    android: [],
  };

  if (!release?.assets?.length) {
    return groups;
  }

  for (const asset of release.assets) {
    const classified = classifyReleaseAsset(asset.name);
    if (!classified) continue;
    groups[classified.os].push({
      asset,
      kind: classified.kind,
      os: classified.os,
    });
  }

  const linuxOrder: ReleaseAssetKind[] = ['deb', 'rpm', 'appimage', 'flatpak', 'tar.gz'];
  groups.linux.sort(
    (a, b) => linuxOrder.indexOf(a.kind) - linuxOrder.indexOf(b.kind)
  );

  const winOrder: ReleaseAssetKind[] = ['setup.exe', 'portable.exe', 'exe'];
  groups.windows.sort(
    (a, b) => winOrder.indexOf(a.kind) - winOrder.indexOf(b.kind)
  );

  return groups;
}

export function getPrimaryAssetForVisitorOS(
  groups: CategorizedReleaseGroups,
  os: VisitorOS
): CategorizedReleaseAsset | null {
  if (os === 'android') {
    return groups.android[0] ?? null;
  }
  if (os === 'windows') {
    return (
      groups.windows.find((a) => a.kind === 'setup.exe') ??
      groups.windows[0] ??
      null
    );
  }
  // Linux or other desktop
  if (os === 'linux') {
    return (
      groups.linux.find((a) => a.kind === 'deb') ??
      groups.linux.find((a) => a.kind === 'appimage') ??
      groups.linux[0] ??
      null
    );
  }
  return (
    groups.windows[0] ??
    groups.linux[0] ??
    groups.android[0] ??
    null
  );
}

export function formatBytes(bytes: number, lang: AppLanguage): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '';
  const mb = bytes / (1024 * 1024);
  return `${new Intl.NumberFormat(lang === 'pt' ? 'pt-BR' : 'en-US', {
    maximumFractionDigits: 1,
  }).format(mb)} MB`;
}

export function formatReleaseDate(iso: string | null | undefined, lang: AppLanguage): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return new Intl.DateTimeFormat(lang === 'pt' ? 'pt-BR' : 'en-US', {
    dateStyle: 'medium',
  }).format(d);
}

export async function fetchGitHubLatestRelease(
  repo: string
): Promise<GitHubLatestRelease> {
  const cached = readCachedRelease(repo);
  if (cached && !cached.isFallback) {
    return cached;
  }

  const fallbackUrl = `https://github.com/${repo}/releases/latest`;
  try {
    const response = await fetch(
      `https://api.github.com/repos/${repo}/releases/latest`,
      {
        headers: {
          Accept: 'application/vnd.github+json',
        },
      }
    );

    if (!response.ok) {
      throw new Error(`GitHub API HTTP ${response.status}`);
    }

    const raw = (await response.json()) as Partial<GitHubLatestRelease>;
    const normalized: GitHubLatestRelease = {
      tag_name: raw.tag_name ?? '',
      name: raw.name ?? '',
      html_url: raw.html_url || fallbackUrl,
      published_at: raw.published_at ?? null,
      body: raw.body ?? '',
      assets: Array.isArray(raw.assets)
        ? raw.assets.filter(
            (a): a is GitHubReleaseAsset =>
              Boolean(a?.name) && Boolean(a?.browser_download_url)
          )
        : [],
      isFallback: false,
    };
    writeCachedRelease(repo, normalized);
    return normalized;
  } catch {
    return {
      tag_name: '',
      name: repo.split('/')[1] || 'Release',
      html_url: fallbackUrl,
      published_at: null,
      body: '',
      assets: [],
      isFallback: true,
    };
  }
}

export function useGitHubRelease(repo: string | null | undefined) {
  const [release, setRelease] = useState<GitHubLatestRelease | null>(() =>
    repo ? readCachedRelease(repo) : null
  );
  const [loading, setLoading] = useState<boolean>(Boolean(repo));
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    if (!repo) {
      setLoading(false);
      return;
    }

    let active = true;
    const cached = readCachedRelease(repo);
    if (cached && !cached.isFallback) {
      setRelease(cached);
      setLoading(false);
      setError(false);
      return;
    }

    setLoading(true);
    setError(false);

    fetchGitHubLatestRelease(repo)
      .then((data) => {
        if (!active) return;
        setRelease(data);
        setError(Boolean(data.isFallback));
      })
      .catch(() => {
        if (!active) return;
        setError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [repo]);

  return {
    release,
    groups: groupReleaseAssets(release),
    loading,
    error,
  };
}
