import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "accent" | "ghost";
type Size = "md" | "sm";

const VARIANTS: Record<Variant, string> = {
  primary: "bg-primary text-white hover:bg-primary-deep",
  accent: "bg-secondary text-white hover:bg-secondary-deep",
  secondary: "border border-line bg-white text-primary hover:bg-paper-deep",
  ghost: "text-ink-soft hover:bg-paper-deep hover:text-ink",
};

const SIZES: Record<Size, string> = {
  md: "min-h-11 px-5 text-sm",
  sm: "min-h-9 px-3 text-xs",
};

export function buttonStyles({ variant = "secondary", size = "md" }: { variant?: Variant; size?: Size } = {}) {
  return `inline-flex items-center justify-center gap-1.5 rounded-full font-medium transition disabled:cursor-not-allowed disabled:opacity-60 ${VARIANTS[variant]} ${SIZES[size]}`;
}

export function Button({
  variant = "secondary",
  size = "md",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
}) {
  return <button {...props} className={`${buttonStyles({ variant, size })} ${className}`} />;
}
