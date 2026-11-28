<div align="center">

<img src="https://www.pad2ps.com.br/logos/controller-logo.svg" alt="Pad2PS Controller" width="104" />

# Pad2PS Controller

**Tradutor visual em tempo real e suíte de diagnóstico de controles para Web, Linux, Windows e Android.**

[![Versão](https://img.shields.io/badge/vers%C3%A3o-1.0.7-EC4899?style=flat-square)](https://github.com/RbtSwift/Pad2PS-Controller/releases/latest)
[![Licença](https://img.shields.io/badge/licen%C3%A7a-MIT-A855F7?style=flat-square)](LICENSE)
[![Plataformas](https://img.shields.io/badge/plataformas-Web%20%C2%B7%20Linux%20%C2%B7%20Windows%20%C2%B7%20Android-121218?style=flat-square)](#-português)
[![Portal](https://img.shields.io/badge/portal-pad2ps.com.br-F472B6?style=flat-square)](https://pad2ps.com.br/controller)

[Português](#-português) · [English](#-english)

</div>

---

## 🇧🇷 Português

### Visão geral & ecossistema Pad2PS

O **Pad2PS Controller** é o módulo de controle do ecossistema **Pad2PS**: conecte qualquer gamepad por USB
ou Bluetooth e veja cada entrada traduzida ao vivo para o layout PlayStation, Xbox ou Switch, com
diagnóstico completo de analógicos, gatilhos e botões — direto no navegador ou nos aplicativos nativos.

Ele faz parte da suíte gratuita e open-source **Pad2PS**, junto de:

- **[Pad2PS Launcher](https://github.com/RbtSwift/Pad2PS-Launcher)** — central de jogos estilo console.
- **[Pad2PS Connect](https://github.com/RbtSwift/Pad2PS-Connect)** — integração local entre PC e Android.
- **[Pad2PS Dock](https://github.com/RbtSwift/Pad2PS-Dock)** — dock modular para GNOME Shell.

Portal oficial: **[pad2ps.com.br](https://pad2ps.com.br)** — a aplicação web do Controller roda em
**[pad2ps.com.br/controller](https://pad2ps.com.br/controller)** e o código do portal fica em
[RbtSwift/Pad2PS-Site](https://github.com/RbtSwift/Pad2PS-Site).

App ID Android: `io.github.rbtswift.Pad2PS` (mantido entre versões para preservar atualizações e dados locais).

### Principais recursos

- **Múltiplos layouts interativos:** PS1, PS2, PS3, PSP, Xbox Series / PC e Nintendo Switch Pro, com
  detecção automática do controle conectado.
- **Suíte de diagnóstico:** radar polar de drift e circularidade, zona morta configurável, teste de vibração
  (motores forte/fracos e dual-rumble), linearidade de gatilhos, polling rate, latência e detecção de *bouncing*.
- **Inspetor raw de hardware:** bytes `B0..B17`, eixos, nome do dispositivo e `VID:PID`.
- **Monitor de bateria:** `/sys/class/power_supply` e `upower` no Linux, PnP/Bluetooth no Windows e
  `InputDevice.getBatteryState()` no Android.
- **Janela flutuante (PiP) always-on-top** no Desktop, com presets de Chroma Key para OBS Studio.
- **Treinador de combos, biblioteca de códigos e exportação** em PNG/TXT, além de gerador de configuração
  para DuckStation, PCSX2, RPCS3 e PPSSPP.
- **Controle virtual Wi-Fi** e remapeamento de botões com presets (incluindo troca X/O estilo japonês).

### Instalação & atualizações

**1. Site oficial e GitHub Releases (recomendado)**

- Portal: **[pad2ps.com.br/controller](https://pad2ps.com.br/controller)**
- Releases: **[github.com/RbtSwift/Pad2PS-Controller/releases](https://github.com/RbtSwift/Pad2PS-Controller/releases)**

| Plataforma | Formatos |
| --- | --- |
| Web (PWA) | Abra o portal e instale pelo navegador |
| Linux | `.AppImage`, `.deb`, `.rpm`, `.flatpak`, `.tar.gz` |
| Windows | `Setup.exe`, `Portable.exe` |
| Android | `.apk`, `.aab` e atualizações via **Obtainium** |

**2. Android com Obtainium**

[Adicionar Pad2PS Controller ao Obtainium](https://apps.obtainium.imranr.dev/redirect.html?r=obtainium://add/https://github.com/RbtSwift/Pad2PS-Controller)
— o app acompanha cada release automaticamente, sem loja.

**3. Atualizar o app instalado no PC (Flatpak de usuário)**

No PC, o app roda como Flatpak de usuário (`io.github.rbtswift.Pad2PS`, sem `sudo` e sem AppImage). Depois
de cada release:

```bash
scripts/update-local-app.sh              # usa o bundle mais recente em artifacts/
scripts/update-local-app.sh --download   # baixa o .flatpak da última release
```

### Desenvolvimento & compilação local

```bash
npm install
npm run lint                 # tsc --noEmit
npm run build                # build web em dist/

cd desktop && npm install
npm run pack:linux           # AppImage (electron-builder)

cd ../android && npm install
npm run build && npx cap sync android
cd android && ./gradlew assembleRelease bundleRelease
```

A assinatura Android usa a keystore oficial do ecossistema (`CN=Pad2PS Admin`). As credenciais ficam em
`signing.properties` na raiz do repositório (permissão `600`, ignorado pelo Git) ou nas variáveis
`ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` e `ANDROID_KEY_PASSWORD`.

**Guias do projeto**

- [`docs/ARQUITETURA_E_MANUTENCAO.md`](docs/ARQUITETURA_E_MANUTENCAO.md) — mapa do código, rotas do portal, invariantes e rotina de manutenção.
- [`docs/GUIA_LOJAS_E_PENDENCIAS.md`](docs/GUIA_LOJAS_E_PENDENCIAS.md) — canais de distribuição, segredos esperados e pendências.
- [`MANUAL_EMPACOTAMENTO.md`](MANUAL_EMPACOTAMENTO.md) — empacotamento passo a passo por plataforma.

### Comunidade, suporte & créditos

- **Discord:** [discord.gg/TWfKNvGkcj](https://discord.gg/TWfKNvGkcj)
- **Issues:** [github.com/RbtSwift/Pad2PS-Controller/issues](https://github.com/RbtSwift/Pad2PS-Controller/issues)
- **Portal:** [pad2ps.com.br](https://pad2ps.com.br) · **X:** [@Pad2PS](https://x.com/Pad2PS) · **Paçoca:** [@Pad2PS](https://pacoca.net/@Pad2PS)
- **Contato:** [contato@pad2ps.com.br](mailto:contato@pad2ps.com.br)

Desenvolvido por **Pad2PS (Ravi Rosa)** sob licença **MIT**. Projeto independente, sem vínculo oficial com
Sony Interactive Entertainment, Microsoft ou Nintendo. Marcas citadas pertencem aos seus respectivos
proprietários e aparecem apenas como referência de compatibilidade.

---

## 🇬🇧 English

### Overview & Pad2PS ecosystem

**Pad2PS Controller** is the controller module of the **Pad2PS** ecosystem: connect any USB or Bluetooth
gamepad and watch every input translated live into PlayStation, Xbox or Switch layouts, with full analogue
stick, trigger and button diagnostics — in the browser or in the native apps.

It is part of the free, open-source **Pad2PS** suite, alongside:

- **[Pad2PS Launcher](https://github.com/RbtSwift/Pad2PS-Launcher)** — console-style game hub.
- **[Pad2PS Connect](https://github.com/RbtSwift/Pad2PS-Connect)** — local PC-to-Android bridge.
- **[Pad2PS Dock](https://github.com/RbtSwift/Pad2PS-Dock)** — modular GNOME Shell dock.

Official portal: **[pad2ps.com.br](https://pad2ps.com.br)** · Android App ID: `io.github.rbtswift.Pad2PS`

The portal source lives in [RbtSwift/Pad2PS-Site](https://github.com/RbtSwift/Pad2PS-Site); the Controller
web app is served at [pad2ps.com.br/controller](https://pad2ps.com.br/controller).
(kept stable so updates and local data survive).

### Highlights

- **Multiple interactive layouts:** PS1, PS2, PS3, PSP, Xbox Series / PC and Nintendo Switch Pro, with
  automatic controller detection.
- **Diagnostics suite:** polar drift and circularity radar, configurable deadzone, rumble tests (large/small
  motors and dual-rumble), trigger linearity, polling rate, latency and button bounce detection.
- **Raw hardware inspector:** `B0..B17` bytes, axes, device name and `VID:PID`.
- **Battery monitor:** `/sys/class/power_supply` and `upower` on Linux, PnP/Bluetooth on Windows and
  `InputDevice.getBatteryState()` on Android.
- **Always-on-top picture-in-picture window** on desktop with Chroma Key presets for OBS Studio.
- **Combo trainer, code library and exports** to PNG/TXT, plus config generation for DuckStation, PCSX2,
  RPCS3 and PPSSPP.
- **Virtual Wi-Fi pad** and button remapping with presets (including the Japanese X/O swap).

### Installation & updates

**1. Official website and GitHub Releases (recommended)**

- Portal: **[pad2ps.com.br/controller](https://pad2ps.com.br/controller)**
- Releases: **[github.com/RbtSwift/Pad2PS-Controller/releases](https://github.com/RbtSwift/Pad2PS-Controller/releases)**

| Platform | Formats |
| --- | --- |
| Web (PWA) | Open the portal and install it from the browser |
| Linux | `.AppImage`, `.deb`, `.rpm`, `.flatpak`, `.tar.gz` |
| Windows | `Setup.exe`, `Portable.exe` |
| Android | `.apk`, `.aab` and updates through **Obtainium** |

**2. Android with Obtainium**

[Add Pad2PS Controller to Obtainium](https://apps.obtainium.imranr.dev/redirect.html?r=obtainium://add/https://github.com/RbtSwift/Pad2PS-Controller)
— the app follows every release automatically, without a store.

**3. Updating the installed desktop app (user Flatpak)**

On the PC the app runs as a user Flatpak (`io.github.rbtswift.Pad2PS`, no `sudo`, no AppImage). After every
release:

```bash
scripts/update-local-app.sh              # uses the newest bundle in artifacts/
scripts/update-local-app.sh --download   # fetches the latest release .flatpak
```

### Development & local builds

```bash
npm install
npm run lint                 # tsc --noEmit
npm run build                # web bundle in dist/

cd desktop && npm install
npm run pack:linux           # AppImage (electron-builder)

cd ../android && npm install
npm run build && npx cap sync android
cd android && ./gradlew assembleRelease bundleRelease
```

Android releases are signed with the shared ecosystem keystore (`CN=Pad2PS Admin`); credentials are read from
the git-ignored `signing.properties` at the repository root or from `ANDROID_KEYSTORE_PASSWORD`,
`ANDROID_KEY_ALIAS` and `ANDROID_KEY_PASSWORD`.

**Project guides**

- [`docs/ARQUITETURA_E_MANUTENCAO.md`](docs/ARQUITETURA_E_MANUTENCAO.md) — code map, portal routes, invariants and maintenance routine.
- [`docs/GUIA_LOJAS_E_PENDENCIAS.md`](docs/GUIA_LOJAS_E_PENDENCIAS.md) — distribution channels, expected secrets and open items.
- [`MANUAL_EMPACOTAMENTO.md`](MANUAL_EMPACOTAMENTO.md) — step-by-step packaging per platform.

### Community, support & credits

- **Discord:** [discord.gg/TWfKNvGkcj](https://discord.gg/TWfKNvGkcj)
- **Issues:** [github.com/RbtSwift/Pad2PS-Controller/issues](https://github.com/RbtSwift/Pad2PS-Controller/issues)
- **Portal:** [pad2ps.com.br](https://pad2ps.com.br) · **X:** [@Pad2PS](https://x.com/Pad2PS) · **Paçoca:** [@Pad2PS](https://pacoca.net/@Pad2PS)
- **Contact:** [contato@pad2ps.com.br](mailto:contato@pad2ps.com.br)

Built by **Pad2PS (Ravi Rosa)** under the **MIT** license. Independent project, not affiliated with Sony
Interactive Entertainment, Microsoft or Nintendo. Trademarks belong to their respective owners and appear only
as compatibility references.
