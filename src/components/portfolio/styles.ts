const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-60";

export const buttonPrimary = `${base} bg-primary text-primary-foreground hover:shadow-soft`;
export const buttonOutline = `${base} border border-foreground/25 text-foreground hover:border-primary hover:text-primary`;
export const placeholderChip =
  "inline-flex items-center rounded-full border border-dashed border-foreground/25 px-3 py-1 text-xs text-muted-foreground";
