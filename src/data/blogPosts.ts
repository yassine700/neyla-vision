// Articles du blog (URL : /blog/<slug>). Ajouter un article = ajouter un objet ici
// puis une ligne dans public/sitemap.xml.

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  datePublished: string;
  readingMinutes: number;
  /** Page service vers laquelle l'article renvoie */
  relatedService: { slug: string; label: string };
  body: BlogBlock[];
};

import { extraPosts } from "./blogPostsExtra";

const basePosts: BlogPost[] = [
  {
    slug: "film-institutionnel-maroc-guide",
    title: "Film institutionnel au Maroc : le guide pour réussir le vôtre",
    metaTitle: "Film Institutionnel au Maroc : Définition, Étapes et Conseils | Neyla Production",
    metaDescription:
      "Qu'est-ce qu'un film institutionnel, à quoi sert-il et comment le réussir ? Étapes, durée, erreurs à éviter : le guide d'une boîte de production basée à Casablanca.",
    excerpt:
      "Définition, objectifs, étapes de production et erreurs à éviter : tout ce qu'il faut savoir avant de lancer le film institutionnel de votre entreprise.",
    datePublished: "2026-12-05",
    readingMinutes: 6,
    relatedService: { slug: "production-video-casablanca", label: "Boîte de production vidéo à Casablanca" },
    body: [
      {
        type: "p",
        text: "Le film institutionnel est souvent la première vidéo qu'une entreprise ou une institution commande. Il sert de carte de visite : on le diffuse sur le site web, en ouverture d'un événement, lors d'un rendez-vous commercial ou auprès de futurs collaborateurs. Bien conçu, il reste utile pendant plusieurs années. Mal préparé, il ressemble à une plaquette commerciale filmée que personne ne regarde jusqu'au bout.",
      },
      { type: "h2", text: "Qu'est-ce qu'un film institutionnel ?" },
      {
        type: "p",
        text: "C'est une vidéo qui présente une organisation dans son ensemble : son histoire, ses métiers, ses équipes, ses valeurs et sa vision. Contrairement à un spot publicitaire, il ne cherche pas à vendre un produit précis. Son rôle est de créer de la confiance et de rendre l'entreprise crédible aux yeux de ses clients, partenaires, investisseurs ou candidats.",
      },
      { type: "h2", text: "À quoi sert-il concrètement ?" },
      {
        type: "list",
        items: [
          "Présenter l'entreprise sur la page d'accueil ou la page « À propos » du site",
          "Ouvrir une conférence, un salon ou une assemblée générale",
          "Accompagner une proposition commerciale ou une réponse à un appel d'offres",
          "Attirer des talents et soutenir la marque employeur",
          "Alimenter LinkedIn et YouTube avec des extraits courts",
        ],
      },
      { type: "h2", text: "Quelle durée choisir ?" },
      {
        type: "p",
        text: "Aujourd'hui, la plupart des films institutionnels efficaces durent entre une et trois minutes. Au-delà, l'attention baisse vite, surtout sur mobile. Une bonne pratique consiste à prévoir dès le départ une version principale et plusieurs déclinaisons courtes (30 à 60 secondes) pour les réseaux sociaux, tournées pendant les mêmes journées.",
      },
      { type: "h2", text: "Les étapes de production" },
      {
        type: "list",
        items: [
          "Le brief : objectifs, cibles, messages clés, lieux de diffusion et délais",
          "L'écriture : angle narratif, scénario ou trame d'interviews, plan de tournage",
          "La préparation : repérages, choix des intervenants, autorisations, logistique",
          "Le tournage : interviews, images des sites et des équipes, plans aériens au drone si utile",
          "La post-production : montage, étalonnage, habillage graphique, musique et mixage",
          "Les validations et la livraison des différents formats",
        ],
      },
      { type: "h2", text: "Les erreurs les plus fréquentes" },
      {
        type: "p",
        text: "La première erreur est de vouloir tout dire. Un film qui énumère chaque filiale, chaque chiffre et chaque service devient vite indigeste : mieux vaut trois messages forts et bien illustrés. La deuxième est de négliger la préparation des intervenants. Un dirigeant à l'aise devant la caméra fait toute la différence ; quelques minutes de préparation et des questions envoyées à l'avance suffisent souvent. Enfin, beaucoup d'entreprises oublient de penser à la diffusion : sans sous-titres, sans version courte et sans vignette soignée, même un très bon film passe inaperçu.",
      },
      { type: "h2", text: "Comment bien choisir sa boîte de production ?" },
      {
        type: "p",
        text: "Regardez d'abord les réalisations : le style vous plaît-il, et la boîte a-t-elle déjà travaillé pour des structures comparables à la vôtre ? Vérifiez ensuite qu'une seule équipe peut gérer l'ensemble du projet, de l'écriture à la livraison, et qu'elle sait décliner le film pour le web et les réseaux sociaux. Enfin, demandez un devis détaillé qui précise le nombre de journées de tournage, l'équipe mobilisée, les livrables et le nombre d'allers-retours de montage inclus.",
      },
      {
        type: "p",
        text: "Chez Neyla Production, nous accompagnons les entreprises, marques et institutions au Maroc de l'écriture à la diffusion. Parlez-nous de votre projet : nous revenons vers vous avec une proposition sous 24h ouvrées.",
      },
    ],
  },
  {
    slug: "choisir-boite-de-production-casablanca",
    title: "Comment choisir une boîte de production audiovisuelle à Casablanca",
    metaTitle: "Choisir une Boîte de Production Audiovisuelle à Casablanca : 7 Critères | Neyla Production",
    metaDescription:
      "Portfolio, équipe, devis, droits, délais : les 7 critères pour choisir la bonne boîte de production audiovisuelle à Casablanca et éviter les mauvaises surprises.",
    excerpt:
      "Portfolio, équipe, devis, droits d'utilisation et délais : sept critères concrets pour comparer les agences et choisir le bon partenaire vidéo.",
    datePublished: "2026-12-05",
    readingMinutes: 5,
    relatedService: { slug: "production-video-casablanca", label: "Boîte de production vidéo à Casablanca" },
    body: [
      {
        type: "p",
        text: "Casablanca compte de nombreuses agences et boîtes de production. Les sites se ressemblent, les promesses aussi. Voici les critères que nous conseillons de vérifier avant de signer, que vous prépariez un film d'entreprise, une campagne pour les réseaux sociaux ou la couverture d'un événement.",
      },
      { type: "h2", text: "1. Des réalisations proches de votre projet" },
      {
        type: "p",
        text: "Une belle bande-démo ne suffit pas. Demandez à voir des projets complets, comparables au vôtre par le format, le secteur ou le budget. Une agence habituée aux événements n'aborde pas un film corporate de la même façon qu'une agence spécialisée dans la publicité.",
      },
      { type: "h2", text: "2. Une équipe qui couvre toute la chaîne" },
      {
        type: "p",
        text: "Écriture, tournage, prise de son, drone, montage, motion design : plus ces compétences sont réunies dans la même équipe, plus le projet est fluide. Demandez qui sera présent sur le tournage et qui fera le montage.",
      },
      { type: "h2", text: "3. Un devis détaillé et lisible" },
      {
        type: "list",
        items: [
          "Nombre de journées de préparation, de tournage et de montage",
          "Composition de l'équipe et matériel prévu",
          "Livrables : formats, durées, sous-titres, déclinaisons réseaux sociaux",
          "Nombre d'allers-retours de modifications inclus",
          "Frais de déplacement éventuels hors Casablanca",
        ],
      },
      { type: "h2", text: "4. Les droits d'utilisation" },
      {
        type: "p",
        text: "Vérifiez où et combien de temps vous pourrez diffuser la vidéo, et que la musique utilisée est bien sous licence. C'est un point souvent oublié, qui peut bloquer une diffusion sur YouTube ou en télévision.",
      },
      { type: "h2", text: "5. Des délais réalistes" },
      {
        type: "p",
        text: "Une agence qui promet tout pour demain sans poser de questions doit vous alerter. Un bon partenaire vous propose un planning précis avec les dates de validation de chaque étape.",
      },
      { type: "h2", text: "6. La capacité à penser la diffusion" },
      {
        type: "p",
        text: "Une vidéo n'a de valeur que si elle est vue. Privilégiez une équipe qui vous conseille sur les formats verticaux, les versions courtes et la publication sur vos réseaux, voire qui peut prendre en charge votre communication digitale.",
      },
      { type: "h2", text: "7. La réactivité et la relation" },
      {
        type: "p",
        text: "Le premier échange est un bon test : l'agence a-t-elle compris votre besoin, posé les bonnes questions, répondu rapidement ? Un projet vidéo dure plusieurs semaines ; vous devez avoir un interlocuteur disponible.",
      },
      {
        type: "p",
        text: "Neyla Production est une agence audiovisuelle basée à Casablanca qui intervient partout au Maroc, du tournage à la diffusion. Consultez nos réalisations et demandez votre devis : réponse sous 24h ouvrées.",
      },
    ],
  },
  {
    slug: "captation-evenement-checklist",
    title: "Captation vidéo d'un événement : la checklist pour bien préparer le tournage",
    metaTitle: "Captation Vidéo d'Événement : la Checklist Complète | Neyla Production",
    metaDescription:
      "Conférence, salon, gala ou événement sportif : la checklist pour préparer la captation vidéo de votre événement au Maroc et obtenir un aftermovie réussi.",
    excerpt:
      "Objectifs, plan de salle, son, interviews, droit à l'image, livraison : la checklist à suivre avant de faire filmer votre prochain événement.",
    datePublished: "2026-12-05",
    readingMinutes: 5,
    relatedService: {
      slug: "captation-evenementielle-maroc",
      label: "Captation d'événements au Maroc",
    },
    body: [
      {
        type: "p",
        text: "Un événement ne se rejoue pas. Si une prise de parole n'est pas enregistrée ou si le son est mauvais, il n'y a pas de seconde chance. La qualité d'une captation se joue donc largement avant le jour J. Voici la checklist que nous utilisons avec nos clients.",
      },
      { type: "h2", text: "Avant l'événement" },
      {
        type: "list",
        items: [
          "Définir les objectifs : aftermovie, captation intégrale, live, interviews, contenus pour les réseaux sociaux",
          "Partager le programme minute par minute et les moments à ne pas manquer",
          "Envoyer le plan de salle et organiser un repérage si le lieu est inconnu",
          "Prévoir l'alimentation électrique et, pour un live, une connexion internet filaire dédiée",
          "Coordonner avec le prestataire son : une sortie de la console garantit un son propre des discours",
          "Lister les personnes à interviewer et réserver un coin calme pour les interviews",
          "Informer les participants de la captation (droit à l'image), par exemple sur l'invitation et à l'accueil",
        ],
      },
      { type: "h2", text: "Le jour J" },
      {
        type: "list",
        items: [
          "Désigner un référent côté organisation, joignable à tout moment par l'équipe vidéo",
          "Garder les emplacements caméras libres et visibles pendant tout l'événement",
          "Prévoir des badges et un accès aux coulisses pour l'équipe",
          "Faire un point rapide avant l'ouverture pour valider les moments clés",
        ],
      },
      { type: "h2", text: "Combien de caméras prévoir ?" },
      {
        type: "p",
        text: "Pour une conférence simple, deux caméras suffisent souvent : un plan large de la scène et un plan serré sur l'intervenant. Une plénière, une table ronde ou un gala demandent généralement trois caméras ou plus, avec une caméra mobile pour l'ambiance et le public. Le drone apporte des plans d'ouverture spectaculaires pour les événements en extérieur.",
      },
      { type: "h2", text: "Après l'événement" },
      {
        type: "p",
        text: "Mettez-vous d'accord à l'avance sur les livrables et leurs délais : reels publiés le jour même, aftermovie quelques jours après, captation intégrale des interventions ensuite. Pensez aussi aux sous-titres, indispensables sur les réseaux sociaux où la plupart des vidéos sont regardées sans le son.",
      },
      {
        type: "p",
        text: "Neyla Production filme conférences, salons, galas et événements sportifs à Casablanca et partout au Maroc. Envoyez-nous le programme de votre événement : nous vous proposons le dispositif adapté et un devis sous 24h ouvrées.",
      },
    ],
  },
];

export const blogPosts: BlogPost[] = [...basePosts, ...extraPosts];

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
