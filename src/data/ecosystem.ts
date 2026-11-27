import type {AppLanguage} from './i18n';

export type EcosystemAppId = 'controller' | 'launcher' | 'connect' | 'dock';

export interface EcosystemFeature {
  title: string;
  description: string;
}

export interface EcosystemAppMeta {
  id: EcosystemAppId;
  route: '/controller' | '/launcher' | '/connect' | '/dock';
  name: string;
  repo: `RbtSwift/${string}`;
  repoUrl: string;
  releasesUrl: string;
  issuesUrl: string;
  obtainiumUrl: string;
  platforms: readonly string[];
  badge: Record<AppLanguage, string>;
  tagline: Record<AppLanguage, string>;
  summary: Record<AppLanguage, string>;
  description: Record<AppLanguage, string>;
  ctaLabel: Record<AppLanguage, string>;
  features: Record<AppLanguage, EcosystemFeature[]>;
}

export const ECOSYSTEM_LINKS = {
  discord: 'https://discord.gg/TWfKNvGkcj',
  email: 'contato@pad2ps.com.br',
  x: 'https://x.com/Pad2PS',
  pacoca: 'https://pacoca.net/@Pad2PS',
  website: 'https://www.pad2ps.com.br',
} as const;

export const ECOSYSTEM_APPS: Record<EcosystemAppId, EcosystemAppMeta> = {
  controller: {
    id: 'controller',
    route: '/controller',
    name: 'Pad2PS Controller',
    repo: 'RbtSwift/Pad2PS-Controller',
    repoUrl: 'https://github.com/RbtSwift/Pad2PS-Controller',
    releasesUrl: 'https://github.com/RbtSwift/Pad2PS-Controller/releases',
    issuesUrl: 'https://github.com/RbtSwift/Pad2PS-Controller/issues',
    obtainiumUrl: 'obtainium://add/https://github.com/RbtSwift/Pad2PS-Controller',
    platforms: ['Web', 'Linux', 'Windows', 'Android'],
    badge: {
      pt: 'Tradutor & Diagnóstico',
      en: 'Translator & Diagnostics',
    },
    tagline: {
      pt: 'Testador de controle online, guia visual e controle virtual Wi-Fi.',
      en: 'Online gamepad tester, visual button guide, and virtual Wi-Fi controller.',
    },
    summary: {
      pt: 'Testador de controle online, mapeamento de botões e tradução visual em tempo real de X-Input para PlayStation, Xbox e Switch, além de controle virtual Wi-Fi.',
      en: 'Online gamepad tester, button mapping, and real-time visual translation from X-Input to PlayStation, Xbox, and Switch, plus a virtual Wi-Fi controller.',
    },
    description: {
      pt: 'Conecte seu controle via USB ou Bluetooth e visualize cada entrada ao vivo com suporte a radar de analógicos, zona morta, treino de combos, overlay OBS e gerador de arquivos para emuladores.',
      en: 'Connect any controller via USB or Bluetooth and inspect every input live with stick drift radars, deadzone tuning, combo training, OBS overlays, and emulator config export.',
    },
    ctaLabel: {
      pt: 'Abrir Controller',
      en: 'Launch Controller',
    },
    features: {
      pt: [
        {
          title: 'Tradução Visual em Tempo Real',
          description: 'Converte instantaneamente botões Xbox/X-Input para PlayStation, PSP e Switch com diagrama interativo.',
        },
        {
          title: 'Diagnóstico & Radar de Drift',
          description: 'Analise precisão circular, polling rate, bouncing e ajuste a zona morta com visualização bruta vs. filtrada.',
        },
        {
          title: 'Overlay PiP & Suíte de Emuladores',
          description: 'Janela flutuante com Chroma Key para OBS Studio e exportação pronta para DuckStation, PCSX2 e RetroArch.',
        },
        {
          title: 'Controle Virtual Wi-Fi & Multiplataforma',
          description: 'Disponível diretamente no navegador, como app Desktop (Linux/Windows) e aplicativo nativo Android.',
        },
      ],
      en: [
        {
          title: 'Real-Time Visual Translation',
          description: 'Instantly translates Xbox/X-Input inputs to PlayStation, PSP, and Switch layouts on a live interactive SVG.',
        },
        {
          title: 'Diagnostics & Drift Radar',
          description: 'Inspect stick circularity, polling rate, button bounce, and tune deadzones with raw vs. filtered telemetry.',
        },
        {
          title: 'PiP Overlay & Emulator Suite',
          description: 'Floating Chroma Key window for OBS Studio plus one-click config export for DuckStation, PCSX2, and RetroArch.',
        },
        {
          title: 'Virtual Wi-Fi Pad & Cross-Platform',
          description: 'Runs directly in your browser or natively on Linux, Windows, and Android devices.',
        },
      ],
    },
  },
  launcher: {
    id: 'launcher',
    route: '/launcher',
    name: 'Pad2PS Launcher',
    repo: 'RbtSwift/Pad2PS-Launcher',
    repoUrl: 'https://github.com/RbtSwift/Pad2PS-Launcher',
    releasesUrl: 'https://github.com/RbtSwift/Pad2PS-Launcher/releases',
    issuesUrl: 'https://github.com/RbtSwift/Pad2PS-Launcher/issues',
    obtainiumUrl: 'obtainium://add/https://github.com/RbtSwift/Pad2PS-Launcher',
    platforms: ['Linux', 'Windows', 'Android'],
    badge: {
      pt: 'Central de Jogos',
      en: 'Game Hub',
    },
    tagline: {
      pt: 'Launcher estilo console para PC e Android com suporte total a controles.',
      en: 'Console-style launcher for PC and Android with full controller navigation.',
    },
    summary: {
      pt: 'Interface unificada estilo console de sala que organiza seus jogos de lojas e emuladores locais com capas automáticas e navegação 100% pelo gamepad.',
      en: 'Living-room console interface that unifies your PC and emulator libraries with automatic cover art and 100% gamepad navigation.',
    },
    description: {
      pt: 'Transforme seu computador ou dispositivo Android em um console dedicado. Reúna jogos da Steam, Heroic, Lutris e emuladores clássicos em uma única biblioteca limpa e responsiva ao controle.',
      en: 'Turn your PC or Android handheld into a dedicated console experience. Unify Steam, Heroic, Lutris, and classic emulators inside a fast, controller-first library.',
    },
    ctaLabel: {
      pt: 'Acessar / Baixar',
      en: 'Explore / Download',
    },
    features: {
      pt: [
        {
          title: 'Navegação 100% pelo Gamepad',
          description: 'Interface pensada para TV, monitor ou portátil, sem depender de mouse ou teclado após configurar.',
        },
        {
          title: 'Biblioteca Unificada & Emuladores',
          description: 'Integra atalhos locais da Steam, Heroic, Lutris, DuckStation, PCSX2 e outros emuladores configurados no dispositivo.',
        },
        {
          title: 'Capas & Metadados Automáticos',
          description: 'Organização visual com artes de capa, filtros rápidos e inicialização direta dos seus títulos.',
        },
        {
          title: 'Testador de Controle Integrado',
          description: 'Verifique botões e conexões antes de abrir o jogo sem precisar sair do launcher.',
        },
      ],
      en: [
        {
          title: '100% Gamepad Navigation',
          description: 'Designed from the ground up for couch TV, desktop, and handheld screens with zero mouse dependency.',
        },
        {
          title: 'Unified Library & Emulators',
          description: 'Brings together local shortcuts from Steam, Heroic, Lutris, DuckStation, PCSX2, and user-configured emulators.',
        },
        {
          title: 'Automatic Covers & Metadata',
          description: 'Clean visual library with automatic cover lookup, quick filters, and instant game launching.',
        },
        {
          title: 'Built-in Controller Tester',
          description: 'Verify inputs and connected pads right inside the launcher before jumping into a session.',
        },
      ],
    },
  },
  connect: {
    id: 'connect',
    route: '/connect',
    name: 'Pad2PS Connect',
    repo: 'RbtSwift/Pad2PS-Connect',
    repoUrl: 'https://github.com/RbtSwift/Pad2PS-Connect',
    releasesUrl: 'https://github.com/RbtSwift/Pad2PS-Connect/releases',
    issuesUrl: 'https://github.com/RbtSwift/Pad2PS-Connect/issues',
    obtainiumUrl: 'obtainium://add/https://github.com/RbtSwift/Pad2PS-Connect',
    platforms: ['Linux', 'Windows', 'Android'],
    badge: {
      pt: 'Integração Local',
      en: 'Local Sync',
    },
    tagline: {
      pt: 'Integração local entre PC e Android: arquivos, área de transferência, mídia e comandos.',
      en: 'Local PC-to-Android bridge for file sharing, clipboard sync, media controls, and remote actions.',
    },
    summary: {
      pt: 'Ponte direta na rede local entre seu PC e Android para transferir arquivos, sincronizar área de transferência, controlar mídia, rodar comandos remotos e consultar hardware.',
      en: 'Direct local-network bridge between PC and Android for file transfer, synced clipboard, media playback control, remote commands, and hardware specs.',
    },
    description: {
      pt: 'Conecte seu computador Linux ou Windows ao Android diretamente pela sua rede Wi-Fi local, sem nuvem externa e sem contas obrigatórias — velocidade de rede local com total privacidade.',
      en: 'Pair your Linux or Windows PC with Android directly over your local Wi-Fi network with no cloud relay or required accounts — full LAN speed and local-first privacy.',
    },
    ctaLabel: {
      pt: 'Acessar / Baixar',
      en: 'Explore / Download',
    },
    features: {
      pt: [
        {
          title: 'Transferência Rápida de Arquivos',
          description: 'Envie imagens, instaladores, saves ou pastas entre PC e Android em alta velocidade pela rede local.',
        },
        {
          title: 'Área de Transferência Sincronizada',
          description: 'Copie textos ou links em um dispositivo e cole instantaneamente no outro sem depender de mensageiros.',
        },
        {
          title: 'Controle de Mídia & Comandos Remotos',
          description: 'Pause músicas, ajuste volume ou dispare ações rápidas no computador diretamente pelo celular.',
        },
        {
          title: 'Monitoramento & Specs de Hardware',
          description: 'Consulte informações básicas do sistema, bateria e status da conexão local em tempo real.',
        },
      ],
      en: [
        {
          title: 'Fast Local File Transfer',
          description: 'Send screenshots, saves, installers, or folders between PC and Android over your local network.',
        },
        {
          title: 'Synced Clipboard',
          description: 'Copy text or links on one device and paste right away on the other without cloud workarounds.',
        },
        {
          title: 'Media Controls & Remote Commands',
          description: 'Play/pause media, control system volume, or trigger quick remote PC actions from your phone.',
        },
        {
          title: 'System & Hardware Specs',
          description: 'Inspect live local connection status, battery metrics, and host hardware specifications.',
        },
      ],
    },
  },
  dock: {
    id: 'dock',
    route: '/dock',
    name: 'Pad2PS Dock',
    repo: 'RbtSwift/Pad2PS-Dock',
    repoUrl: 'https://github.com/RbtSwift/Pad2PS-Dock',
    releasesUrl: 'https://github.com/RbtSwift/Pad2PS-Dock/releases',
    issuesUrl: 'https://github.com/RbtSwift/Pad2PS-Dock/issues',
    obtainiumUrl: '',
    platforms: ['GNOME Shell 45+', 'Wayland', 'X11'],
    badge: {
      pt: 'Linux · GNOME',
      en: 'Linux · GNOME',
    },
    tagline: {
      pt: 'Dock modular para GNOME Shell com menus no estilo Windows, macOS e GNOME.',
      en: 'Modular GNOME Shell dock with Windows, macOS and GNOME style menus.',
    },
    summary: {
      pt: 'Dock para GNOME com modo flutuante ou barra completa, quatro estilos de menu de aplicativos e suporte nativo a temas de ícones como o Reversal.',
      en: 'GNOME dock with floating or full-bar modes, four applications-menu styles, and native support for icon themes such as Reversal.',
    },
    description: {
      pt: 'Substitua a barra de favoritos por uma dock com cantos arredondados, ocultação inteligente, relógio, controles rápidos e pré-visualizações de janelas — tudo configurável em GTK4 com tradução PT-BR e EN.',
      en: 'Replace the favourites bar with a dock featuring rounded corners, intelligent hide, clock, quick settings and live window previews — fully configurable in GTK4 with PT-BR and EN translations.',
    },
    ctaLabel: {
      pt: 'Conhecer o Dock',
      en: 'Explore Dock',
    },
    features: {
      pt: [
        {
          title: 'Dois Modos de Barra com Troca Instantânea',
          description: 'Ilha flutuante com cantos arredondados ou barra completa na borda escolhida, com relógio, controles rápidos e indicadores de janela ativa.',
        },
        {
          title: 'Quatro Presets de Menu de Aplicativos',
          description: 'Windows 7, Windows 10, Windows 11 e GNOME/iOS com busca, pastas automáticas por categoria e seção de recomendados.',
        },
        {
          title: 'Ícones do Tema Ativo e Reversal',
          description: 'Resolução dinâmica via St.IconTheme, atualização instantânea em changed::icon-theme e enquadramento circular opcional para apps sem ícone próprio.',
        },
        {
          title: 'Preferências GTK4, Intellihide e Pré-visualizações',
          description: 'Cores, opacidade, raio, tamanho, posição, agrupamento de janelas e miniaturas ao vivo ao passar o mouse, em PT-BR e EN.',
        },
      ],
      en: [
        {
          title: 'Two Bar Modes, Switched Instantly',
          description: 'Rounded floating island or a full bar on the chosen edge, complete with clock, quick settings and active-window indicators.',
        },
        {
          title: 'Four Applications-Menu Presets',
          description: 'Windows 7, Windows 10, Windows 11 and GNOME/iOS with search, automatic category folders and a recommended section.',
        },
        {
          title: 'Active Theme Icons & Reversal',
          description: 'Dynamic resolution through St.IconTheme, instant refresh on changed::icon-theme and optional circular framing for apps without their own icon.',
        },
        {
          title: 'GTK4 Preferences, Intellihide & Previews',
          description: 'Colours, opacity, radius, size, edge, window grouping and live hover thumbnails, in PT-BR and EN.',
        },
      ],
    },
  },
};

export const ECOSYSTEM_LIST: EcosystemAppMeta[] = [
  ECOSYSTEM_APPS.controller,
  ECOSYSTEM_APPS.launcher,
  ECOSYSTEM_APPS.connect,
  ECOSYSTEM_APPS.dock,
];
