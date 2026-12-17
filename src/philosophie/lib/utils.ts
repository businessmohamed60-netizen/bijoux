export const EASE = [0.22, 1, 0.36, 1] as const;

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

const BUTTON_VARIANTS = {
  gold:
    "bg-pgold-400 text-pforest-950 hover:bg-pgold-200 hover:shadow-[0_14px_34px_-12px_rgba(215,181,109,0.6)]",
  "outline-light":
    "border border-pgold-400/45 text-pcream-50 hover:border-pgold-300 hover:bg-pgold-400/10 hover:text-pgold-200",
  "outline-dark":
    "border border-pforest-900/35 text-pforest-900 hover:border-pforest-900 hover:bg-pforest-900 hover:text-pcream-50",
} as const;

const BUTTON_SIZES = {
  md: "px-7 py-4",
  sm: "px-5 py-2.5",
} as const;

export function buttonClasses(
  variant: keyof typeof BUTTON_VARIANTS = "gold",
  size: keyof typeof BUTTON_SIZES = "md",
  extra?: string,
) {
  return cn(
    "group inline-flex items-center justify-center gap-2 rounded-full text-[12px] font-normal uppercase tracking-[0.18em] transition-all duration-300 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pgold-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-pforest-950",
    BUTTON_VARIANTS[variant],
    BUTTON_SIZES[size],
    extra,
  );
}
