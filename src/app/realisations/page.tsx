import Link from "next/link";
import { Section } from "@/components/Section";
import { caseStudies } from "@/lib/caseStudies";

export const metadata = {
  title: "Réalisations",
  description:
    "Études de cas anonymisées : contexte, rôle, actions et résultats partageables.",
};

export default function RealisationsPage() {
  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-3xl space-y-4">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Réalisations
        </h1>
        <p className="text-muted">
          Études de cas anonymisées (NDA). Je partage le contexte, mon rôle, les
          décisions techniques, et des résultats partageables.
        </p>
      </div>

      <Section
        title="Études de cas"
        subtitle="3 exemples représentatifs de mon travail : produit, API/intégrations, et collaboration distribuée."
      >
        <div className="grid gap-4 md:grid-cols-2">
          {caseStudies.map((c) => (
            <Link
              key={c.slug}
              href={`/realisations/${c.slug}`}
              className="surface group rounded-2xl p-6 transition hover:-translate-y-0.5"
            >
              <h2 className="text-lg font-semibold tracking-tight group-hover:underline">
                {c.title}
              </h2>
              <p className="mt-2 text-sm text-muted">{c.subtitle}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {c.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full px-2.5 py-1 text-xs surface"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-sm font-semibold">Voir le détail</p>
            </Link>
          ))}
        </div>
      </Section>
    </div>
  );
}

