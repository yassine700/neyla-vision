// Classement des photos du portfolio par thème, pour la galerie de /nos-realisations.
// Les photos restent déclarées dans siteData.portfolio ; ici on les range par sujet
// (identifiées par le début de leur nom de fichier).

import { siteData } from "./siteData";

export type PhotoTheme = {
  slug: string;
  label: string;
  /** Texte alternatif utilisé pour chaque photo du thème. */
  alt: string;
  photos: string[];
};

const p = siteData.portfolio;
const all = [...p.evenementiel, ...p.institutionnelle, ...p.culinaire, ...p.immobilier];

/** Retrouve les photos dont le nom de fichier commence par l'un des identifiants donnés. */
function pick(ids: string[]): string[] {
  return ids
    .map((id) => all.find((src) => src.includes(`384321_${id}`)))
    .filter((src): src is string => Boolean(src));
}

const themes: PhotoTheme[] = [
  {
    slug: "concerts",
    label: "Concerts & festivals",
    alt: "Photo de concert et festival au Maroc",
    photos: pick(["179971", "4325d6", "5342e4", "898e8c", "8c1da6", "a87fb9", "e3e411"]),
  },
  {
    slug: "conferences",
    label: "Conférences & séminaires",
    alt: "Photo de conférence et séminaire d'entreprise",
    photos: pick(["1d1edf", "a8c38e", "cd1dbe"]),
  },
  {
    slug: "sport",
    label: "Sport & courses",
    alt: "Photo de course et d'événement sportif",
    photos: pick(["2b0298", "9e0dbc", "a850cd", "bef96c", "e6885c", "f3522e"]),
  },
  {
    slug: "soirees",
    label: "Soirées & réceptions",
    alt: "Photo de soirée et réception",
    photos: pick(["9fb29c", "dde5e5"]),
  },
  {
    slug: "hotellerie",
    label: "Hôtels & restaurants",
    alt: "Photo d'hôtel et de restaurant",
    photos: pick(["b39e5e", "d8f99e", "d9d303"]),
  },
  {
    slug: "culinaire",
    label: "Culinaire",
    alt: "Photo culinaire de plat",
    photos: p.culinaire,
  },
  {
    slug: "sante",
    label: "Cliniques & santé",
    alt: "Photo d'architecture intérieure de clinique",
    photos: pick(["2731fd", "2f466e", "6ec916", "bae73b", "bb79c9"]),
  },
  {
    slug: "bureaux",
    label: "Bureaux & entreprises",
    alt: "Photo de bureaux et d'espaces d'entreprise",
    photos: pick(["302b43", "8c4a94", "9fa228"]),
  },
  {
    slug: "immobilier",
    label: "Immobilier",
    alt: "Photo immobilière d'intérieur",
    photos: p.immobilier,
  },
];

export const photoThemes = themes.filter((t) => t.photos.length > 0);
