import Link from "next/link";
import { Logo } from "@/components/Logo";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/realisations", label: "Réalisations" },
  { href: "/preuves", label: "Preuves" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
] as const;

export function Header({ className }: { className?: string }) {
  return (
    <header className={cn("sticky top-0 z-20 backdrop-blur", className)}>
      <div className="container-page">
        <div className="flex h-16 items-center justify-between">
          <Logo />

          <nav className="flex items-center gap-1">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm text-muted hover:text-[color:var(--fg)] hover:surface"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
      <div
        aria-hidden
        className="h-px w-full"
        style={{ background: "var(--border)" }}
      />
    </header>
  );
}

