// Pages villes (URL : /agence/<slug>). Chaque page doit rester réellement locale :
// secteurs, types d'événements, projets menés sur place. Pas d'adresse inventée :
// l'équipe est basée à Casablanca et se déplace.

export type CityPage = {
  slug: string;
  city: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  /** Projets réels réalisés dans la ville (laisser vide si aucun) */
  projects: string[];
  sectors: { title: string; text: string }[];
  /** Une phrase par service, adaptée à la ville */
  services: { slug: string; label: string; text: string }[];
  logistics: string;
  faqs: { question: string; answer: string }[];
};

const devisFaq = (city: string) => ({
  question: `Combien coûte une production vidéo ou un shooting à ${city} ?`,
  answer: `Chaque projet est chiffré sur mesure : durée de tournage, nombre de caméras, équipe mobilisée, post-production et frais de déplacement jusqu'à ${city}. Envoyez-nous votre brief via la page contact ou WhatsApp : nous revenons vers vous avec une proposition et un devis sous 24h ouvrées.`,
});

export const cityPages: CityPage[] = [
  {
    slug: "marrakech",
    city: "Marrakech",
    metaTitle: "Agence de Communication, Photographe & Production Vidéo à Marrakech | Neyla Production",
    metaDescription:
      "Production vidéo, captation d'événements, photographe et communication digitale à Marrakech : congrès, salons, hôtels et marques. Équipe Neyla Production, devis sous 24h.",
    h1: "Agence de communication, photographe et production vidéo à Marrakech",
    intro:
      "Marrakech accueille une grande partie des congrès, salons et événements internationaux organisés au Maroc, ainsi que de nombreux hôtels et marques haut de gamme. Neyla Production y filme vos événements, réalise vos contenus de marque et vos photos, avec une équipe qui se déplace depuis Casablanca.",
    projects: ["Gitex Africa, le salon technologique organisé chaque année à Marrakech"],
    sectors: [
      {
        title: "Congrès, salons et séminaires",
        text: "Captation multi-caméras des plénières, interviews d'intervenants et d'exposants, aftermovies et contenus pour les réseaux sociaux des organisateurs et des sponsors.",
      },
      {
        title: "Hôtellerie et tourisme",
        text: "Films de présentation, photos des chambres, des espaces et de la restauration, et contenus courts pour Instagram et TikTok, pensés pour donner envie de réserver.",
      },
      {
        title: "Lancements et soirées de marque",
        text: "Couverture photo et vidéo de vos lancements de produit, incentives et soirées d'entreprise, avec des images livrées pour vos réseaux et votre presse.",
      },
    ],
    services: [
      {
        slug: "captation-evenementielle-maroc",
        label: "Captation d'événements",
        text: "Conférences, salons et soirées filmés en multi-caméras, avec aftermovie et interviews.",
      },
      {
        slug: "production-video-casablanca",
        label: "Production vidéo",
        text: "Films de présentation pour hôtels, marques et entreprises installées à Marrakech, drone compris.",
      },
      {
        slug: "shooting-photo-corporate-casablanca",
        label: "Photographe",
        text: "Photos d'établissements, culinaires, portraits et couverture de vos événements.",
      },
      {
        slug: "communication-digitale-casablanca",
        label: "Communication digitale",
        text: "Stratégie de contenu et animation de vos réseaux sociaux avec des images produites sur place.",
      },
      {
        slug: "relations-presse-maroc",
        label: "Relations presse",
        text: "Communiqués et relations médias pour vos annonces et vos événements à Marrakech.",
      },
    ],
    logistics:
      "Notre équipe se déplace à Marrakech pour des tournages d'une journée comme pour des événements sur plusieurs jours. Le repérage, le transport du matériel et l'hébergement de l'équipe sont prévus et chiffrés dans le devis.",
    faqs: [
      devisFaq("Marrakech"),
      {
        question: "Pouvez-vous couvrir un événement de plusieurs jours à Marrakech ?",
        answer:
          "Oui. Pour un congrès ou un salon sur plusieurs jours, l'équipe reste sur place pendant toute la durée de l'événement afin de filmer chaque temps fort et de livrer les contenus au fil de l'eau si vous le souhaitez.",
      },
      {
        question: "Réalisez-vous des prises de vue aériennes à Marrakech ?",
        answer:
          "Oui, notre équipe compte un vidéaste droniste. Les vols sont planifiés en amont selon le lieu et les autorisations nécessaires.",
      },
    ],
  },
  {
    slug: "rabat",
    city: "Rabat",
    metaTitle: "Agence de Communication, Photographe & Production Vidéo à Rabat | Neyla Production",
    metaDescription:
      "Agence audiovisuelle pour Rabat : films institutionnels, captation d'événements officiels et sportifs, photographe corporate et relations presse. Devis sous 24h.",
    h1: "Agence de communication, photographe et production vidéo à Rabat",
    intro:
      "Capitale administrative du Royaume, Rabat concentre ministères, institutions, organisations internationales, universités et grands événements sportifs. Neyla Production y réalise films institutionnels, captations, photos et actions de relations presse, à une heure de route de Casablanca.",
    projects: [
      "Karate One Premier League Rabat 2026, compétition internationale de la Fédération mondiale de karaté",
      "Hôtel Gardenia Rabat",
      "Simmons à Rabat",
    ],
    sectors: [
      {
        title: "Institutions et organismes publics",
        text: "Films institutionnels, couverture de cérémonies, de signatures de conventions et de conférences, avec la rigueur et la discrétion qu'exigent ces événements.",
      },
      {
        title: "Événements sportifs",
        text: "Captation multi-caméras, résumés, interviews d'athlètes et contenus pour les réseaux des fédérations et des organisateurs, comme pour la Karate One Premier League Rabat 2026.",
      },
      {
        title: "Entreprises, hôtels et enseignes",
        text: "Vidéos corporate, photos d'équipes et d'établissements, et contenus pour les réseaux sociaux des entreprises et hôtels de Rabat-Salé.",
      },
    ],
    services: [
      {
        slug: "production-video-casablanca",
        label: "Film institutionnel",
        text: "Films de présentation pour institutions, entreprises et organisations basées à Rabat.",
      },
      {
        slug: "captation-evenementielle-maroc",
        label: "Captation d'événements",
        text: "Conférences, cérémonies officielles et compétitions sportives filmées en multi-caméras.",
      },
      {
        slug: "shooting-photo-corporate-casablanca",
        label: "Photographe",
        text: "Portraits de dirigeants, photos d'équipe et couverture photo de vos événements.",
      },
      {
        slug: "relations-presse-maroc",
        label: "Relations presse",
        text: "Communiqués, dossiers de presse et relations avec les médias nationaux, nombreux à Rabat.",
      },
      {
        slug: "communication-digitale-casablanca",
        label: "Communication digitale",
        text: "Stratégie de contenu et réseaux sociaux pour vos programmes et vos événements.",
      },
    ],
    logistics:
      "Rabat est à environ une heure de Casablanca : nous pouvons intervenir dès le matin, y compris pour un tournage court ou une conférence d'une demi-journée, sans frais d'hébergement.",
    faqs: [
      devisFaq("Rabat"),
      {
        question: "Couvrez-vous les événements officiels et institutionnels ?",
        answer:
          "Oui. Nous filmons et photographions conférences, cérémonies et signatures de conventions, en respectant le protocole et les contraintes d'accréditation de l'organisateur.",
      },
      {
        question: "Pouvez-vous filmer une compétition sportive à Rabat ?",
        answer:
          "Oui, c'est l'un de nos savoir-faire : nous avons notamment couvert la Karate One Premier League Rabat 2026. Nous adaptons le nombre de caméras au nombre d'aires de compétition et aux contenus attendus.",
      },
    ],
  },
  {
    slug: "tanger",
    city: "Tanger",
    metaTitle: "Agence de Communication, Photographe & Production Vidéo à Tanger | Neyla Production",
    metaDescription:
      "Agence de communication, photographe et production vidéo à Tanger : films industriels, salons automobiles, captation d'événements et communication digitale pour les entreprises du Nord. Devis sous 24h.",
    h1: "Agence de communication, photographe et production vidéo à Tanger",
    intro:
      "Tanger est devenue l'un des grands pôles industriels et logistiques du Maroc, avec son port, ses zones industrielles et son écosystème automobile. Neyla Production y réalise films d'entreprise, captations de salons et photos professionnelles, en se déplaçant depuis Casablanca.",
    projects: ["Salon automobile de Tanger"],
    sectors: [
      {
        title: "Industrie et automobile",
        text: "Films de présentation d'usines et de savoir-faire, vidéos de recrutement, photos de sites et de lignes de production pour les industriels et sous-traitants installés dans la région.",
      },
      {
        title: "Salons et rencontres professionnelles",
        text: "Captation des conférences, interviews d'exposants et aftermovies pour les salons et rencontres B2B organisés à Tanger.",
      },
      {
        title: "Tourisme, hôtels et commerces",
        text: "Photos et vidéos d'établissements, contenus pour les réseaux sociaux et campagnes pour les marques présentes dans le Nord.",
      },
    ],
    services: [
      {
        slug: "shooting-photo-corporate-casablanca",
        label: "Photographe",
        text: "Photos industrielles, portraits, photos d'équipe et couverture d'événements à Tanger.",
      },
      {
        slug: "production-video-casablanca",
        label: "Film d'entreprise",
        text: "Films industriels et institutionnels, prises de vue au drone de vos sites.",
      },
      {
        slug: "captation-evenementielle-maroc",
        label: "Captation de salons",
        text: "Salons, congrès et séminaires filmés en multi-caméras avec interviews et aftermovie.",
      },
      {
        slug: "communication-digitale-casablanca",
        label: "Communication digitale",
        text: "Contenus et réseaux sociaux, notamment pour la marque employeur des industriels.",
      },
      {
        slug: "relations-presse-maroc",
        label: "Relations presse",
        text: "Communiqués et relations médias pour vos inaugurations et annonces.",
      },
    ],
    logistics:
      "Pour Tanger, l'équipe se déplace en train à grande vitesse ou par la route avec son matériel. Les tournages sur sites industriels sont préparés en amont avec vos équipes sécurité (accès, équipements de protection, zones autorisées).",
    faqs: [
      devisFaq("Tanger"),
      {
        question: "Pouvez-vous filmer à l'intérieur d'un site industriel ?",
        answer:
          "Oui. Nous préparons le tournage avec vos responsables HSE : zones filmables, horaires, équipements de protection et confidentialité. L'équipe respecte les consignes de sécurité du site.",
      },
      {
        question: "Couvrez-vous les salons professionnels à Tanger ?",
        answer:
          "Oui, nous avons notamment filmé le salon automobile de Tanger. Nous proposons captation, interviews d'exposants et contenus courts pour les réseaux sociaux de l'organisateur.",
      },
    ],
  },
  {
    slug: "agadir",
    city: "Agadir",
    metaTitle: "Agence de Communication, Photographe & Production Vidéo à Agadir | Neyla Production",
    metaDescription:
      "Production vidéo, photographe et communication digitale à Agadir et dans le Souss : hôtels, agro-industrie, événements et marques. Équipe Neyla Production, devis sous 24h.",
    h1: "Agence de communication, photographe et production vidéo à Agadir",
    intro:
      "Entre son activité touristique, son agriculture tournée vers l'export et ses entreprises du Souss-Massa, Agadir a besoin d'images qui valorisent autant des établissements que des savoir-faire. Neyla Production s'y déplace pour vos films, vos photos et la couverture de vos événements.",
    projects: [],
    sectors: [
      {
        title: "Hôtels, resorts et tourisme",
        text: "Vidéos de présentation, photos d'établissements et contenus courts pour les réseaux sociaux, tournés en lumière naturelle et au drone pour mettre en valeur le littoral.",
      },
      {
        title: "Agriculture et agro-industrie",
        text: "Films sur vos exploitations, vos stations de conditionnement et vos équipes, pour vos clients à l'export, vos salons et votre recrutement.",
      },
      {
        title: "Événements et séminaires",
        text: "Captation de séminaires, conventions et événements d'entreprise organisés dans les hôtels de la région.",
      },
    ],
    services: [
      {
        slug: "production-video-casablanca",
        label: "Production vidéo",
        text: "Films de présentation pour hôtels, exploitations et entreprises du Souss-Massa.",
      },
      {
        slug: "shooting-photo-corporate-casablanca",
        label: "Photographe",
        text: "Photos d'établissements, de produits et d'équipes, en intérieur comme en extérieur.",
      },
      {
        slug: "captation-evenementielle-maroc",
        label: "Captation d'événements",
        text: "Séminaires, conventions et événements d'entreprise filmés et photographiés.",
      },
      {
        slug: "communication-digitale-casablanca",
        label: "Communication digitale",
        text: "Calendrier de contenu et réseaux sociaux alimentés par des images tournées sur place.",
      },
      {
        slug: "relations-presse-maroc",
        label: "Relations presse",
        text: "Visibilité dans les médias pour vos ouvertures, saisons et annonces.",
      },
    ],
    logistics:
      "Pour Agadir, nous regroupons généralement les prises de vue sur un ou deux jours afin d'optimiser le déplacement de l'équipe. Le repérage peut se faire à distance à partir de vos photos et plans.",
    faqs: [
      devisFaq("Agadir"),
      {
        question: "Pouvez-vous filmer dans des exploitations agricoles ?",
        answer:
          "Oui. Nous organisons le tournage selon le calendrier de vos cultures et de vos récoltes, pour montrer vos équipes et votre savoir-faire au meilleur moment.",
      },
    ],
  },
  {
    slug: "fes",
    city: "Fès",
    metaTitle: "Agence de Communication, Photographe & Production Vidéo à Fès | Neyla Production",
    metaDescription:
      "Production vidéo, photographe et communication à Fès : patrimoine, artisanat, universités, hôtels et événements culturels. Équipe Neyla Production, devis sous 24h.",
    h1: "Agence de communication, photographe et production vidéo à Fès",
    intro:
      "Avec sa médina classée au patrimoine mondial de l'UNESCO, ses universités, son artisanat et ses festivals, Fès offre un cadre unique pour raconter une marque, un établissement ou un événement. Neyla Production s'y déplace pour vos vidéos, vos photos et votre communication.",
    projects: [],
    sectors: [
      {
        title: "Patrimoine, hôtels et riads",
        text: "Vidéos et photos d'établissements qui mettent en valeur l'architecture, les savoir-faire et l'atmosphère de la ville.",
      },
      {
        title: "Artisanat et marques",
        text: "Films qui montrent le geste des artisans et l'histoire de vos produits, pour vos clients, vos salons et vos ventes en ligne.",
      },
      {
        title: "Universités, culture et événements",
        text: "Captation de conférences, de cérémonies et d'événements culturels, et contenus pour les réseaux des établissements et des organisateurs.",
      },
    ],
    services: [
      {
        slug: "production-video-casablanca",
        label: "Production vidéo",
        text: "Films de marque, films institutionnels et vidéos d'établissements tournés à Fès.",
      },
      {
        slug: "shooting-photo-corporate-casablanca",
        label: "Photographe",
        text: "Photos d'établissements, de produits artisanaux, portraits et événements.",
      },
      {
        slug: "captation-evenementielle-maroc",
        label: "Captation d'événements",
        text: "Conférences, cérémonies et événements culturels filmés en multi-caméras.",
      },
      {
        slug: "communication-digitale-casablanca",
        label: "Communication digitale",
        text: "Stratégie de contenu et réseaux sociaux pour vos établissements et vos marques.",
      },
      {
        slug: "relations-presse-maroc",
        label: "Relations presse",
        text: "Relations médias pour vos ouvertures, collections et événements.",
      },
    ],
    logistics:
      "Les tournages dans la médina se préparent en amont : accès, horaires, autorisations et transport du matériel à pied. Nous en tenons compte dans le planning et le devis.",
    faqs: [
      devisFaq("Fès"),
      {
        question: "Pouvez-vous tourner dans la médina de Fès ?",
        answer:
          "Oui. Nous préparons le parcours, les horaires et les autorisations nécessaires, et adaptons le matériel aux ruelles et aux intérieurs de la médina.",
      },
    ],
  },
];

export function getCityPage(slug: string) {
  return cityPages.find((page) => page.slug === slug);
}
