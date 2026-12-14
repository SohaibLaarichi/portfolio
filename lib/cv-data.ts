export interface ProjectItem {
  name: string
  category: string
  featured?: boolean
  summary: string
  problem: string
  contribution: string
  technologies: string[]
  image?: string
  imageAlt?: string
  placeholderNote?: string
  link?: string
}

export interface ExperienceItem {
  company: string
  context?: string
  role: string
  location: string
  period: string
  responsibilities: string[]
}

export interface SkillGroup {
  category: string
  items: string[]
}

export interface EducationItem {
  degree: string
  school: string
  period: string
}

export const cvData = {
  header: {
    name: "Sohaib Laarichi",
    degree: "Ingénieur d'État en Informatique",
    title: "Développeur Full Stack Java / Spring Boot / React",
    tagline:
      "Je conçois et développe des applications web modernes, des API robustes et des solutions logicielles fiables.",
    city: "Casablanca / Marrakech",
    availability: "Disponible immédiatement — CDI",
    photo: "/moi-portrait.webp",
    cvUrl: "/CV_Sohaib_LaarichiFR.pdf",
  },
  about: [
    "Issu d’un parcours progressif alliant infrastructure systèmes et réseaux (BTS) et génie logiciel (Licence puis diplôme d’Ingénieur d’État à l’EMSI en 2026), j’aborde le développement web avec une vision complète de l’architecture applicative.",
    "J’accorde une importance particulière à la clarté du code, à la fiabilité des échanges de données et à l’automatisation des tests et des déploiements pour livrer des applications maintenables en équipe.",
  ],
  projects: [
    {
      name: "FireLIS",
      category: "HealthTech · Projet en entreprise (FireThunder)",
      featured: true,
      summary:
        "Logiciel de gestion de laboratoire médical couvrant les dossiers patients, les résultats d’analyses et la communication avec les automates.",
      problem:
        "Fiabiliser le traitement des analyses médicales et interconnecter le système avec les automates de laboratoire selon les standards de santé.",
      contribution:
        "Dans le cadre de mon stage PFE chez FireThunder, j’ai développé de nouveaux modules (Spring Boot 3, React 18, PostgreSQL), implémenté des API REST, intégré les normes FHIR R4 et ASTM, optimisé les requêtes SQL via Spring Data JPA, écrit des tests JUnit et conteneurisé les services avec Docker pour le déploiement sur Kubernetes.",
      technologies: ["Spring Boot 3", "React 18", "PostgreSQL", "FHIR R4", "ASTM", "Docker", "Kubernetes"],
      placeholderNote: "Aperçu non public — logiciel interne d’entreprise",
    },
    {
      name: "OpenShift Operations Portal",
      category: "FinOps & Cloud",
      summary:
        "Portail FinOps multi-clusters (Red Hat ACM) offrant une visibilité unifiée, l’audit des licences Red Hat, l’analyse des coûts et la prévision de ressources.",
      problem:
        "Centraliser le suivi des clusters OpenShift, la conformité des licences et l’optimisation des quotas sans requêter continuellement les clusters de production.",
      contribution:
        "Conception du backend Spring Boot 3 / PostgreSQL : collecte découplée de snapshots multi-clusters, comptage de licences Red Hat, moteur FinOps de rightsizing générant des manifestes ResourceQuota, prévisions linéaires à 30/60/90 jours, authentification Keycloak (OIDC/PKCE) fédérée LDAP et interface Angular.",
      technologies: ["Spring Boot 3", "PostgreSQL", "Keycloak OIDC", "Red Hat ACM", "Angular 18"],
    },
    {
      name: "Soukara",
      category: "E-commerce Full Stack",
      summary:
        "Plateforme e-commerce Full Stack conteneurisée avec rendu côté serveur (SSR) pour le référencement.",
      problem:
        "Allier une interface rapide et indexable par les moteurs de recherche à un backend structuré et portable.",
      contribution:
        "Développement du backend avec Spring Boot et PostgreSQL, du frontend Next.js en SSR et conteneurisation avec Docker.",
      technologies: ["Spring Boot", "Next.js SSR", "PostgreSQL", "Docker"],
      image: "/01-accueil-soukara.jpg",
      imageAlt: "Page d'accueil de la plateforme e-commerce Soukara",
    },
    {
      name: "PharmaLive",
      category: "Gestion d’officine",
      summary:
        "Application web de gestion de pharmacie couvrant les stocks, les ventes, les clients et les droits d’accès.",
      problem:
        "Centraliser les opérations quotidiennes d’une pharmacie dans une interface simple et sécurisée.",
      contribution:
        "Réalisation complète du projet d’ingénierie avec Java EE, MySQL et Bootstrap.",
      technologies: ["Java EE", "MySQL", "Bootstrap"],
      image: "/projects/pharmalive-dashboard.webp",
      imageAlt: "Tableau de bord de l’application PharmaLive",
      link: "https://github.com/Sohaib-Laarichi/PharmaLive",
    },
  ] satisfies ProjectItem[],
  experiences: [
    {
      company: "FireThunder",
      context: "FireLIS",
      role: "Ingénieur Logiciel Full Stack — Stage PFE",
      location: "Casablanca",
      period: "Février 2026 à août 2026",
      responsibilities: [
        "Développement de nouveaux modules pour FireLIS (dossiers patients, résultats d’analyses) avec Spring Boot 3, React 18 et PostgreSQL.",
        "Implémentation d’API REST et intégration des normes FHIR R4 et ASTM pour la communication avec les automates de laboratoire.",
        "Optimisation des requêtes SQL via Spring Data JPA.",
        "Conteneurisation des services avec Docker et déploiement sur Kubernetes.",
        "Écriture de tests unitaires et d’intégration (JUnit) au sein d’une équipe Scrum.",
      ],
    },
    {
      company: "HA Groupe",
      context: "Plateforme Mikhamdina",
      role: "Développeur Web Full Stack — Stage",
      location: "Marrakech",
      period: "Juillet 2025 à septembre 2025",
      responsibilities: [
        "Développement du frontend de la plateforme Mikhamdina avec React et Next.js : intégration des maquettes UI/UX, composants réutilisables et gestion de l’état.",
        "Consommation d’API Node.js / MongoDB et travail collaboratif sous GitFlow.",
      ],
    },
    {
      company: "Phone Dreams",
      role: "Développeur Logiciel Java — Stage",
      location: "Marrakech",
      period: "Juillet 2024 à septembre 2024",
      responsibilities: [
        "Développement d’une application desktop de gestion des clients et de suivi commercial en Java SE (Swing), connectée à une base MySQL.",
      ],
    },
  ] satisfies ExperienceItem[],
  skills: [
    {
      category: "Backend",
      items: ["Java", "Spring Boot 3", "Spring Security", "Spring Data JPA", "Hibernate", "API REST", "Maven", "FHIR R4", "ASTM"],
    },
    {
      category: "Frontend",
      items: ["React 18", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
    },
    {
      category: "Database",
      items: ["PostgreSQL", "MySQL", "MongoDB"],
    },
    {
      category: "DevOps & Qualité",
      items: ["Docker", "Kubernetes", "OpenShift", "Linux", "JUnit", "Git", "GitFlow", "Agile Scrum"],
    },
  ] satisfies SkillGroup[],
  education: [
    {
      degree: "Diplôme d’Ingénieur d’État en Informatique (Option MIAGE)",
      school: "EMSI, Marrakech",
      period: "2024 – 2026",
    },
    {
      degree: "Licence en Informatique",
      school: "Université Privée de Marrakech (UPM)",
      period: "2023 – 2024",
    },
    {
      degree: "BTS Systèmes et Réseaux",
      school: "Lycée Mohamed V, Essaouira",
      period: "2021 – 2023",
    },
  ] satisfies EducationItem[],
  certifications: [
    "Conteneurs avec Docker, Kubernetes et OpenShift (Coursera)",
    "Microservices Java évolutifs avec Spring Boot et Spring Cloud — Google Cloud (Coursera)",
    "Réseaux virtuels et sécurité Microsoft Azure (Coursera)",
  ],
  languages: [
    { name: "Arabe", level: "Langue maternelle" },
    { name: "Français", level: "Courant professionnel" },
    { name: "Anglais", level: "Technique, intermédiaire" },
  ],
  contact: {
    cta: "Discutons de votre prochain projet",
    email: "sohaiblaarichi112@gmail.com",
    phoneDisplay: "+212 7 01 82 01 01",
    phoneHref: "+212701820101",
    linkedin: "https://www.linkedin.com/in/laarichi-sohaib",
    github: "https://github.com/Sohaib-Laarichi",
    location: "Casablanca / Marrakech",
  },
}
