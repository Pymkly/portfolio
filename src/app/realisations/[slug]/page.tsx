import { notFound } from "next/navigation";
import { Button } from "@/components/Button";
import { Section } from "@/components/Section";
import { caseStudies, getCaseStudyBySlug } from "@/lib/caseStudies";

export async function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = getCaseStudyBySlug(slug);
  if (!c) return {};
  return {
    title: c.title,
    description: c.subtitle,
  };
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2 text-sm">
      {items.map((p) => (
        <li key={p} className="flex gap-2">
          <span
            aria-hidden
            className="mt-2 h-1.5 w-1.5 rounded-full"
            style={{ background: "var(--accent)" }}
          />
          <span>{p}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = getCaseStudyBySlug(slug);
  if (!c) notFound();

  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-3xl space-y-4">
        <p className="text-sm font-semibold text-muted">Étude de cas (NDA)</p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {c.title}
        </h1>
        <p className="text-muted">{c.subtitle}</p>

        <div className="flex flex-wrap gap-2">
          {c.tags.map((t) => (
            <span key={t} className="rounded-full px-2.5 py-1 text-xs surface">
              {t}
            </span>
          ))}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button href="/contact">Discuter d’un besoin similaire</Button>
          {c.links?.map((link) => (
            <Button
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
            >
              {link.label}
            </Button>
          ))}
          <Button href="/realisations" variant="secondary">
            Retour aux réalisations
          </Button>
        </div>
      </div>

      <Section title="Contexte" subtitle={c.context.confidentialite}>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="surface rounded-2xl p-6">
            <p className="text-sm font-semibold">Secteur</p>
            <p className="mt-1 text-sm text-muted">{c.context.secteur}</p>
          </div>
          <div className="surface rounded-2xl p-6">
            <p className="text-sm font-semibold">Équipe</p>
            <p className="mt-1 text-sm text-muted">{c.context.equipe}</p>
          </div>
          <div className="surface rounded-2xl p-6 md:col-span-2">
            <p className="text-sm font-semibold">Contexte</p>
            <p className="mt-1 text-sm text-muted">{c.context.contexte}</p>
          </div>
        </div>
      </Section>

      <Section title="Objectifs">
        <div className="surface rounded-2xl p-6">
          <List items={c.objectif} />
        </div>
      </Section>

      <Section title="Mon rôle">
        <div className="surface rounded-2xl p-6">
          <List items={c.role} />
        </div>
      </Section>

      <Section title="Stack">
        <div className="surface rounded-2xl p-6">
          <div className="flex flex-wrap gap-2">
            {c.stack.map((s) => (
              <span
                key={s}
                className="rounded-full px-2.5 py-1 text-xs surface"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </Section>

      <Section title="Actions">
        <div className="surface rounded-2xl p-6">
          <List items={c.actions} />
        </div>
      </Section>

      <Section title="Résultats (partageables)">
        <div className="surface rounded-2xl p-6">
          <List items={c.resultats} />
        </div>
      </Section>

      <Section title="Ce que je referais pareil / différemment">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="surface rounded-2xl p-6">
            <p className="text-sm font-semibold">Pareil</p>
            <div className="mt-3">
              <List items={c.retour.pareil} />
            </div>
          </div>
          <div className="surface rounded-2xl p-6">
            <p className="text-sm font-semibold">Différemment</p>
            <div className="mt-3">
              <List items={c.retour.differemment} />
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}

