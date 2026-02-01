import Image from "next/image";
import { Button } from "@/components/Button";
import { Section } from "@/components/Section";
import { site } from "@/lib/site";

export const metadata = {
  title: "À propos",
  description: "Parcours, approche produit, et manière de travailler.",
};

export default function AboutPage() {
  return (
    <div className="py-10 sm:py-14">
      <div className="">
        <div className="grid gap-8 md:grid-cols-[auto_1fr] md:items-start lg:gap-10">
          {/* Image */}
          <div className="mx-auto md:mx-0">
            <div className="relative h-40 w-40 overflow-hidden rounded-2xl sm:h-48 sm:w-48">
              <Image
                src="/images/profile/profile.jpg"
                alt="Photo de profil"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Contenu */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium surface border border-white/5">
              <span>🎓</span>
              <span className="text-muted">
                Enseignant en IA Générative (Estia France) & Chercheur (Master 2
                IA/Big Data - France/Italie)
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Architecte Web Full-stack & Expert en IA Agentique
              </h1>
              <p className="text-lg text-muted">
                J'accompagne les startups et PME dans la création de produits
                web robustes et l'intégration d'agents IA autonomes pour
                automatiser leur croissance.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Section
        title="Parcours"
        subtitle="International, adaptation, et focus sur la livraison."
      >
        <div className="surface rounded-2xl p-6 space-y-4">
          <p className="text-muted">
          Basé à Madagascar avec un parcours international (France, Italie), je cumule 3 ans d'expérience en entreprise sur des systèmes critiques. Ma double casquette de développeur Full-stack et de chercheur en IA me permet de concevoir des solutions qui ne sont pas seulement fonctionnelles, mais intelligentes.


          </p>
          <p className="text-muted">
          Co-auteur de l'article scientifique 'Agentic-AI pipeline architecture for Deep Farm', je transforme les concepts théoriques de l'IA (RAG, Multi-agents) en outils concrets pour le business. Mon engagement : une communication fluide en remote, un code testé et une architecture pensée pour durer.
          </p>
          <div className="pt-2">
            <Button
              href="https://zenodo.org/records/17960822"
              variant="secondary"
              className="text-xs"
            >
              Voir la publication sur Zenodo
            </Button>
          </div>
        </div>
      </Section>

      <Section title="Approche" subtitle="Simple, transparente, actionnable.">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              title: "Orientée business : ",
              desc: "Chaque ligne de code doit servir vos objectifs.",
            },
            {
              title: "Sérénité technique :",
              desc: "Tests, CI/CD et monitoring pour un produit qui tourne sans surveillance.",
            },
            {
              title: "Qualité",
              desc: "Tests ciblés, CI/CD, observabilité, et dette technique maîtrisée.",
            },
          ].map((x) => (
            <div key={x.title} className="surface rounded-2xl p-6">
              <p className="text-sm font-semibold">{x.title}</p>
              <p className="mt-2 text-sm text-muted">{x.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Disponibilité">
        <div className="surface rounded-2xl p-6">
          <p className="text-muted">
            Disponible pour des missions freelance (TPE/PME, startups) : MVP,
            intégrations, reprise/refacto, audits.
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <Button href="/contact">Me contacter</Button>
            <Button href="/realisations" variant="secondary">
              Voir les réalisations
            </Button>
          </div>
          <p className="mt-4 text-xs text-muted">
            Contact : {site.email} · {site.location}
          </p>
        </div>
      </Section>
    </div>
  );
}

