// WCAG 2 contrast ratio between two #rrggbb colours.

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const channel = parseInt(hex.slice(i, i + 2), 16) / 255;
    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(foreground: string, background: string): number {
  const [light, dark] = [luminance(foreground), luminance(background)].sort(
    (a, b) => b - a,
  );
  return (light + 0.05) / (dark + 0.05);
}

export type ContrastGrade = "All text" | "Large text only" | "Do not use";

export function contrastGrade(ratio: number): ContrastGrade {
  if (ratio >= 4.5) return "All text";
  if (ratio >= 3) return "Large text only";
  return "Do not use";
}
