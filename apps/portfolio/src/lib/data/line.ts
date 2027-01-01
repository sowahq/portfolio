import type { OpenSourceStop, Stop } from "./types.js";

export const lineLead =
  "Quatre arrêts en pro, et une ligne 2 pour l'open source, ouverte en 2020. Elle cumule plus de 400 étoiles sur GitHub. Sous chaque arrêt, les correspondances : les technos du trajet.";

export const stops: Stop[] = [
  {
    title: "Fondation CGénial",
    href: "https://cgenial-connect.fr",
    period: "2026",
    role: "développeur full-stack & consultant tech · freelance",
    summary: [
      "CGénial Connect est la plateforme nationale qui met des milliers d'enseignants en lien avec des professionnels. J'ai repris la migration vers Svelte 5 à mi-chemin et je l'ai mise en ligne sans couper le site. Je m'occupe aussi du backend Symfony et des déploiements, et ",
      { mark: "l'hébergement coûte dix fois moins cher qu'avant" },
      ".",
    ],
    stack: ["SvelteKit", "TypeScript", "PHP", "Symfony", "MariaDB", "Docker", "CI/CD"],
    ongoing: true,
    note: "← toujours en cours",
  },
  {
    title: "Start-up logistique",
    period: "2025 – 2026",
    role: "CTO & développeur · freelance",
    summary: [
      "J'ai audité leur outil interne, puis ",
      { mark: "j'ai travaillé sur sa refonte" },
      " : le backend, le site web et l'appli mobile.",
    ],
    stack: ["Go", "SvelteKit", "Flutter", "Docker", "CI/CD"],
  },
  {
    title: "Plateforme de streaming",
    period: "2024 – 2025",
    role: "développeur full-stack",
    summary: [
      "Un service de vidéo à la demande que j'ai développé pour le web et le mobile. ",
      { mark: "L'image s'adapte toute seule à la connexion" },
      ", donc la lecture continue quand le réseau rame. Les vidéos sont protégées par DRM.",
    ],
    stack: ["Go", "SvelteKit", "Flutter", "PostgreSQL", "Prisma", "HLS", "DASH", "Widevine"],
  },
  {
    title: "OnGameCloud",
    href: "https://ongamecloud.com",
    period: "2024",
    role: "cofondateur & directeur technique",
    summary: [
      "Un hébergeur de serveurs Minecraft, Palworld, Rust et d'autres jeux. On choisissait son jeu et le serveur tournait quelques secondes après. ",
      { mark: "J'ai tout construit et exploité de A à Z" },
      " : les paiements, l'infra Docker, le site et l'appli mobile. Les joueurs l'ont noté 4,2/5 sur Trustpilot.",
    ],
    stack: ["Go", "SvelteKit", "Flutter", "Rust", "PostgreSQL", "Redis", "Docker"],
    note: "cofondé ↓",
  },
];

export const openSource: OpenSourceStop[] = [
  {
    title: "compress.lol",
    href: "https://compress.lol",
    period: "2025",
    role: "créateur",
    summary:
      "Compresser une vidéo dans le navigateur, sans l'envoyer nulle part. Plus de 2 000 personnes s'en servent chaque mois.",
    open: true,
    badge: "300+ étoiles",
  },
  {
    title: "Anclave",
    period: "2024",
    role: "architecte cloud",
    summary:
      "Le collectif derrière compress.lol. On y fait aussi zeste, pour le consentement aux cookies, et hangar, un stockage de fichiers compatible S3.",
    open: true,
  },
  {
    title: "Goscord",
    period: "2020 – 2024",
    role: "mainteneur principal",
    summary: "Une bibliothèque Go pour créer des bots Discord, que j'ai maintenue pendant trois ans et demi.",
    open: false,
  },
  {
    title: "Virtual Royaume",
    period: "2020 – 2023",
    role: "dev & coordinateur",
    summary: "Je coordonnais une équipe de devs bénévoles et je relisais leur code : API GraphQL, sites et bots.",
    open: false,
  },
  {
    title: "MoonlyClient",
    period: "2021 – 2022",
    role: "ingénieur logiciel",
    summary: "Un client Minecraft Bedrock amélioré, fait par rétro-ingénierie.",
    open: false,
  },
];
