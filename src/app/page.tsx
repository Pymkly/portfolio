import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/Button";
import { Section } from "@/components/Section";
import { site } from "@/lib/site";

const offers = [
  {
    title: "Produits Web & MVP Intelligents",
    desc: "Conception de plateformes robustes intégrant nativement l'IA pour automatiser vos processus métier.",
    points: [
      "Architecture Fullstack (React / FastAPI / Spring)",
      "Intégration d'IA Générative & RAG",
      "Livraison itérative en 4–8 semaines",
    ],
  },
  {
    title: "Systèmes Multi-Agents (AI Agents)",
    desc: "Automatisation complexe par agents autonomes (météo, flux de données, analyse documentaire).",
    points: [
      "Agents spécialisés (Agentic AI pipeline)",
      "Traitement de données vectorielles (pg_vector, Milvus)",
      "Interconnexion IoT et Ingestion de données",
    ],
  },
  {
    title: "Expertise ERP & Systèmes Métier",
    desc: "Digitalisation de vos processus critiques avec une approche fiable et sécurisée.",
    points: [
      "Gestion de données complexes (SQL / NoSQL)",
      "Optimisation des flux de travail (Workflows)",
      "Sécurisation et Auth & Permissions avancées",
    ],
  },
  {
    title: "Audit & Stratégie IA",
    desc: "Analyse de votre écosystème pour identifier et intégrer les leviers d'intelligence artificielle.",
    points: [
      "Diagnostic technique et Quick wins",
      "Roadmap d'intégration IA personnalisée",
      "Expertise issue de travaux de recherche publiés",
    ],
  },
] as const;

const credibility = [
  { k: "Expérience : Projets d'envergure internationale", v: "Expertise prouvée sur des plateformes à haute visibilité (ex: RAPP.com) et des systèmes complexes (ERP, IoT). 3 ans en CDI au service de la performance de GE et PME." },
  { k: "Scope : Solutions Web Intelligentes (Fullstack & IA)", v: "Conception de A à Z (Front React / Back FastAPI & Spring Boot). Intégration native d'IA pour transformer vos outils web en véritables assistants décisionnels." },
  { k: "Méthode : Fiabilité & Innovation Continue", v: "Standard de qualité international : Tests automatisés, CI/CD et monitoring. Approche \"Agentic AI \" pour des systèmes autonomes et évolutifs." },
  { k: "Parcours : Expertise Académique & Recherche", v: "Master 2 IA/Big Data (France/Italie). Co-auteur de l'article scientifique \"Agentic-AI pipeline architecture for Deep Farm project\" présenté en 2025." },
] as const;

export default function HomePage() {
  return (
    <div className="py-10 sm:py-14">
      {/* Hero */}
      <section className="pb-10">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 md:grid-cols-[auto_1fr] md:items-start lg:gap-12">
            {/* Image */}
            <div className="mx-auto md:mx-0">
              <div className="relative h-48 w-48 overflow-hidden rounded-2xl sm:h-64 sm:w-64">
                <Image
                  src="/images/profile/profile.jpg"
                  alt="Photo de profil"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            {/* Contenu texte */}
            <div className="space-y-6">
              <p className="text-sm font-semibold text-muted">
                {site.title} · {site.location}
              </p>

              <h1
                className="text-3xl font-semibold tracking-tight sm:text-5xl"
                style={{ fontFamily: "var(--font-space), var(--font-inter)" }}
              >
                Propulsez votre entreprise avec des solutions web intelligentes : du développement Fullstack à l'intégration d'IA multi-agents pour automatiser votre croissance.
              </h1>

              <p className="text-muted">
                Focus sur le résultat : cadrage, itérations rapides, qualité, et une
                communication claire. Certaines réalisations sont anonymisées pour
                respecter la confidentialité.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button href="/contact">Discuter du besoin</Button>
                <Button href="/realisations" variant="secondary">
                  Voir les réalisations
                </Button>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {credibility.map((item) => (
                  <div key={item.k} className="surface rounded-2xl p-4">
                    <p className="text-sm font-semibold">{item.k}</p>
                    <p className="mt-1 text-sm text-muted">{item.v}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recherche & Publications */}
      <Section
        title="Recherche & Publications"
        subtitle="Contribution à l'état de l'art en intelligence artificielle et architectures multi-agents."
      >
        <div className="surface rounded-2xl p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="space-y-1">
              <h3 className="text-lg font-semibold tracking-tight">
                Agentic-AI pipeline architecture for Deep Farm project
              </h3>
              <p className="text-sm text-muted">
                Co-auteur · Présenté lors de conférences internationales en 2025
              </p>
            </div>
            <Button
              href="https://zenodo.org/records/17960822"
              variant="secondary"
              className="w-full md:w-auto"
              target="_blank"
              rel="noopener noreferrer"
            >
              Lire l'article sur Zenodo
            </Button>
          </div>
        </div>
      </Section>

      {/* Offre */}
      <Section
        title="Offre"
        subtitle="Une offre packagée pour avancer vite, réduire les risques, et livrer proprement."
      >
        <div className="grid gap-4 md:grid-cols-2">
          {offers.map((o) => (
            <div key={o.title} className="surface rounded-2xl p-6">
              <div className="space-y-2">
                <h3 className="text-lg font-semibold tracking-tight">
                  {o.title}
                </h3>
                <p className="text-sm text-muted">{o.desc}</p>
              </div>
              <ul className="mt-4 space-y-2 text-sm">
                {o.points.map((p) => (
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
            </div>
          ))}
        </div>
      </Section>

      {/* Études de cas */}
      <Section
        title="Études de cas"
        subtitle="Même sans démo publique, je peux partager le contexte, mon rôle, les décisions, et les résultats partageables."
      >
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              title: "Deep Farm — Architecture Multi-Agents & RAG",
              desc: "Conception d'un système d'IA autonome pour l'aide à la décision en milieu agricole.",
              href: "/realisations/agriculture-intelligente-agentic-ai",
            },
            {
              title: "RAPP — Portail Carrière Haute Visibilité",
              desc: "Développement d'une interface de recrutement dynamique pour un groupe mondial de marketing.",
              href: "/realisations/plateforme-carriere-internationale-rapp",
            },
            {
              title: "ERP & Systèmes de Gestion — 15+ Clients",
              desc: "Modernisation et centralisation des flux de travail pour des entreprises de toutes tailles.",
              href: "/realisations/digitalisation-processus-erp-pme",
            },
          ].map((c) => (
            <Link
              key={c.title}
              href={c.href}
              className="surface group rounded-2xl p-6 transition hover:-translate-y-0.5"
            >
              <h3 className="text-base font-semibold tracking-tight group-hover:underline">
                {c.title}
              </h3>
              <p className="mt-2 text-sm text-muted">{c.desc}</p>
              <p className="mt-4 text-sm font-semibold">Voir le détail</p>
            </Link>
          ))}
        </div>
      </Section>

      {/* Process */}
      <Section
        title="Process de collaboration"
        subtitle="Simple, transparent, orienté livraison."
      >
        <div className="grid gap-4 md:grid-cols-4">
          {[
            {
              title: "Découverte",
              desc: "Contexte, objectifs, contraintes, risques.",
            },
            {
              title: "Cadrage",
              desc: "Périmètre, priorités, plan d’itération.",
            },
            {
              title: "Itérations",
              desc: "Livraison continue, feedback, qualité.",
            },
            {
              title: "Suivi",
              desc: "Stabilisation, métriques, amélioration continue.",
            },
          ].map((s) => (
            <div key={s.title} className="surface rounded-2xl p-6">
              <p className="text-sm font-semibold">{s.title}</p>
              <p className="mt-2 text-sm text-muted">{s.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* À propos (court) */}
      <Section
        title="À propos"
        subtitle="Parcours international, adaptation, et exigence sur la livraison."
      >
        <div className="surface rounded-2xl p-6">
          <p className="text-muted">
          Développeur Fullstack & Expert IA basé à Madagascar. Avec 3 ans d'expérience internationale, j'accompagne les Startups et TPE/PME dans la création de produits web robustes, intelligents et centrés sur l'utilisateur.
          </p>
          <div className="mt-4">
            <Button href="/a-propos" variant="secondary">
              En savoir plus
            </Button>
          </div>
        </div>
      </Section>

      {/* CTA final */}
      <section className="py-10">
        <div className="surface rounded-3xl p-8 sm:p-10">
          <div className="mx-auto max-w-2xl space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Un besoin, une deadline, une contrainte ?
            </h2>
            <p className="text-muted">
              Pour un premier échange, j’ai surtout besoin de : objectif,
              deadline, contraintes techniques, et contexte (même incomplet).
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button href="/contact">Me contacter</Button>
              <Button href="/realisations" variant="secondary">
                Voir les études de cas
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

