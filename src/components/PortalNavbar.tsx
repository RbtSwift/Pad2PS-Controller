import {ArrowUpRight, Menu, X} from 'lucide-react';
import {useState, type MouseEvent} from 'react';
import type {AppLanguage} from '../data/i18n';
import {Pad2PSPortalLogo} from './Pad2PSLogo';

export interface PortalNavbarProps {
  lang: AppLanguage;
  onChangeLang: (lang: AppLanguage) => void;
  currentPath: string;
  onNavigate: (path: string, hash?: string) => void;
}

const LABELS = {
  pt: {
    apps: 'Aplicativos',
    support: 'Suporte',
    terms: 'Termos',
    testOnline: 'Testar Controle Online',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
  },
  en: {
    apps: 'Apps',
    support: 'Support',
    terms: 'Terms',
    testOnline: 'Test Controller Online',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
} as const;

export function PortalNavbar({
  lang,
  onChangeLang,
  currentPath,
  onNavigate,
}: PortalNavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const copy = LABELS[lang];

  const handleLink = (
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
    setMobileOpen(false);
    onNavigate(path, hash);
  };

  const navItems: Array<{label: string; path: string; hash?: string}> = [
    {label: copy.apps, path: '/', hash: 'aplicativos'},
    {label: copy.support, path: '/', hash: 'suporte'},
    {label: copy.terms, path: '/', hash: 'termos'},
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/[0.08] bg-[#09090D]/85 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        {/* Left: Umbrella Portal Logo */}
        <a
          href="/"
          onClick={(e) => handleLink(e, '/')}
          className="shrink-0 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2E93]"
        >
          <Pad2PSPortalLogo />
        </a>

        {/* Center: Clean single-line anchor navigation */}
        <nav
          aria-label="Portal Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-400"
        >
          {navItems.map((item) => (
            <a
              key={item.hash ?? item.path}
              href={`${item.path}${item.hash ? `#${item.hash}` : ''}`}
              onClick={(e) => handleLink(e, item.path, item.hash)}
              className="whitespace-nowrap transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
          <span className="h-3.5 w-px bg-white/10" aria-hidden="true" />
          <a
            href="/launcher"
            onClick={(e) => handleLink(e, '/launcher')}
            className={`whitespace-nowrap transition-colors ${
              currentPath === '/launcher'
                ? 'text-[#F472B6] font-semibold'
                : 'hover:text-white'
            }`}
          >
            Launcher
          </a>
          <a
            href="/connect"
            onClick={(e) => handleLink(e, '/connect')}
            className={`whitespace-nowrap transition-colors ${
              currentPath === '/connect'
                ? 'text-[#F472B6] font-semibold'
                : 'hover:text-white'
            }`}
          >
            Connect
          </a>
          <a
            href="/dock"
            onClick={(e) => handleLink(e, '/dock')}
            className={`whitespace-nowrap transition-colors ${
              currentPath === '/dock'
                ? 'text-[#F472B6] font-semibold'
                : 'hover:text-white'
            }`}
          >
            Dock
          </a>
        </nav>

        {/* Right: Language switch + Primary CTA */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center rounded-lg border border-white/10 bg-[#121218] p-0.5 text-[11px] font-mono"
          >
            {(['pt', 'en'] as const).map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeLang(code)}
                  aria-pressed={active}
                  className={`px-2 py-1 rounded-md font-semibold uppercase transition-colors cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-[#FF2E93]/30 to-[#A855F7]/30 text-white'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {code === 'pt' ? 'PT-BR' : 'EN'}
                </button>
              );
            })}
          </div>

          <a
            href="/controller"
            onClick={(e) => handleLink(e, '/controller')}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#FF2E93] to-[#C026D3] px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-[0_0_24px_rgba(255,46,147,0.28)] transition hover:brightness-110 whitespace-nowrap"
          >
            <span>{copy.testOnline}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? copy.closeMenu : copy.openMenu}
            className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#121218] text-zinc-300 hover:text-white cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/[0.08] bg-[#0D0D12] px-5 py-4 space-y-3">
          <div className="grid grid-cols-2 gap-2 text-sm">
            {navItems.map((item) => (
              <a
                key={item.hash ?? item.path}
                href={`${item.path}${item.hash ? `#${item.hash}` : ''}`}
                onClick={(e) => handleLink(e, item.path, item.hash)}
                className="rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 py-2 text-zinc-300 hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href="/launcher"
              onClick={(e) => handleLink(e, '/launcher')}
              className="rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 py-2 text-zinc-300 hover:text-white"
            >
              Pad2PS Launcher
            </a>
            <a
              href="/connect"
              onClick={(e) => handleLink(e, '/connect')}
              className="rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 py-2 text-zinc-300 hover:text-white"
            >
              Pad2PS Connect
            </a>
            <a
              href="/dock"
              onClick={(e) => handleLink(e, '/dock')}
              className="rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 py-2 text-zinc-300 hover:text-white"
            >
              Pad2PS Dock
            </a>
          </div>
          <a
            href="/controller"
            onClick={(e) => handleLink(e, '/controller')}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF2E93] to-[#C026D3] px-4 py-2.5 text-sm font-semibold text-white"
          >
            <span>{copy.testOnline}</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      )}
    </header>
  );
}
