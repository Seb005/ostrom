import Link from "next/link";
import { type ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const styles: Record<Variant, string> = {
  primary:
    "bg-forest text-paper hover:bg-ink",
  secondary:
    "bg-transparent text-forest border border-forest/40 hover:bg-forest hover:text-paper",
  ghost:
    "bg-transparent text-ink/80 hover:text-forest underline underline-offset-4",
};

export function CTA({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  const base =
    "inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-colors";
  return (
    <Link href={href} className={`${base} ${styles[variant]} ${className}`}>
      {children}
      <span aria-hidden>→</span>
    </Link>
  );
}
