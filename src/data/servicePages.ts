// Pages de services ciblées SEO (une page = une intention de recherche).
// URL : /services/<slug>. Modifier ici le texte, les titres et les FAQ.

export type ServicePage = {
  slug: string;
  /** Slugs des services Sanity / site.ts qui renvoient vers cette page */
  serviceSlugs: string[];
  navLabel: string;
  metaTitle: string;
  metaDescription: string;
  serviceType: string;
  eyebrow: string;
  h1: string;
  intro: string;
  sections: { title: string; text: string }[];
  deliverables: string[];
  useCases: string[];
  faqs: { question: string; answer: string }[];
};

const devisFaq = {
  question: "Combien coûte une prestation et sous quel délai recevoir un devis ?",
  answer:
    "Chaque projet est chiffré sur mesure selon la durée de tournage, le nombre de caméras, l'équipe mobilisée et la post-production. Envoyez-nous votre brief via la page contact ou WhatsApp : nous revenons vers vous avec une proposition et un devis sous 24h ouvrées.",
};

const deplacementFaq = {
  question: "Intervenez-vous en dehors de Casablanca ?",
  answer:
    "Oui. Notre équipe est basée à Casablanca et se déplace partout au Maroc : Rabat, Marrakech, Tanger, Agadir, Fès et ailleurs, pour des tournages d'une journée comme pour des événements sur plusieurs jours.",
};

export const servicePages: ServicePage[] = [
  {
    slug: "production-video-casablanca",
    serviceSlugs: ["captation-video"],
    navLabel: "Production vidéo",
    metaTitle: "Boîte de Production Vidéo à Casablanca — Film Institutionnel & Pub | Neyla Production",
    metaDescription:
      "Agence de production vidéo à Casablanca : films institutionnels, spots publicitaires, vidéos corporate, interviews et motion design. Devis sous 24h partout au Maroc.",
    serviceType: "Production vidéo",
    eyebrow: "Production vidéo",
    h1: "Production vidéo à Casablanca",
    intro:
      "Boîte de production audiovisuelle basée à Casablanca, Neyla Production conçoit et réalise vos films d'entreprise, spots publicitaires et contenus vidéo pour les marques, institutions et événements au Maroc. Une seule équipe gère votre projet de l'écriture à la livraison des masters.",
    sections: [
      {
        title: "Films institutionnels et corporate",
        text: "Présentation d'entreprise, film de marque employeur, vidéo RSE ou lancement de produit : nous construisons un récit clair autour de vos messages clés, puis nous le mettons en images avec une équipe et un matériel professionnels.",
      },
      {
        title: "Spots publicitaires et contenus pour les réseaux sociaux",
        text: "Formats courts pour Instagram, TikTok, YouTube et LinkedIn, déclinés en vertical et horizontal. Nous pensons chaque vidéo pour la plateforme où elle sera diffusée.",
      },
      {
        title: "Interviews, témoignages et motion design",
        text: "Interviews de dirigeants, témoignages clients, vidéos explicatives animées : nous combinons tournage, habillage graphique et sound design pour rendre votre message lisible et mémorable.",
      },
    ],
    deliverables: [
      "Écriture, scénario et plan de tournage",
      "Tournage 4K multi-caméras",
      "Prises de vue aériennes par drone",
      "Montage, étalonnage et sound design",
      "Motion design et sous-titrage",
      "Déclinaisons formats réseaux sociaux",
    ],
    useCases: [
      "Film institutionnel",
      "Spot publicitaire",
      "Vidéo de lancement produit",
      "Marque employeur",
      "Vidéo explicative",
      "Contenu social media",
    ],
    faqs: [
      devisFaq,
      {
        question: "Combien de temps faut-il pour réaliser un film institutionnel ?",
        answer:
          "Comptez en général deux à quatre semaines entre le brief et la livraison : pré-production (scénario, repérages, planning), une à plusieurs journées de tournage, puis la post-production avec vos allers-retours de validation. Les délais plus courts sont possibles selon le projet.",
      },
      {
        question: "Pouvez-vous filmer avec un drone ?",
        answer:
          "Oui, notre équipe compte un vidéaste droniste. Les prises de vue aériennes sont planifiées en amont selon le lieu et les autorisations nécessaires.",
      },
      deplacementFaq,
    ],
  },
  {
    slug: "captation-evenementielle-maroc",
    serviceSlugs: [],
    navLabel: "Captation d'événements",
    metaTitle: "Captation Vidéo d'Événements au Maroc — Aftermovie & Live | Neyla Production",
    metaDescription:
      "Captation multi-caméras de conférences, salons, lancements et événements sportifs au Maroc : aftermovies, interviews, live streaming et photos. Équipe basée à Casablanca.",
    serviceType: "Captation vidéo événementielle",
    eyebrow: "Captation événementielle",
    h1: "Captation vidéo d'événements au Maroc",
    intro:
      "Conférences, salons professionnels, soirées de gala, lancements de marque ou compétitions sportives : nous filmons vos événements en multi-caméras et livrons des contenus prêts à diffuser, parfois dès le jour même.",
    sections: [
      {
        title: "Aftermovies et best-of",
        text: "Un film court et rythmé qui fait revivre votre événement et donne envie de participer à la prochaine édition. Idéal pour vos réseaux sociaux, vos partenaires et vos sponsors.",
      },
      {
        title: "Captation intégrale et live streaming",
        text: "Enregistrement complet des prises de parole, tables rondes et cérémonies en multi-caméras, avec diffusion en direct possible pour votre audience à distance.",
      },
      {
        title: "Interviews et contenus à chaud",
        text: "Interviews d'intervenants, de partenaires et de participants, et formats courts livrés pendant l'événement pour alimenter vos comptes en temps réel.",
      },
    ],
    deliverables: [
      "Captation multi-caméras 4K",
      "Live streaming",
      "Aftermovie et best-of",
      "Interviews sur place",
      "Reels livrés le jour J",
      "Couverture photo de l'événement",
    ],
    useCases: [
      "Conférence et séminaire",
      "Salon et exposition",
      "Soirée de gala",
      "Lancement de marque",
      "Événement sportif",
      "Cérémonie institutionnelle",
    ],
    faqs: [
      devisFaq,
      {
        question: "Pouvez-vous livrer des vidéos pendant l'événement ?",
        answer:
          "Oui. Sur demande, un monteur travaille sur place pour livrer des reels et des best-of courts pendant l'événement, afin que vous puissiez publier en temps réel.",
      },
      {
        question: "Combien de caméras faut-il prévoir ?",
        answer:
          "Cela dépend du format : une conférence simple peut se filmer avec deux caméras, une plénière ou un gala en demandent souvent trois ou plus. Nous vous conseillons la configuration adaptée lors du brief.",
      },
      deplacementFaq,
    ],
  },
  {
    slug: "shooting-photo-corporate-casablanca",
    serviceSlugs: ["shooting-corporate"],
    navLabel: "Shooting photo",
    metaTitle: "Photographe Corporate à Casablanca — Shooting Photo Entreprise | Neyla Production",
    metaDescription:
      "Photographe à Casablanca pour les entreprises : shooting photo corporate, portraits de dirigeants et d'équipes, photo produit, culinaire, immobilier et événementiel.",
    serviceType: "Photographie corporate",
    eyebrow: "Shooting photo",
    h1: "Shooting photo corporate à Casablanca",
    intro:
      "Des images professionnelles qui donnent de la crédibilité à votre marque : portraits, photos d'équipe, produits, plats, espaces et événements, réalisés en studio mobile ou dans vos locaux.",
    sections: [
      {
        title: "Portraits de dirigeants et photos d'équipe",
        text: "Pour votre site, LinkedIn, vos supports de presse et vos rapports annuels : des portraits cohérents qui reflètent l'identité de votre entreprise.",
      },
      {
        title: "Photo culinaire et produit",
        text: "Restaurants, hôtels, marques alimentaires et e-commerce : nous mettons en valeur vos plats et vos produits avec une lumière maîtrisée et un stylisme soigné.",
      },
      {
        title: "Architecture, immobilier et événements",
        text: "Valorisation de vos espaces, projets immobiliers et showrooms, et couverture photo de vos événements avec livraison rapide d'une première sélection.",
      },
    ],
    deliverables: [
      "Direction artistique et stylisme",
      "Studio mobile et éclairage",
      "Retouche professionnelle",
      "Fichiers web et impression",
      "Sélection express sous 24h",
      "Droits d'usage adaptés",
    ],
    useCases: [
      "Portraits de dirigeants",
      "Photos d'équipe",
      "Photo culinaire",
      "Photo produit et e-commerce",
      "Immobilier et architecture",
      "Couverture d'événement",
    ],
    faqs: [
      devisFaq,
      {
        question: "Pouvez-vous réaliser le shooting dans nos locaux ?",
        answer:
          "Oui, nous venons avec un studio mobile (fonds et éclairage) pour réaliser les portraits et les photos produit directement dans vos bureaux, votre restaurant ou votre showroom.",
      },
      {
        question: "Sous quel délai recevons-nous les photos ?",
        answer:
          "Une première sélection peut être livrée sous 24h. Les photos retouchées sont généralement livrées sous quelques jours ouvrés selon le volume.",
      },
      deplacementFaq,
    ],
  },
  {
    slug: "communication-digitale-casablanca",
    serviceSlugs: ["communication-digital"],
    navLabel: "Communication digitale",
    metaTitle: "Agence de Communication Digitale à Casablanca — Social Media & Contenu | Neyla Production",
    metaDescription:
      "Agence de communication digitale à Casablanca : stratégie de contenu, community management, création vidéo et campagnes sponsorisées sur Instagram, TikTok, Facebook et LinkedIn.",
    serviceType: "Communication digitale",
    eyebrow: "Communication digitale",
    h1: "Agence de communication digitale à Casablanca",
    intro:
      "Nous produisons nous-mêmes les vidéos et les photos de vos réseaux sociaux, et nous les inscrivons dans une stratégie éditoriale claire. Résultat : un contenu de qualité, régulier et pensé pour la performance.",
    sections: [
      {
        title: "Stratégie éditoriale et calendrier de contenu",
        text: "Positionnement, piliers de contenu, ton et calendrier de publication : nous définissons avec vous un plan réaliste, aligné sur vos objectifs commerciaux.",
      },
      {
        title: "Community management et création",
        text: "Reels, carrousels, stories et vidéos : notre équipe crée, publie et anime vos comptes Instagram, TikTok, Facebook et LinkedIn.",
      },
      {
        title: "Campagnes sponsorisées",
        text: "Campagnes Meta, TikTok et LinkedIn Ads avec ciblage, suivi des résultats et optimisation, pour transformer votre audience en contacts et en clients.",
      },
    ],
    deliverables: [
      "Audit de vos réseaux sociaux",
      "Stratégie et calendrier éditorial",
      "Production vidéo et photo",
      "Community management",
      "Campagnes publicitaires",
      "Reporting mensuel",
    ],
    useCases: [
      "Lancement de marque",
      "Animation mensuelle des réseaux",
      "Campagne produit",
      "Recrutement et marque employeur",
      "Visibilité d'un événement",
      "Communication institutionnelle",
    ],
    faqs: [
      devisFaq,
      {
        question: "Gérez-vous aussi la création des contenus ?",
        answer:
          "Oui. Contrairement à une agence purement digitale, nous tournons et photographions nous-mêmes vos contenus. Vous avez un seul interlocuteur pour la stratégie, la création et la diffusion.",
      },
      {
        question: "Sur quels réseaux sociaux intervenez-vous ?",
        answer:
          "Principalement Instagram, Facebook, TikTok, LinkedIn et YouTube, selon votre cible et vos objectifs.",
      },
    ],
  },
  {
    slug: "relations-presse-maroc",
    serviceSlugs: ["relation-presse"],
    navLabel: "Relations presse",
    metaTitle: "Agence de Relations Presse au Maroc — Stratégie Médias | Neyla Production",
    metaDescription:
      "Relations presse au Maroc : stratégie médias, communiqués et dossiers de presse, relations journalistes et couverture éditoriale de vos événements et annonces.",
    serviceType: "Relations presse",
    eyebrow: "Relations presse",
    h1: "Relations presse au Maroc",
    intro:
      "Nous accompagnons entreprises, institutions et organisateurs d'événements dans leur stratégie de relations médias, afin d'obtenir une couverture éditoriale de qualité et de renforcer leur notoriété.",
    sections: [
      {
        title: "Stratégie médias",
        text: "Identification des messages clés, des angles éditoriaux et des médias pertinents pour votre secteur, en presse écrite, web, radio et télévision.",
      },
      {
        title: "Communiqués, dossiers de presse et relations journalistes",
        text: "Rédaction de vos communiqués et dossiers de presse, diffusion ciblée et suivi personnalisé auprès des journalistes.",
      },
      {
        title: "Événements presse et contenus associés",
        text: "Conférences de presse, accueil des journalistes et production des photos et vidéos qui accompagnent vos annonces.",
      },
    ],
    deliverables: [
      "Plan de relations presse",
      "Communiqués de presse",
      "Dossiers de presse",
      "Relations journalistes",
      "Conférences de presse",
      "Revue de presse",
    ],
    useCases: [
      "Lancement de produit",
      "Annonce institutionnelle",
      "Événement et salon",
      "Nomination et actualité d'entreprise",
      "Communication de crise",
      "Visibilité d'un projet culturel ou sportif",
    ],
    faqs: [
      devisFaq,
      {
        question: "Pouvez-vous combiner relations presse et production de contenus ?",
        answer:
          "Oui, c'est notre force : nous produisons les photos et vidéos qui accompagnent vos communiqués, ce qui augmente les chances de reprise par les médias.",
      },
    ],
  },
];

export function getServicePage(slug: string) {
  return servicePages.find((page) => page.slug === slug);
}

/** Lien vers la page dédiée d'un service affiché sur /nos-services (sinon /contact). */
export function servicePagePathFor(serviceSlug: string) {
  const page = servicePages.find((p) => p.serviceSlugs.includes(serviceSlug));
  return page ? `/services/${page.slug}` : null;
}
