import Link from "next/link";
import { Button } from "@/components/Button";
import { Section } from "@/components/Section";
import { site } from "@/lib/site";

export const metadata = {
  title: "Contact",
  description: "Discutons de ton besoin : objectif, deadline, contraintes.",
};

function encodeMailtoBody(lines: string[]) {
  return encodeURIComponent(lines.join("\n"));
}

export default function ContactPage() {
  const subject = encodeURIComponent("Demande de mission · Portfolio");
  const body = encodeMailtoBody([
    "Bonjour,",
    "",
    "Je souhaite discuter d’un besoin.",
    "",
    "Objectif :",
    "Deadline :",
    "Contexte :",
    "Stack actuelle (si existante) :",
    "Budget (optionnel) :",
    "",
    "Merci,",
    "",
  ]);

  const mailto = `mailto:${site.email}?subject=${subject}&body=${body}`;

  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-3xl space-y-4">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Contact
        </h1>
        <p className="text-muted">
          Un échange court suffit pour cadrer : objectif, deadline, contraintes,
          et contexte. Je réponds rapidement avec une proposition claire.
        </p>
      </div>

      <Section title="Me contacter">
        <div className="surface rounded-2xl p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <p className="text-sm font-semibold">Email</p>
              <p className="text-sm text-muted">{site.email}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button href={mailto}>Envoyer un email</Button>
              {site.links.calendly ? (
                <Button href={site.links.calendly} variant="secondary">
                  Prendre un créneau
                </Button>
              ) : (
                <Button href="/contact#calendrier" variant="secondary">
                  Option calendrier
                </Button>
              )}
            </div>
          </div>
        </div>
      </Section>

      <Section
        title="Informations utiles"
        subtitle="Copie-colle ce format, même si tu n’as pas tout."
      >
        <div className="grid gap-4 md:grid-cols-2">
          <div className="surface rounded-2xl p-6">
            <p className="text-sm font-semibold">Pour cadrer rapidement</p>
            <ul className="mt-3 space-y-2 text-sm">
              {[
                "Objectif du produit / feature",
                "Deadline et contraintes (techniques, organisation)",
                "Contexte et utilisateurs",
                "Stack actuelle (si existante)",
                "Budget (optionnel) et modalités",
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

          <div className="surface rounded-2xl p-6">
            <p className="text-sm font-semibold">Ce que tu obtiens</p>
            <ul className="mt-3 space-y-2 text-sm">
              {[
                "Un retour rapide sur faisabilité et risques",
                "Une proposition de périmètre (MVP) et d’itération",
                "Un plan de livraison et un mode de suivi",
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
        </div>

        <div id="calendrier" className="mt-4 surface rounded-2xl p-6">
          <p className="text-sm font-semibold">Option calendrier</p>
          <p className="mt-2 text-sm text-muted">
            Si tu utilises Calendly (ou équivalent), mets ton lien dans{" "}
            <code className="rounded bg-black/5 px-1.5 py-0.5 dark:bg-white/10">
              src/lib/site.ts
            </code>{" "}
            (champ <code className="rounded bg-black/5 px-1.5 py-0.5 dark:bg-white/10">links.calendly</code>).
          </p>
          <p className="mt-3 text-sm text-muted">
            Sinon, un email suffit :{" "}
            <Link className="font-semibold hover:underline" href={mailto}>
              envoyer un message
            </Link>
            .
          </p>
        </div>
      </Section>
    </div>
  );
}

