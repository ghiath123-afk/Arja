// Determines appropriate text color for a given background
export function getContrastTextColor(bgColor: string): string {
  const darkColors = [
    "#1a1a1a",
    "#6B21A8",
    "#dc2626",
    "#2563eb",
    "#16a34a",
    "#f97316",
    "#1a2a4a",
    "#4a5d23",
  ];
  return darkColors.includes(bgColor) ? "#FFD700" : "#0f0e1a";
}

// Generate a short unique ID for patches
export function uid(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}
