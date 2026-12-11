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
  /** Libellé court pour le sommaire de la page. */
  navLabel: string;
  /** Délai de livraison confirmé par Neyla, s'il y en a un. */
  delivery?: string;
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
    navLabel: "Dreamin Africa 2025",
    delivery: "Sous 48 heures",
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
    navLabel: "Karate One Rabat",
    delivery: "Sous 48 heures",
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
    navLabel: "Gitex Africa",
    delivery: "Sous 48 heures",
    relatedService: { slug: "captation-evenementielle-maroc", label: "Captation d'événements au Maroc" },
  },
  {
    id: "casa-marathon-2025",
    title: "Casa Marathon 2025 : captation, drone et aftermovie",
    client: "Organisateur du Casa Marathon",
    city: "Casablanca",
    year: 2025,
    services: ["Captation d'événement", "Drone", "Aftermovie", "Réseaux sociaux"],
    intro:
      "Pour le Casa Marathon 2025, Neyla Production a couvert la course dans les rues de Casablanca : captation au sol, prises de vue par drone, contenus pour les réseaux sociaux et aftermovie.",
    challenge:
      "Un marathon se déroule sur un parcours de plusieurs kilomètres, avec des milliers de coureurs en mouvement et des moments forts qui ne se reproduisent pas : le départ, le passage dans la ville, les arrivées. Il fallait être au bon endroit à chaque instant.",
    solution:
      "Nous avons combiné des équipes au sol, placées aux points clés du parcours, et des images aériennes par drone pour montrer l'ampleur de la course dans la ville. Les contenus pour les réseaux sociaux ont été préparés en parallèle de l'aftermovie.",
    result:
      "L'organisateur a disposé d'une captation complète de la course, de contenus courts pour ses réseaux sociaux et d'un aftermovie qui résume la journée.",
    youtubeId: "OLXf04fiIKs",
    navLabel: "Casa Marathon 2025",
    relatedService: { slug: "captation-evenementielle-maroc", label: "Captation d'événements au Maroc" },
  },
  {
    id: "marathon-run-to-morrow-2026",
    title: "Marathon Run to Morrow 2026 : couverture complète de la course",
    client: "Organisateur du Marathon Run to Morrow",
    city: "Bouskoura",
    year: 2026,
    services: ["Captation d'événement", "Drone", "Aftermovie", "Réseaux sociaux"],
    intro:
      "Pour l'édition 2026 du Marathon Run to Morrow à Bouskoura, Neyla Production a assuré la couverture complète de la course : captation, drone, contenus pour les réseaux sociaux et aftermovie.",
    challenge:
      "Comme pour toute course, l'enjeu était de suivre des coureurs en mouvement sur un long parcours, tout en captant l'énergie du départ, l'effort et l'émotion des arrivées.",
    solution:
      "L'équipe a réparti ses caméras sur les moments clés de la course et utilisé le drone pour les vues d'ensemble. Les images ont été déclinées en contenus courts pour les réseaux sociaux et en aftermovie.",
    result:
      "L'organisateur a reçu une captation complète, un aftermovie de l'édition 2026 et des contenus prêts à publier sur ses réseaux sociaux.",
    youtubeId: "dS6se5XrTUg",
    navLabel: "Run to Morrow 2026",
    relatedService: { slug: "captation-evenementielle-maroc", label: "Captation d'événements au Maroc" },
  },
  {
    id: "salon-automobile-tanger",
    title: "Salon automobile de Tanger : vidéos, photos et contenus pour l'organisateur et un exposant",
    client: "Organisateur du salon et un exposant",
    city: "Tanger",
    services: ["Captation d'événement", "Shooting photo", "Réseaux sociaux"],
    intro:
      "Au Salon automobile de Tanger, Neyla Production a travaillé à la fois pour l'organisateur et pour un exposant : vidéos, photos et contenus pour les réseaux sociaux.",
    challenge:
      "Deux clients sur un même salon, avec des attentes différentes : l'organisateur voulait montrer l'ampleur et la fréquentation de l'événement, l'exposant voulait mettre en valeur ses véhicules et son stand.",
    solution:
      "Nous avons organisé le tournage et les prises de vue pour couvrir les deux besoins : des images d'ensemble du salon pour l'organisateur, des vidéos et photos centrées sur les modèles et le stand pour l'exposant, et des formats courts pour les réseaux sociaux de chacun.",
    result:
      "Chaque client a reçu ses propres vidéos, photos et contenus pour les réseaux sociaux, adaptés à sa communication.",
    youtubeId: "2lkVh-CPmqQ",
    navLabel: "Salon auto Tanger",
    relatedService: { slug: "captation-evenementielle-maroc", label: "Captation d'événements au Maroc" },
  },
  {
    id: "dreamin-africa-2026",
    title: "Dreamin Africa 2026 : un dispositif renforcé et des contenus pour les réseaux sociaux",
    client: "Dreamin Africa",
    city: "Casablanca",
    year: 2026,
    services: ["Captation d'événement", "Réseaux sociaux"],
    intro:
      "Après l'édition 2025, Dreamin Africa a de nouveau fait appel à Neyla Production pour son édition 2026 à Casablanca, avec un dispositif plus important.",
    challenge:
      "Reconduire la captation complète de l'événement, et y ajouter des contenus pensés pour les réseaux sociaux, publiables pendant et juste après l'événement.",
    solution:
      "Nous avons renforcé l'équipe et le matériel par rapport à 2025, et ajouté une production dédiée aux formats courts pour les réseaux sociaux, en plus de la captation des sessions.",
    result:
      "Un client qui revient d'une édition à l'autre : Dreamin Africa a reçu la captation de l'édition 2026 et des contenus courts pour faire vivre l'événement en ligne.",
    youtubeId: "fyRIb0gvMcE",
    navLabel: "Dreamin Africa 2026",
    relatedService: { slug: "captation-evenementielle-maroc", label: "Captation d'événements au Maroc" },
  },
];
