import { Section } from "@/components/Section";

export const metadata = {
  title: "Design system",
  description: "Aperçu des composants et styles du portfolio.",
};

export default function DesignSystemPage() {
  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-3xl space-y-4">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Design system
        </h1>
        <p className="text-muted">
          Page technique interne pour visualiser rapidement typographies,
          surfaces, badges et mises en page. À retirer si inutile.
        </p>
      </div>

      <Section title="Surfaces" subtitle="Cartes, bordures, contrastes.">
        <div className="grid gap-4 md:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="surface rounded-2xl p-6">
              <p className="text-sm font-semibold">Surface</p>
              <p className="mt-2 text-sm text-muted">
                Texte secondaire pour valider la lisibilité.
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Badges" subtitle="Tags réutilisables (stack, domaines).">
        <div className="surface rounded-2xl p-6">
          <div className="flex flex-wrap gap-2">
            {["Full-stack", "Produit", "API", "Qualité", "International"].map(
              (t) => (
                <span
                  key={t}
                  className="rounded-full px-2.5 py-1 text-xs surface"
                >
                  {t}
                </span>
              ),
            )}
          </div>
        </div>
      </Section>
    </div>
  );
}

