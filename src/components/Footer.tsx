import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-16 border-t" style={{ borderColor: "var(--border)" }}>
      <div className="container-page py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="text-sm font-semibold tracking-tight">{site.name}</p>
            <p className="text-sm text-muted">
              Full-stack orienté produit · {site.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-sm">
            <Link className="text-muted hover:underline" href="/realisations">
              Réalisations
            </Link>
            <Link className="text-muted hover:underline" href="/a-propos">
              À propos
            </Link>
            <Link className="text-muted hover:underline" href="/contact">
              Contact
            </Link>
          </div>
        </div>

        <div className="mt-8 text-xs text-muted">
          <p>
            Certaines réalisations sont anonymisées pour respecter la
            confidentialité (NDA).
          </p>
        </div>
      </div>
    </footer>
  );
}

