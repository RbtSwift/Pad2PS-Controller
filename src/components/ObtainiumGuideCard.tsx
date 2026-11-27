import {Check, ChevronDown, Copy, ExternalLink, Layers3} from 'lucide-react';
import {useState} from 'react';
import type {EcosystemAppMeta} from '../data/ecosystem';
import type {AppLanguage} from '../data/i18n';

interface ObtainiumGuideCardProps {
  app: EcosystemAppMeta;
  lang: AppLanguage;
}

const COPY = {
  pt: {
    title: 'Obtainium · Atualizações Automáticas',
    hint: 'Receba alertas e atualize direto pelas GitHub Releases sem precisar baixar novos APKs manualmente.',
    addBtn: 'Adicionar no Obtainium',
    copyBtn: 'Copiar URL do Repositório',
    copiedBtn: 'Copiado!',
    guideToggle: 'Guia rápido de instalação via Obtainium',
    step1Title: 'Passo 1 — Instale o Obtainium',
    step1Body: 'Baixe e instale o aplicativo gratuito Obtainium no seu Android pelo site oficial:',
    step1LinkText: 'obtainium.imranr.dev',
    step2Title: 'Passo 2 — Adicione o repositório',
    step2BodyBefore: 'Toque no botão "Adicionar no Obtainium" acima ou abra o app, vá em',
    step2Highlight: 'Adicionar App',
    step2BodyAfter: 'e cole a URL oficial do repositório:',
    step3Title: 'Passo 3 — Atualizações automáticas',
    step3BodyBefore: 'O Obtainium detectará automaticamente o',
    step3BodyMid: 'oficial das GitHub Releases. Toque em',
    step3Highlight: 'Adicionar',
    step3BodyAfter: 'para instalar e receber alertas sempre que uma nova versão for publicada.',
  },
  en: {
    title: 'Obtainium · Automatic Updates',
    hint: 'Get release alerts and update directly from GitHub Releases without downloading APKs manually.',
    addBtn: 'Add to Obtainium',
    copyBtn: 'Copy Repository URL',
    copiedBtn: 'Copied!',
    guideToggle: 'Quick Obtainium install & update guide',
    step1Title: 'Step 1 — Install Obtainium',
    step1Body: 'Download and install the free Obtainium app on your Android device from the official site:',
    step1LinkText: 'obtainium.imranr.dev',
    step2Title: 'Step 2 — Add the repository',
    step2BodyBefore: 'Tap "Add to Obtainium" above or open the app, go to',
    step2Highlight: 'Add App',
    step2BodyAfter: 'and paste the official repository URL:',
    step3Title: 'Step 3 — Automatic updates',
    step3BodyBefore: 'Obtainium will automatically detect the official',
    step3BodyMid: 'from GitHub Releases. Tap',
    step3Highlight: 'Add',
    step3BodyAfter: 'to install and receive alerts whenever a new version is published.',
  },
} as const;

export function ObtainiumGuideCard({app, lang}: ObtainiumGuideCardProps) {
  const [copied, setCopied] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const c = COPY[lang];

  const handleCopyRepo = async () => {
    try {
      await navigator.clipboard.writeText(app.repoUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="rounded-xl border border-[#FF2E93]/25 bg-[#FF2E93]/[0.05] p-4 space-y-3">
      <div className="space-y-1">
        <div className="flex items-center gap-2 text-xs font-semibold text-white">
          <Layers3 className="h-4 w-4 shrink-0 text-[#F472B6]" />
          <span>{c.title}</span>
        </div>
        <p className="text-xs leading-relaxed text-zinc-300">{c.hint}</p>
      </div>

      {/* Quick Actions: Deep Link + Copy Repo URL */}
      <div className="flex flex-col gap-2 sm:flex-row">
        <a
          href={app.obtainiumUrl}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#FF2E93]/40 bg-[#FF2E93]/15 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#FF2E93]/25"
        >
          <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#F472B6]" />
          <span>{c.addBtn}</span>
        </a>

        <button
          type="button"
          onClick={() => void handleCopyRepo()}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/15 bg-black/35 px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:border-white/30 hover:text-white cursor-pointer"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
          ) : (
            <Copy className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
          )}
          <span className={copied ? 'text-emerald-300 font-semibold' : ''}>
            {copied ? c.copiedBtn : c.copyBtn}
          </span>
        </button>
      </div>

      {/* Discrete Expandable Mini-Tutorial Accordion */}
      <div className="border-t border-white/[0.08] pt-2.5">
        <button
          type="button"
          onClick={() => setGuideOpen((prev) => !prev)}
          aria-expanded={guideOpen}
          className="flex w-full items-center justify-between gap-2 text-left text-xs font-medium text-zinc-300 hover:text-white transition-colors cursor-pointer"
        >
          <span>{c.guideToggle}</span>
          <ChevronDown
            className={`h-3.5 w-3.5 shrink-0 text-[#F472B6] transition-transform duration-150 ${
              guideOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        {guideOpen && (
          <ol className="mt-3 space-y-2.5 border-t border-white/[0.06] pt-3 text-xs leading-relaxed text-zinc-300">
            <li>
              <p className="font-semibold text-white">{c.step1Title}</p>
              <p className="mt-0.5 text-zinc-400">
                {c.step1Body}{' '}
                <a
                  href="https://obtainium.imranr.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[#F472B6] underline decoration-[#F472B6]/40 underline-offset-4 hover:text-white"
                >
                  {c.step1LinkText}
                </a>
              </p>
            </li>

            <li>
              <p className="font-semibold text-white">{c.step2Title}</p>
              <p className="mt-0.5 text-zinc-400">
                {c.step2BodyBefore}{' '}
                <strong className="text-zinc-200">{c.step2Highlight}</strong>{' '}
                {c.step2BodyAfter}
              </p>
              <code className="mt-1.5 block truncate rounded-md border border-white/[0.08] bg-black/50 px-2.5 py-1.5 font-mono text-[11px] text-zinc-200 select-all">
                {app.repoUrl}
              </code>
            </li>

            <li>
              <p className="font-semibold text-white">{c.step3Title}</p>
              <p className="mt-0.5 text-zinc-400">
                {c.step3BodyBefore}{' '}
                <code className="font-mono text-zinc-200">.apk</code>{' '}
                {c.step3BodyMid}{' '}
                <strong className="text-zinc-200">{c.step3Highlight}</strong>{' '}
                {c.step3BodyAfter}
              </p>
            </li>
          </ol>
        )}
      </div>
    </div>
  );
}
