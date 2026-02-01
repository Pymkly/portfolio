import { Section } from "@/components/Section";

export const metadata = {
  title: "Preuves",
  description:
    "Preuves publiables sans démo : études de cas, schémas, métriques, process.",
};

export default function PreuvesPage() {
  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-3xl space-y-4">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Preuves (sans démo publique)
        </h1>
        <p className="text-muted">
          Quand les liens sont confidentiels, le plus important est de montrer
          la démarche, les décisions, et des résultats partageables.
        </p>
      </div>

      <Section title="Ce que je peux publier">
        <div className="grid gap-4 md:grid-cols-2">
          {[
            {
              title: "Études de cas anonymisées",
              desc: "Contexte, rôle, actions, résultats partageables, retours d’expérience.",
            },
            {
              title: "Schémas et flux",
              desc: "Diagrammes d’architecture, séquences, contrats d’API, sans données sensibles.",
            },
            {
              title: "Captures neutres (optionnel)",
              desc: "Observabilité, dashboards, ou écrans floutés, sans données client.",
            },
            {
              title: "Mini-projet neutre (optionnel)",
              desc: "Template public (API + tests + CI) démontrant la qualité sans reproduire un produit client.",
            },
          ].map((x) => (
            <div key={x.title} className="surface rounded-2xl p-6">
              <p className="text-sm font-semibold">{x.title}</p>
              <p className="mt-2 text-sm text-muted">{x.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="Si tu veux renforcer encore la crédibilité"
        subtitle="Facultatif, mais très efficace."
      >
        <div className="surface rounded-2xl p-6">
          <ul className="space-y-2 text-sm">
            {[
              "2–3 articles courts (checklist release, auth, structure API, etc.)",
              "1–2 recommandations (manager/colleague) même courtes",
              "1 template public (repo) avec CI, lint, tests, et README clair",
            ].map((x) => (
              <li key={x} className="flex gap-2">
                <span
                  aria-hidden
                  className="mt-2 h-1.5 w-1.5 rounded-full"
                  style={{ background: "var(--accent)" }}
                />
                <span>{x}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </div>
  );
}

