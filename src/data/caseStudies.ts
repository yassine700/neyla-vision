// Études de cas publiées sur /etudes-de-cas.
// Uniquement des faits confirmés par Neyla Production (livrables, ville, client, délai).
// Les autres projets du portfolio restent listés en vidéo sous les études de cas.

export type CaseStudy = {
  id: string;
  title: string;
  client: string;
  city: string;
  year?: number;
  services: string[];
  intro: string;
  challenge: string;
  solution: string;
  result: string;
  youtubeId: string;
  relatedService: { slug: string; label: string };
};

export const caseStudies: CaseStudy[] = [
  {
    id: "dreamin-africa-2025",
    title: "Dreamin Africa 2025 : captation complète de l'événement",
    client: "Dreamin Africa",
    city: "Casablanca",
    year: 2025,
    services: ["Captation d'événement", "Montage vidéo"],
    intro:
      "Pour l'édition 2025 de Dreamin Africa à Casablanca, Neyla Production a assuré la captation complète de l'événement : les prises de parole sur scène et les temps forts entre les sessions.",
    challenge:
      "Un événement en direct ne laisse pas de seconde prise. Il fallait suivre chaque intervention du début à la fin, avec une image et un son exploitables, tout en captant l'ambiance et les échanges entre participants.",
    solution:
      "Une équipe de tournage Neyla Production a couvert l'événement sur place, puis les captations ont été montées en vidéos prêtes à diffuser par l'organisateur.",
    result: "Les vidéos ont été livrées sous 48 heures après l'événement.",
    youtubeId: "TJsticcbRI8",
    relatedService: { slug: "captation-evenementielle-maroc", label: "Captation d'événements au Maroc" },
  },
  {
    id: "karate-one-rabat-2026",
    title: "Karate One Premier League Rabat 2026 : contenus pour les réseaux sociaux",
    client: "FRMK — Fédération Royale Marocaine de Karaté",
    city: "Rabat",
    year: 2026,
    services: ["Contenus réseaux sociaux", "Tournage sportif"],
    intro:
      "Lors de l'étape Karate One Premier League de Rabat en 2026, Neyla Production a réalisé les contenus vidéo destinés aux réseaux sociaux, pour la Fédération Royale Marocaine de Karaté.",
    challenge:
      "Une compétition internationale avance vite : combats, finales et podiums s'enchaînent. Il fallait produire des vidéos courtes au rythme de l'événement pour alimenter les réseaux sociaux pendant la compétition.",
    solution:
      "Tournage des combats, des podiums et des coulisses, puis montage au format réseaux sociaux : vidéos courtes, verticales et lisibles sur mobile.",
    result: "Les contenus ont été livrés sous 48 heures.",
    youtubeId: "JUDtu2fOpTc",
    relatedService: { slug: "communication-digitale-casablanca", label: "Communication digitale et réseaux sociaux" },
  },
  {
    id: "gitex-africa",
    title: "Gitex Africa : vidéo pour l'organisateur du salon",
    client: "Gitex Africa",
    city: "Marrakech",
    services: ["Vidéo événementielle", "Montage vidéo"],
    intro:
      "Sur le salon Gitex Africa à Marrakech, Neyla Production a réalisé une vidéo pour l'organisateur de l'événement.",
    challenge:
      "Restituer en une vidéo courte l'ampleur et l'énergie d'un grand salon technologique : la foule, les stands, les démonstrations et les rencontres.",
    solution:
      "Tournage sur le salon (stands, visiteurs, temps forts), puis montage d'une vidéo destinée à la communication de l'organisateur.",
    result: "La vidéo a été livrée sous 48 heures.",
    youtubeId: "0M_1cuI7Ka0",
    relatedService: { slug: "captation-evenementielle-maroc", label: "Captation d'événements au Maroc" },
  },
];
