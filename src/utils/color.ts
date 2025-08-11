/* Color utilities */

export function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const result = /^#?([a-fA-F\d]{2})([a-fA-F\d]{2})([a-fA-F\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
}

export function rgbToHex(r: number, g: number, b: number): string {
  return "#" + [r, g, b].map(x => {
    const hex = x.toString(16);
    return hex.length === 1 ? "0" + hex : hex;
  }).join("");
}

export function lighten(hex: string, percent: number): string {
  const rgb = hexToRgb(hex);
  if (!rgb) return hex;

  const newR = Math.min(255, Math.floor(rgb.r + (255 - rgb.r) * percent));
  const newG = Math.min(255, Math.floor(rgb.g + (255 - rgb.g) * percent));
  const newB = Math.min(255, Math.floor(rgb.b + (255 - rgb.b) * percent));

  return rgbToHex(newR, newG, newB);
}
