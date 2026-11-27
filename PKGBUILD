pkgname=pad2ps
pkgver=1.0.7
pkgrel=1
pkgdesc='Pad2PS Controller — visual controller translator and diagnostic tool'
arch=('x86_64')
url='https://github.com/RbtSwift/Pad2PS-Controller'
license=('MIT')
depends=(
  'alsa-lib'
  'at-spi2-core'
  'cairo'
  'cups'
  'dbus'
  'expat'
  'gcc-libs'
  'glib2'
  'gtk3'
  'libdrm'
  'libx11'
  'libxcb'
  'libxcomposite'
  'libxdamage'
  'libxext'
  'libxfixes'
  'libxrandr'
  'libxrender'
  'libxss'
  'libxtst'
  'mesa'
  'nspr'
  'nss'
  'pango'
)
source=(
  "Pad2PS-${pkgver}-x86_64.tar.gz::https://github.com/RbtSwift/Pad2PS-Controller/releases/download/v${pkgver}/Pad2PS-${pkgver}-x86_64.tar.gz"
  "pad2ps.desktop::https://raw.githubusercontent.com/RbtSwift/Pad2PS-Controller/v${pkgver}/desktop/io.github.rbtswift.Pad2PS.desktop"
  "icon.png::https://raw.githubusercontent.com/RbtSwift/Pad2PS-Controller/v${pkgver}/desktop/icon.png"
)
sha256sums=(
  'c735b5c50dee30f47530fda71a2625cfe26714687b78edefb092e229ccc9efb7'
  '03487273265fe9acd99b2783c1ce2ae894d750497aa647ef80a43ff0290d34f0'
  'c7a00744076ded68233a59c3a211b7440ef3bce3293eec4c9baf3d3e43786da6'
)

package() {
  install -d "$pkgdir/opt/Pad2PS"
  cp -a "$srcdir/linux-unpacked/." "$pkgdir/opt/Pad2PS/"

  install -Dm755 /dev/stdin "$pkgdir/usr/bin/pad2ps" <<'EOF'
#!/bin/sh
exec /opt/Pad2PS/pad2ps --no-sandbox "$@"
EOF
  install -Dm644 "$srcdir/pad2ps.desktop" "$pkgdir/usr/share/applications/io.github.rbtswift.Pad2PS.desktop"
  install -Dm644 "$srcdir/icon.png" "$pkgdir/usr/share/icons/hicolor/512x512/apps/io.github.rbtswift.Pad2PS.png"
}
