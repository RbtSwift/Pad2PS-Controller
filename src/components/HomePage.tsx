import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Github,
  Mail,
  MessageCircle,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import type {MouseEvent} from 'react';
import {
  ECOSYSTEM_APPS,
  ECOSYSTEM_LINKS,
  ECOSYSTEM_LIST,
  type EcosystemAppId,
} from '../data/ecosystem';
import type {AppLanguage} from '../data/i18n';
import {Pad2PSPortalLogo} from './Pad2PSLogo';
import {PortalNavbar} from './PortalNavbar';

interface HomePageProps {
  lang: AppLanguage;
  onChangeLang: (lang: AppLanguage) => void;
  onNavigate: (path: string, hash?: string) => void;
}

const COPY = {
  pt: {
    heroEyebrow: 'Ecossistema Pad2PS · Gratuito & Código Aberto',
    heroTitle: 'Seus controles, sua biblioteca e seus dispositivos conectados.',
    heroSubtitle:
      'O Pad2PS é um ecossistema gratuito e open-source que reúne tradutor visual e testador de controles, launcher estilo console, ponte local entre PC e Android e um dock completo para GNOME.',
    heroPrimaryCta: 'Testar Controle Online',
    heroSecondaryCta: 'Explorar Aplicativos',
    triadTitle: 'Quatro módulos integrados',
    appsEyebrow: 'Suíte Oficial',
    appsTitle: 'Quatro ferramentas criadas para jogar sem fricção',
    appsSubtitle:
      'Use o testador direto no navegador ou baixe os aplicativos nativos para Linux, Windows e Android — incluindo o dock para GNOME.',
    platformsLabel: 'Compatibilidade',
    githubRepo: 'Repositório GitHub',
    supportEyebrow: 'Suporte & Comunidade',
    supportTitle: 'Canais oficiais e código aberto',
    supportSubtitle:
      'Reporte bugs, acompanhe novidades ou fale diretamente com a comunidade do projeto.',
    discordTitle: 'Comunidade no Discord',
    discordDesc: 'Tire dúvidas sobre configurações, emuladores, controle virtual Wi-Fi e novos lançamentos.',
    discordCta: 'Entrar no Discord',
    issuesTitle: 'GitHub Issues',
    issuesDesc: 'Relate problemas técnicos ou sugira melhorias diretamente no repositório de cada aplicativo.',
    socialTitle: 'Redes & Contato Direto',
    socialDesc: 'Acompanhe atualizações oficiais ou envie uma mensagem para nossa equipe.',
    contactPageCta: 'Abrir formulário de contato',
    termsEyebrow: 'Privacidade & Termos de Uso',
    termsTitle: 'Local-first, gratuito e sem telemetria invasiva',
    termsLead:
      'Todo o ecossistema Pad2PS foi desenhado para funcionar localmente no seu hardware, respeitando sua privacidade e a autonomia dos seus arquivos.',
    termsPoints: [
      {
        title: 'Gratuito & Código Aberto',
        body: 'As aplicações do projeto são disponibilizadas gratuitamente com código-fonte público no GitHub sob inspeção da comunidade.',
      },
      {
        title: 'Zero Coleta Pessoal ou Telemetria',
        body: 'Não coletamos dados pessoais, histórico de jogos ou métricas invasivas. Preferências e calibrações ficam salvas apenas no seu dispositivo.',
      },
      {
        title: 'Execução Local & Responsabilidade',
        body: 'O Pad2PS não hospeda nem distribui jogos, ROMs ou arquivos BIOS. Marcas citadas como PlayStation, Xbox ou Nintendo são referências visuais de compatibilidade.',
      },
    ],
    fullTermsCta: 'Ler Termos Completos e Política de Privacidade (LGPD)',
    footerTagline:
      'Ecossistema Pad2PS — Projeto independente e open-source. Sem vínculo oficial com Sony Interactive Entertainment, Microsoft ou Nintendo.',
  },
  en: {
    heroEyebrow: 'Pad2PS Ecosystem · Free & Open Source',
    heroTitle: 'Your controllers, game library, and devices working together.',
    heroSubtitle:
      'Pad2PS is a free, open-source ecosystem uniting a real-time controller translator and tester, a console-style game launcher, a local PC-to-Android bridge, and a complete GNOME desktop dock.',
    heroPrimaryCta: 'Test Controller Online',
    heroSecondaryCta: 'Explore Apps',
    triadTitle: 'Four connected tools',
    appsEyebrow: 'Official Suite',
    appsTitle: 'Four focused applications built for effortless gaming',
    appsSubtitle:
      'Run the controller tester straight in your browser or download native builds for Linux, Windows, and Android — including the GNOME dock.',
    platformsLabel: 'Platforms',
    githubRepo: 'GitHub Repository',
    supportEyebrow: 'Support & Community',
    supportTitle: 'Official channels and open development',
    supportSubtitle:
      'Report bugs, follow development updates, or reach out directly to the community.',
    discordTitle: 'Discord Community',
    discordDesc: 'Ask about controller setup, emulators, virtual Wi-Fi gamepad, and upcoming builds.',
    discordCta: 'Join Discord',
    issuesTitle: 'GitHub Issues',
    issuesDesc: 'File bug reports or feature requests directly in each application repository.',
    socialTitle: 'Social & Direct Contact',
    socialDesc: 'Follow official announcements or reach the project maintainer directly.',
    contactPageCta: 'Open contact form',
    termsEyebrow: 'Privacy & Terms of Use',
    termsTitle: 'Local-first, free, and free of invasive telemetry',
    termsLead:
      'Every application in the Pad2PS ecosystem runs locally on your own devices, respecting your privacy and full ownership of your files.',
    termsPoints: [
      {
        title: 'Free & Open Source',
        body: 'All tools are released free of charge with public source code on GitHub for community inspection.',
      },
      {
        title: 'No Personal Data or Telemetry',
        body: 'We do not collect personal profiles, game history, or invasive telemetry. Calibration and settings remain strictly local.',
      },
      {
        title: 'Local Execution & Trademarks',
        body: 'Pad2PS never hosts or distributes games, ROMs, or BIOS files. Third-party trademarks like PlayStation, Xbox, or Nintendo appear strictly for layout reference.',
      },
    ],
    fullTermsCta: 'Read Full Terms of Use & Privacy Policy',
    footerTagline:
      'Pad2PS Ecosystem — Independent open-source project. Not affiliated with Sony Interactive Entertainment, Microsoft, or Nintendo.',
  },
} as const;

const APP_ICONS: Record<EcosystemAppId, {source: string; name: string}> = {
  controller: {source: '/logos/controller-logo.svg', name: 'Pad2PS Controller'},
  launcher: {source: '/logos/launcher-logo.png', name: 'Pad2PS Launcher'},
  connect: {source: '/logos/connect-logo.svg', name: 'Pad2PS Connect'},
  dock: {source: '/logos/dock.svg', name: 'Pad2PS Dock'},
};

function renderAppIcon(id: EcosystemAppId) {
  const {source, name} = APP_ICONS[id];
  return (
    <img
      src={source}
      alt={`Logo ${name}`}
      width={48}
      height={48}
      loading="lazy"
      className="h-12 w-12 shrink-0 rounded-xl object-contain"
    />
  );
}

export function HomePage({lang, onChangeLang, onNavigate}: HomePageProps) {
  const copy = COPY[lang];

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
        currentPath="/"
        onNavigate={onNavigate}
      />

      <main className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        {/* HERO SECTION */}
        <section className="py-14 sm:py-20 lg:py-24 border-b border-white/[0.07]">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#F472B6]">
                {copy.heroEyebrow}
              </p>

              <h1
                className="font-display font-extrabold tracking-tight text-white leading-[1.08]"
                style={{fontSize: 'clamp(2.2rem, 4.4vw, 3.65rem)'}}
              >
                {copy.heroTitle}
              </h1>

              <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-zinc-300">
                {copy.heroSubtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href="/controller"
                  onClick={(e) => handleRouteClick(e, '/controller')}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FF2E93] to-[#C026D3] px-6 py-3.5 text-sm sm:text-base font-bold text-white shadow-[0_0_28px_rgba(255,46,147,0.3)] transition hover:brightness-110"
                >
                  <span>{copy.heroPrimaryCta}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <a
                  href="/#aplicativos"
                  onClick={(e) => handleRouteClick(e, '/', 'aplicativos')}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-5 py-3.5 text-sm sm:text-base font-semibold text-zinc-200 transition hover:border-white/30 hover:bg-white/[0.06] hover:text-white"
                >
                  <span>{copy.heroSecondaryCta}</span>
                  <ArrowRight className="h-4 w-4 text-zinc-400" />
                </a>
              </div>
            </div>

            {/* Clean Architectural Ecosystem Summary Panel */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-[#101016] p-6 sm:p-7 space-y-5 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">
                  {copy.triadTitle}
                </p>

                <div className="divide-y divide-white/[0.07]">
                  {[
                    {
                      num: '01',
                      app: ECOSYSTEM_APPS.controller,
                    },
                    {
                      num: '02',
                      app: ECOSYSTEM_APPS.launcher,
                    },
                    {
                      num: '03',
                      app: ECOSYSTEM_APPS.connect,
                    },
                    {
                      num: '04',
                      app: ECOSYSTEM_APPS.dock,
                    },
                  ].map(({num, app}) => (
                    <a
                      key={app.id}
                      href={app.route}
                      onClick={(e) => handleRouteClick(e, app.route)}
                      className="group flex items-start gap-4 py-4 first:pt-1 last:pb-1 transition-colors"
                    >
                      <span className="font-mono text-xs font-bold text-[#F472B6] pt-0.5">
                        {num}.
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-bold text-white group-hover:text-[#F472B6] transition-colors">
                            {app.name}
                          </span>
                          <ArrowUpRight className="h-4 w-4 text-zinc-500 group-hover:text-white transition-colors" />
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                          {app.tagline[lang]}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3-APP ECOSYSTEM SHOWCASE */}
        <section
          id="aplicativos"
          className="scroll-mt-20 py-16 sm:py-20 border-b border-white/[0.07]"
        >
          <div id="downloads" className="scroll-mt-24 max-w-2xl space-y-3 mb-10 sm:mb-12">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#F472B6]">
              {copy.appsEyebrow}
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
              {copy.appsTitle}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-zinc-400">
              {copy.appsSubtitle}
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ECOSYSTEM_LIST.map((app) => (
              <article
                key={app.id}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#101016] p-6 sm:p-7 transition-colors hover:border-[#FF2E93]/40"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    {renderAppIcon(app.id)}
                    <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                      {app.badge[lang]}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <h3 className="font-display text-xl font-bold text-white">
                      {app.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-zinc-300">
                      {app.summary[lang]}
                    </p>
                  </div>

                  <div className="border-t border-white/[0.07] pt-4">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                      {copy.platformsLabel}
                    </p>
                    <p className="mt-1 text-xs font-medium text-zinc-200">
                      {app.platforms.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="mt-7 space-y-3">
                  <a
                    href={app.route}
                    onClick={(e) => handleRouteClick(e, app.route)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF2E93] to-[#C026D3] px-4 py-3 text-sm font-bold text-white transition hover:brightness-110"
                  >
                    <span>{app.ctaLabel[lang]}</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>

                  <a
                    href={app.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-2.5 text-xs font-medium text-zinc-300 transition hover:border-white/25 hover:text-white"
                  >
                    <Github className="h-3.5 w-3.5 text-zinc-400" />
                    <span>{copy.githubRepo}</span>
                    <ExternalLink className="h-3 w-3 text-zinc-500" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SUPPORT, COMMUNITY & CONTACTS */}
        <section
          id="suporte"
          className="scroll-mt-20 py-16 sm:py-20 border-b border-white/[0.07]"
        >
          <div className="max-w-2xl space-y-3 mb-10">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#F472B6]">
              {copy.supportEyebrow}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              {copy.supportTitle}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-zinc-400">
              {copy.supportSubtitle}
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* Discord */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#101016] p-6">
              <div className="space-y-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-400/25 bg-indigo-500/10 text-indigo-300">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-white">{copy.discordTitle}</h3>
                <p className="text-sm leading-relaxed text-zinc-400">
                  {copy.discordDesc}
                </p>
              </div>
              <a
                href={ECOSYSTEM_LINKS.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#F472B6] hover:text-white transition-colors"
              >
                <span>{copy.discordCta}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* GitHub Issues across 3 repositories */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#101016] p-6">
              <div className="space-y-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-zinc-200">
                  <Github className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-white">{copy.issuesTitle}</h3>
                <p className="text-sm leading-relaxed text-zinc-400">
                  {copy.issuesDesc}
                </p>
              </div>
              <div className="mt-5 space-y-2 border-t border-white/[0.07] pt-4 text-xs">
                {ECOSYSTEM_LIST.map((app) => (
                  <a
                    key={app.id}
                    href={app.issuesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-zinc-300 hover:text-white transition-colors"
                  >
                    <span>{app.name} · Issues</span>
                    <ExternalLink className="h-3 w-3 text-zinc-500" />
                  </a>
                ))}
              </div>
            </div>

            {/* Social Channels & Email */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#101016] p-6">
              <div className="space-y-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#FF2E93]/30 bg-[#FF2E93]/10 text-[#F472B6]">
                  <Mail className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-white">{copy.socialTitle}</h3>
                <p className="text-sm leading-relaxed text-zinc-400">
                  {copy.socialDesc}
                </p>
              </div>

              <div className="mt-5 space-y-2.5 border-t border-white/[0.07] pt-4 text-xs">
                <div className="flex flex-wrap gap-2">
                  <a
                    href={ECOSYSTEM_LINKS.x}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="X (@Pad2PS)"
                    className="group inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#0B0B10] px-3 py-1.5 text-zinc-300 hover:border-[#FF2E93]/40 hover:text-white transition-colors"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-3.5 w-3.5 shrink-0 transition-colors group-hover:text-[#FF2E93]"
                      aria-hidden="true"
                    >
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                    <span className="font-mono">X (@Pad2PS)</span>
                  </a>

                  <a
                    href={ECOSYSTEM_LINKS.pacoca}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Paçoca (@Pad2PS)"
                    className="group inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#0B0B10] px-3 py-1.5 text-zinc-300 hover:border-[#FF2E93]/40 hover:text-white transition-colors"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    >
                      <path
                        d="M5.5 6.2V18.2C5.5 20.0 8.4 21.3 12 21.3C15.6 21.3 18.5 20.0 18.5 18.2V6.2Z"
                        className="fill-zinc-400/20 stroke-current group-hover:fill-[#C68B59] group-hover:stroke-[#3B2314] transition-colors"
                        strokeWidth="1.4"
                        strokeLinejoin="round"
                      />
                      <ellipse
                        cx="12"
                        cy="6.2"
                        rx="6.5"
                        ry="2.6"
                        className="fill-zinc-300/35 stroke-current group-hover:fill-[#DDA574] group-hover:stroke-[#3B2314] transition-colors"
                        strokeWidth="1.4"
                      />
                      <path
                        d="M7.81 11.27 A1.75 2.2 0 1 1 7.81 13.13 L9.4 12.2 Z"
                        className="fill-current group-hover:fill-[#3B2314] transition-colors"
                      />
                      <path
                        d="M13.01 11.27 A1.75 2.2 0 1 1 13.01 13.13 L14.6 12.2 Z"
                        className="fill-current group-hover:fill-[#3B2314] transition-colors"
                      />
                      <path
                        d="M11.35 14.5 Q12 15.2 12.65 14.5"
                        className="stroke-current group-hover:stroke-[#3B2314] transition-colors"
                        strokeWidth="1.25"
                        strokeLinecap="round"
                      />
                      <path
                        d="M9.2 16.5 Q12 18.4 14.8 16.5"
                        className="stroke-current group-hover:stroke-[#3B2314] transition-colors"
                        strokeWidth="1.3"
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="font-mono">Paçoca (@Pad2PS)</span>
                  </a>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <a
                    href={`mailto:${ECOSYSTEM_LINKS.email}`}
                    className="font-mono text-zinc-300 hover:text-white underline decoration-white/20 underline-offset-4"
                  >
                    {ECOSYSTEM_LINKS.email}
                  </a>
                  <a
                    href="/contato-e-suporte"
                    onClick={(e) => handleRouteClick(e, '/contato-e-suporte')}
                    className="font-medium text-[#F472B6] hover:text-white"
                  >
                    {copy.contactPageCta} →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TERMS OF USE & PRIVACY SECTION */}
        <section id="termos" className="scroll-mt-20 py-16 sm:py-20">
          <div className="rounded-2xl border border-white/10 bg-[#101016] p-6 sm:p-10 space-y-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-2xl space-y-2.5">
                <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#F472B6]">
                  <ShieldCheck className="h-4 w-4" />
                  <span>{copy.termsEyebrow}</span>
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  {copy.termsTitle}
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-zinc-300">
                  {copy.termsLead}
                </p>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3 border-t border-white/[0.07] pt-7">
              {copy.termsPoints.map((point) => (
                <div key={point.title} className="space-y-2">
                  <h3 className="text-sm font-bold text-white">{point.title}</h3>
                  <p className="text-sm leading-relaxed text-zinc-400">
                    {point.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t border-white/[0.07] pt-5">
              <a
                href="/termos-de-uso"
                onClick={(e) => handleRouteClick(e, '/termos-de-uso')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#F472B6] hover:text-white transition-colors"
              >
                <Scale className="h-4 w-4" />
                <span>{copy.fullTermsCta}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* QUIET FOOTER */}
      <footer className="border-t border-white/[0.07] bg-[#07070A]">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="space-y-2">
            <Pad2PSPortalLogo size="sm" />
            <p className="max-w-xl text-xs leading-relaxed text-zinc-500">
              {copy.footerTagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-zinc-400">
            <a
              href="/controller"
              onClick={(e) => handleRouteClick(e, '/controller')}
              className="hover:text-white transition-colors"
            >
              Controller
            </a>
            <a
              href="/launcher"
              onClick={(e) => handleRouteClick(e, '/launcher')}
              className="hover:text-white transition-colors"
            >
              Launcher
            </a>
            <a
              href="/connect"
              onClick={(e) => handleRouteClick(e, '/connect')}
              className="hover:text-white transition-colors"
            >
              Connect
            </a>
            <a
              href="/dock"
              onClick={(e) => handleRouteClick(e, '/dock')}
              className="hover:text-white transition-colors"
            >
              Dock
            </a>
            <a
              href="/contato-e-suporte"
              onClick={(e) => handleRouteClick(e, '/contato-e-suporte')}
              className="hover:text-white transition-colors"
            >
              {lang === 'pt' ? 'Contato' : 'Contact'}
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
