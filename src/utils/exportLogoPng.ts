/**
 * Exporta a identidade visual oficial do Pad2PS Controller em PNG.
 * Usa os arquivos oficiais de /logos (mesma arte dos icones do app, loja e Android).
 */

const ICON_SRC = '/logos/controller-logo.svg';

async function loadImage(src: string): Promise<HTMLImageElement> {
  const res = await fetch(src);
  if (!res.ok) {
    throw new Error(`Falha ao carregar ${src}`);
  }
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  try {
    return await new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error(`Falha ao desenhar ${src}`));
      img.src = url;
    });
  } finally {
    URL.revokeObjectURL(url);
  }
}

function downloadCanvas(canvas: HTMLCanvasElement, filename: string): void {
  canvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, 'image/png');
}

function accentColor(): string {
  if (typeof window === 'undefined') return '#FF2E93';
  return window.getComputedStyle(document.documentElement).getPropertyValue('--accent-color').trim() || '#FF2E93';
}

export async function exportLogoIconToPng(): Promise<void> {
  if (typeof document === 'undefined') return;
  const img = await loadImage(ICON_SRC);
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.drawImage(img, 0, 0, size, size);
  downloadCanvas(canvas, 'pad2ps-controller-icone-1024.png');
}

export async function exportLogoToPng(): Promise<void> {
  if (typeof document === 'undefined') return;
  const img = await loadImage(ICON_SRC);
  const width = 1024;
  const height = 340;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const iconSize = 240;
  ctx.drawImage(img, 44, 50, iconSize, iconSize);

  const accent = accentColor();
  let x = 320;
  const baseline = 208;

  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.font = '800 104px Orbitron, Outfit, "Plus Jakarta Sans", sans-serif';

  const parts: Array<[string, string]> = [
    ['Pad', '#FFFFFF'],
    ['2', accent],
    ['PS', '#FFFFFF'],
  ];
  for (const [text, color] of parts) {
    ctx.fillStyle = color;
    ctx.fillText(text, x, baseline);
    x += ctx.measureText(text).width;
  }

  ctx.font = '700 56px Outfit, "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#D4D4D8';
  ctx.fillText('Controller', x + 24, baseline);

  ctx.font = '600 26px Outfit, "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#A1A1AA';
  ctx.fillText('TRADUTOR VISUAL & DIAGNÓSTICO DE CONTROLES', 324, 270);

  downloadCanvas(canvas, 'pad2ps-controller-logo-1024.png');
}
