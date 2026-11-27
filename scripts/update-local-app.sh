#!/usr/bin/env bash
# Instala ou atualiza o Pad2PS Controller neste PC como Flatpak de usuário (sem sudo, sem AppImage).
#
# Uso:
#   scripts/update-local-app.sh                    # bundle mais recente em artifacts/
#   scripts/update-local-app.sh --download         # baixa o .flatpak da última release do GitHub
#   scripts/update-local-app.sh caminho.flatpak    # um bundle específico
#
# O app fica registrado como io.github.rbtswift.Pad2PS (instalação --user), com atalho exportado
# pelo próprio Flatpak em ~/.local/share/flatpak/exports/share/applications.
set -euo pipefail

REPO="RbtSwift/Pad2PS-Controller"
APP_ID="io.github.rbtswift.Pad2PS"
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

die() { printf 'erro: %s\n' "$*" >&2; exit 1; }

SRC=""
TMP_DIR=""
cleanup() {
  [[ -n "$TMP_DIR" && -d "$TMP_DIR" ]] && rm -rf "$TMP_DIR"
  return 0
}
trap cleanup EXIT

# Maior versão entre os bundles locais (Pad2PS-<versão>-x86_64.flatpak).
newest_local_bundle() {
  local best="" bestver="" f v
  while IFS= read -r f; do
    v="$(basename "$f" | sed -n 's/^Pad2PS-\([0-9][0-9.]*\)-x86_64\.flatpak$/\1/p')"
    [[ -z "$v" ]] && continue
    if [[ -z "$bestver" ]] || [[ "$(printf '%s\n%s\n' "$bestver" "$v" | sort -V | tail -1)" == "$v" ]]; then
      best="$f"
      bestver="$v"
    fi
  done < <(find "$ROOT/artifacts" -maxdepth 2 -name 'Pad2PS-*-x86_64.flatpak' -print 2>/dev/null)
  printf '%s' "$best"
}

resolve_source() {
  local arg="${1:-}"
  if [[ -n "$arg" && "$arg" != "--download" ]]; then
    [[ -f "$arg" ]] || die "bundle não encontrado: $arg"
    SRC="$arg"
    return
  fi

  if [[ "$arg" != "--download" && -d "$ROOT/artifacts" ]]; then
    SRC="$(newest_local_bundle)"
    [[ -n "$SRC" ]] && return
  fi

  command -v gh >/dev/null || die "nenhum bundle em artifacts/ e 'gh' não está instalado"
  TMP_DIR="$(mktemp -d)"
  gh release download --repo "$REPO" --pattern '*x86_64.flatpak' --dir "$TMP_DIR" --clobber >/dev/null \
    || die "falha ao baixar o bundle da última release de $REPO"
  SRC="$(find "$TMP_DIR" -name '*.flatpak' -print | head -1)"
  [[ -n "$SRC" ]] || die "a última release de $REPO não tem bundle .flatpak"
}

resolve_source "${1:-}"
[[ -f "$SRC" ]] || die "bundle de origem inválido: $SRC"

# Migração: remove instalação antiga por AppImage e o atalho apontando para ela.
LEGACY_APPIMAGE="${XDG_BIN_HOME:-$HOME/.local/bin}/Pad2PS-Controller.AppImage"
LEGACY_DESKTOP="${XDG_DATA_HOME:-$HOME/.local/share}/applications/pad2ps.desktop"
if [[ -f "$LEGACY_APPIMAGE" || -f "$LEGACY_DESKTOP" ]]; then
  rm -f "$LEGACY_APPIMAGE" "$LEGACY_DESKTOP"
  command -v update-desktop-database >/dev/null \
    && update-desktop-database "${XDG_DATA_HOME:-$HOME/.local/share}/applications" || true
  printf 'removida instalação antiga por AppImage\n'
fi

# O Flatpak recusa reinstalar o mesmo commit já instalado; nesse caso basta confirmar a versão.
if ! flatpak install --user --noninteractive --bundle "$SRC" 2>/dev/null; then
  flatpak --user info "$APP_ID" >/dev/null 2>&1 || die "falha ao instalar o bundle $SRC"
fi

VERSION="$(flatpak info "$APP_ID" | sed -n 's/^ *Versão: *//p')"
[[ -n "$VERSION" ]] || VERSION="desconhecida"
printf 'Pad2PS Controller %s instalado como Flatpak de usuário (%s)\n' "$VERSION" "$APP_ID"
