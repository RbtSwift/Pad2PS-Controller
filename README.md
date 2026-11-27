# 🎮 Pad2PS Controller (`v1.0.7`)

Tradutor visual em tempo real e suíte avançada de diagnóstico de controles para **Web**, **PC (Linux/Windows)** e **Android** — o módulo de controle do ecossistema **Pad2PS**.

- App ID Android: `io.github.rbtswift.Pad2PS` (mantido entre versões para preservar atualizações e dados locais)
- Web: React 19 + Vite + Tailwind CSS v4 (PWA)
- Desktop: Electron 45 + electron-builder 26 (AppImage, `.deb`, `.rpm`, Flatpak, `Setup.exe`, `Portable.exe`)
- Android: Capacitor 6 + plugin nativo Java (APK/AAB)
- Repositório: <https://github.com/RbtSwift/Pad2PS-Controller>
- Portal do ecossistema: <https://www.pad2ps.com.br>

---

## ✨ Recursos principais

- **Múltiplos layouts interativos:** PS1, PS2, PS3, PSP, Xbox Series / PC e Nintendo Switch Pro.
- **Suíte de diagnóstico:** radar polar de drift e circularidade, zona morta configurável, teste de vibração (motores forte/fracos, dual-rumble), linearidade de gatilhos, polling rate, latência e detecção de *bouncing*.
- **Inspetor raw de hardware:** bytes `B0..B17`, eixos, nome do dispositivo e `VID:PID`.
- **Monitor de bateria:** `/sys/class/power_supply` e `upower` no Linux, PnP/Bluetooth no Windows e `InputDevice.getBatteryState()` no Android.
- **Janela flutuante (PiP) always-on-top** no Desktop, com seleção de Chroma Key para OBS.
- **Treinador de combos, biblioteca de códigos e exportação** em PNG/TXT, além de gerador de configuração para DuckStation, PCSX2, RPCS3 e PPSSPP.

## 📁 Estrutura do repositório

```text
src/ & public/            # Interface web (React + Vite) e assets do portal
desktop/                  # Shell Electron, empacotamento Linux/Windows e Flatpak
android/                  # Projeto Capacitor e app nativo Gradle
docs/                     # Arquitetura/manutenção e guia de lojas
api/                      # Função Vercel que lê as releases do GitHub
.github/workflows/        # Builds multiplataforma e publicação
```

## 📥 Download

- **Obtainium:** [adicionar Pad2PS Controller](https://apps.obtainium.imranr.dev/redirect.html?r=obtainium://add/https://github.com/RbtSwift/Pad2PS-Controller)
- **GitHub Releases:** [versão mais recente](https://github.com/RbtSwift/Pad2PS-Controller/releases)
- Assets: `.AppImage`, `.deb`, `.rpm`, `.flatpak`, `Setup.exe`, `Portable.exe`, `Android.apk`, `Android.aab`

## 🚀 Como compilar localmente

```bash
npm install
npm run lint                 # tsc --noEmit
npm run build                # build web em dist/

cd desktop && npm install
npm run pack:linux           # AppImage (electron-builder)
npm run pack:win             # Setup.exe + Portable.exe

cd ../android && npm install
npm run build && npx cap sync android
cd android && ./gradlew assembleRelease bundleRelease
```

A assinatura Android usa a keystore oficial do ecossistema (`CN=Pad2PS Admin`). As credenciais ficam em
`signing.properties` na raiz do repositório (permissão `600`, ignorado pelo Git) ou nas variáveis
`ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` e `ANDROID_KEY_PASSWORD`.

### 🖥️ Atualizar o app instalado no PC

No PC, o app roda como **Flatpak de usuário** (`io.github.rbtswift.Pad2PS`, sem `sudo` e sem AppImage).
Depois de cada release, atualize por aqui (usa o bundle mais recente em `artifacts/`, ou baixa da última
release com `--download`):

```bash
scripts/update-local-app.sh              # instala/atualiza o Flatpak de usuário
scripts/update-local-app.sh --download   # busca o .flatpak da última release no GitHub
```

## 📚 Guias do projeto

- [`docs/ARQUITETURA_E_MANUTENCAO.md`](docs/ARQUITETURA_E_MANUTENCAO.md) — mapa do código, rotas do portal, invariantes e rotina de manutenção.
- [`docs/GUIA_LOJAS_E_PENDENCIAS.md`](docs/GUIA_LOJAS_E_PENDENCIAS.md) — canais de distribuição, segredos esperados e pendências.
- [`MANUAL_EMPACOTAMENTO.md`](MANUAL_EMPACOTAMENTO.md) — empacotamento passo a passo por plataforma.

## 📄 Créditos e licença

Desenvolvido por **Pad2PS (Ravi Rosa)** — `pad2ps@eusolravi.com.br`
Repositório oficial: <https://github.com/RbtSwift/Pad2PS-Controller>
Licença MIT.

---

# 🇺🇸 Pad2PS Controller (English)

Real-time visual translator and advanced controller diagnostics suite for **Web**, **PC (Linux/Windows)**,
and **Android** — the controller module of the **Pad2PS** ecosystem.

- Android App ID: `io.github.rbtswift.Pad2PS` (kept stable so updates and local data survive)
- Web: React 19 + Vite + Tailwind CSS v4 (PWA)
- Desktop: Electron 45 + electron-builder 26 (AppImage, `.deb`, `.rpm`, Flatpak, `Setup.exe`, `Portable.exe`)
- Android: Capacitor 6 + native Java plugin (APK/AAB)
- Repository: <https://github.com/RbtSwift/Pad2PS-Controller>
- Ecosystem portal: <https://www.pad2ps.com.br>

## ✨ Highlights

- **Multiple interactive layouts:** PS1, PS2, PS3, PSP, Xbox Series / PC, and Nintendo Switch Pro.
- **Diagnostics suite:** polar drift and circularity radar, configurable deadzone, rumble tests (large/small motors, dual-rumble), trigger linearity, polling rate, latency, and button bounce detection.
- **Raw hardware inspector:** `B0..B17` bytes, axes, device name, and `VID:PID`.
- **Battery monitor:** `/sys/class/power_supply` and `upower` on Linux, PnP/Bluetooth on Windows, and `InputDevice.getBatteryState()` on Android.
- **Always-on-top picture-in-picture window** on Desktop with Chroma Key presets for OBS.
- **Combo trainer, code library, and exports** to PNG/TXT plus config generation for DuckStation, PCSX2, RPCS3, and PPSSPP.

## 📥 Download

- **Obtainium:** [add Pad2PS Controller](https://apps.obtainium.imranr.dev/redirect.html?r=obtainium://add/https://github.com/RbtSwift/Pad2PS-Controller)
- **GitHub Releases:** [latest version](https://github.com/RbtSwift/Pad2PS-Controller/releases)

## 🚀 Building locally

```bash
npm install && npm run lint && npm run build
cd desktop && npm install && npm run pack:linux
cd ../android && npm install && npm run build && npx cap sync android
cd android && ./gradlew assembleRelease bundleRelease
```

Android releases are signed with the shared ecosystem keystore (`CN=Pad2PS Admin`); credentials are read
from the git-ignored `signing.properties` at the repository root or from the
`ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, and `ANDROID_KEY_PASSWORD` environment variables.

### 🖥️ Updating the installed desktop app

On the PC the app runs as a **user Flatpak** (`io.github.rbtswift.Pad2PS`, no `sudo`, no AppImage).
After every release, refresh it here (uses the newest bundle in `artifacts/`, or downloads from the
latest release with `--download`):

```bash
scripts/update-local-app.sh              # installs/updates the user Flatpak
scripts/update-local-app.sh --download   # fetches the latest release .flatpak from GitHub
```

## 📚 Guides

- [`docs/ARQUITETURA_E_MANUTENCAO.md`](docs/ARQUITETURA_E_MANUTENCAO.md) — code map, portal routes, invariants, and maintenance routine.
- [`docs/GUIA_LOJAS_E_PENDENCIAS.md`](docs/GUIA_LOJAS_E_PENDENCIAS.md) — distribution channels, expected secrets, and open items.
- [`MANUAL_EMPACOTAMENTO.md`](MANUAL_EMPACOTAMENTO.md) — step-by-step packaging per platform.

## 📄 Credits and license

Built by **Pad2PS (Ravi Rosa)** — `pad2ps@eusolravi.com.br`
Official repository: <https://github.com/RbtSwift/Pad2PS-Controller>
MIT license.
