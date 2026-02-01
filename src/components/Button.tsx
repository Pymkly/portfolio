import Link from "next/link";
import { cn } from "@/lib/utils";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  target?: string;
  rel?: string;
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
  target,
  rel,
}: Props) {
  const base =
    "inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold transition outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--bg)]";

  const styles =
    variant === "primary"
      ? "text-white shadow-sm hover:opacity-95 active:opacity-90"
      : "surface hover:bg-[color:color-mix(in_oklab,var(--card)_85%,transparent)]";

  const style =
    variant === "primary"
      ? ({
          background:
            "linear-gradient(90deg, var(--accent) 0%, var(--accent-2) 100%)",
        } as const)
      : undefined;

  return (
    <Link
      href={href}
      className={cn(base, styles, className)}
      style={style}
      target={target}
      rel={rel}
    >
      {children}
    </Link>
  );
}

