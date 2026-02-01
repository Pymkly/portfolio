export type CaseStudy = {
  slug: string;
  title: string;
  subtitle: string;
  tags: string[];
  context: {
    secteur: string;
    equipe: string;
    contexte: string;
    confidentialite: string;
  };
  objectif: string[];
  role: string[];
  stack: string[];
  actions: string[];
  resultats: string[];
  retour: {
    pareil: string[];
    differemment: string[];
  };
  links?: {
    label: string;
    url: string;
  }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "agriculture-intelligente-agentic-ai",
    title: "Deep Farm — Architecture Multi-Agents & RAG",
    subtitle: "Conception d'un système d'IA autonome pour l'aide à la décision en milieu agricole.",
    tags: ["Agentic AI", "Python", "RAG", "Innovation", "IoT"],
    context: {
      secteur: "AgriTech / Intelligence Artificielle",
      equipe: "Lead Tech en collaboration avec ESTIA France et ITUniversity",
      contexte: "Projet de recherche et développement (DEEP RICE) visant à créer un tuteur digital pour les agriculteurs malgaches.",
      confidentialite: "Projet public basé sur ma publication scientifique (JCIA 2025).",
    },
    objectif: [
      "Créer une architecture d'IA capable de traiter des données météo, documentaires et visuelles",
      "Mettre en place un système RAG pour interroger des bases de connaissances techniques",
      "Publier et valider l'architecture via une revue scientifique internationale"
    ],
    role: [
      "Conception de l'architecture 'Agentic AI' pipeline",
      "Développement des agents spécialisés (Météo, RAG, Analyse d'images)",
      "Rédaction de l'article de recherche présenté à la conférence JCIA 2025"
    ],
    stack: ["FastAPI (Python)", "LangChain", "pg_vector / Milvus", "Nomic (Embedding)", "IoT Sensors"],
    actions: [
      "Vectorisation de documents techniques pour permettre une réponse précise de l'IA (RAG)",
      "Implémentation d'un système multi-agents où chaque agent possède une expertise spécifique",
      "Mise en place d'une ingestion de données en temps réel provenant de capteurs de terrain",
      "Optimisation des prompts et de la récupération de données pour réduire les hallucinations de l'IA"
    ],
    resultats: [
      "Publication internationale validant l'architecture innovante du projet",
      "Réduction du temps d'accès aux informations critiques pour les utilisateurs finaux",
      "Preuve de concept fonctionnelle d'un système d'IA capable d'agir de manière autonome"
    ],
    retour: {
      pareil: [
        "Découpage par 'Agents' pour faciliter la maintenance et l'évolution",
        "Priorisation de la qualité des données (Vector DB) avant le choix du LLM",
        "Approche scientifique pour garantir la fiabilité des réponses"
      ],
      differemment: [
        "Tester plus d'architectures 'small language models' pour réduire les coûts de calcul",
        "Implémenter une boucle de feedback utilisateur plus directe pour affiner les agents"
      ]
    },
    links: [
      {
        label: "Lire l'article (Zenodo)",
        url: "https://zenodo.org/records/17960822"
      }
    ]
  },
  {
    slug: "plateforme-carriere-internationale-rapp",
    title: "RAPP — Portail Carrière Haute Visibilité",
    subtitle: "Développement d'une interface de recrutement dynamique pour un groupe mondial de marketing.",
    tags: ["C#", "Airtable", "Frontend", "B2B", "International"],
    context: {
      secteur: "Marketing & Publicité (UK/USA)",
      equipe: "Équipe produit distribuée internationalement",
      contexte: "Besoin d'une plateforme robuste et élégante pour centraliser les offres d'emploi du groupe.",
      confidentialite: "Projet public (URL disponible). Détails de l'architecture backend sous NDA.",
    },
    objectif: [
      "Garantir une interface utilisateur 'Pixel Perfect' conforme à l'identité de marque",
      "Synchroniser les données dynamiques entre le CMS (Airtable) et le site",
      "Assurer une performance optimale pour un trafic mondial"
    ],
    role: [
      "Développement full-stack de la page 'Advertising Jobs and Careers'",
      "Intégration et sécurisation des API tierces",
      "Collaboration en anglais avec des équipes créatives et techniques"
    ],
    stack: ["C#", "Airtable API", "JavaScript", "HTML5/CSS3"],
    actions: [
      "Développement d'une logique de filtrage dynamique des offres d'emploi en temps réel",
      "Mise en place d'un système de mapping de données entre Airtable et le front",
      "Optimisation du SEO et de l'accessibilité sur des supports multi-pays",
      "Tests rigoureux sur différents navigateurs pour garantir la stabilité"
    ],
    resultats: [
      "Livraison d'un produit utilisé par des milliers de candidats dans le monde",
      "Fluidité totale entre la gestion RH (Airtable) et l'affichage public",
      "Zéro incident majeur reporté lors de la mise en production"
    ],
    retour: {
      pareil: [
        "Communication constante avec les parties prenantes pour l'alignement visuel",
        "Utilisation d'outils de gestion de contenu flexibles (Airtable) pour l'autonomie du client",
        "Rigueur sur l'intégration responsive"
      ],
      differemment: [
        "Mettre en place des tests automatisés d'interface plus tôt dans le cycle",
        "Proposer des systèmes de cache plus agressifs pour les zones géographiques éloignées"
      ]
    },
    links: [
      {
        label: "Voir le site",
        url: "https://www.rapp.com/careers/"
      }
    ]
  },
  {
    slug: "digitalisation-processus-erp-pme",
    title: "ERP & Systèmes de Gestion — 15+ Clients",
    subtitle: "Modernisation et centralisation des flux de travail pour des entreprises de toutes tailles.",
    tags: ["React", "Java", "PHP", "ERP", "Productivité"],
    context: {
      secteur: "Industrie, Commerce et Services",
      equipe: "Développeur principal (CDI)",
      contexte: "Passage de processus manuels ou fragmentés à des solutions logicielles centralisées.",
      confidentialite: "Données clients anonymisées conformément aux clauses de confidentialité (NDA).",
    },
    objectif: [
      "Centraliser la gestion des stocks, de la facturation et des RH",
      "Fiabiliser les données pour aider les dirigeants dans leurs décisions",
      "Réduire le temps passé sur les tâches administratives répétitives"
    ],
    role: [
      "Analyse métier et modélisation de bases de données complexes",
      "Développement de modules front et back sur mesure",
      "Migration de données depuis d'anciens systèmes (legacy)"
    ],
    stack: ["React", "Spring Boot (Java)", "FastAPI", "MySQL/Postgres", "MongoDB"],
    actions: [
      "Conception de tableaux de bord (Dashboards) avec visualisation de données en temps réel",
      "Automatisation de la génération de documents (factures, rapports, fiches de paie)",
      "Sécurisation des accès par rôles (RBAC) pour protéger les données sensibles",
      "Accompagnement et formation des équipes pour faciliter l'adoption de l'outil"
    ],
    resultats: [
      "Gain de productivité mesurable dès les premiers mois d'utilisation",
      "Suppression des doublons et des erreurs de saisie manuelle",
      "Déploiement réussi pour 15 entreprises clientes, de la TPE à la Grande Entreprise"
    ],
    retour: {
      pareil: [
        "Focus sur l'expérience utilisateur (UX) pour des non-techniciens",
        "Choix de bases de données robustes et scalables",
        "Approche modulaire pour ajouter des fonctionnalités selon la croissance du client"
      ],
      differemment: [
        "Proposer systématiquement une version mobile dès le début du projet",
        "Intégrer plus tôt des briques d'IA pour l'analyse prédictive des ventes"
      ]
    }
  }
];

export function getCaseStudyBySlug(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}

