export interface TeamMember {
  name: string;
  image: string;
  role?: string;
}

export interface ClientReference {
  name: string;
  logo: string;
  /** Logo aux lettres blanches : à poser sur une vignette sombre au lieu de la vignette grise. */
  onDark?: boolean;
}

export interface VideoRealisation {
  title: string;
  url: string;
  youtubeId?: string;
  /** Code d'une vidéo Instagram (entre /reel/ et le / final du lien). */
  instagramId?: string;
}

export interface PortfolioCategory {
  title: string;
  slug: string;
  images: string[];
}

export interface SiteData {
  company: {
    name: string;
    address: string;
    email: string;
    phones: string[];
  };
  heroVideo: {
    url: string;
    vimeoId: string;
  };
  references: ClientReference[];
  team: TeamMember[];
  realisations: VideoRealisation[];
  portfolio: {
    evenementiel: string[];
    institutionnelle: string[];
    culinaire: string[];
    immobilier: string[];
  };
}

export const siteData: SiteData = {
  company: {
    name: "Neyla Production",
    address: "144, Rue Mohamed Smiha, Résidence Jawharat Mohamed Smiha, 6e étage, N° 35, 20090 Casablanca",
    email: "Contact@neylaproduction.ma",
    phones: ["+212 663 66 88 17", "+212 665 35 26 73"],
  },
  heroVideo: {
    url: "https://vimeo.com/1221114282?fl=ip&fe=ec",
    vimeoId: "1221114282",
  },
  references: [
    { name: "Hyper U", logo: "/assets/nos-references/couleur/hyper-u-anthracite.webp" },
    { name: "Richbond", logo: "/assets/nos-references/couleur/richbond-anthracite.webp" },
    { name: "Simmons", logo: "/assets/nos-references/couleur/simmons.webp" },
    { name: "Lafarge", logo: "/assets/nos-references/couleur/lafarge-anthracite.webp" },
    { name: "Expert du Sommeil", logo: "/assets/nos-references/couleur/expert-du-sommeil-anthracite.webp" },
    { name: "Real Madrid", logo: "/assets/nos-references/couleur/real-madrid-dore.webp" },
    { name: "FRMK Karaté", logo: "/assets/nos-references/couleur/frmk-anthracite.webp" },
    { name: "Hundai", logo: "/assets/nos-references/couleur/hyundai-anthracite.webp" },
    { name: "Université Mohammed VI", logo: "/assets/nos-references/couleur/um6ss-anthracite.webp" },
    { name: "Dreamin", logo: "/assets/nos-references/couleur/dreamin-anthracite.webp" },
    { name: "GITEX AFRICA", logo: "/assets/nos-references/couleur/gitex-africa-contour.webp" },
    { name: "DISAGRI", logo: "/assets/nos-references/couleur/disagri.webp" },
    { name: "GARDENIA", logo: "/assets/nos-references/couleur/gardenia-anthracite.webp" },
    { name: "AFRICAMED", logo: "/assets/nos-references/couleur/africamed-noir-anthracite.webp" },
    { name: "MOROCCO FOUNDATION", logo: "/assets/nos-references/couleur/morocco-foundation.webp" },
    { name: "HTGC", logo: "/assets/nos-references/couleur/htgc-anthracite.webp" },
    { name: "UGEP", logo: "/assets/nos-references/couleur/ugep-anthracite.webp" },
    { name: "Fédération nationale", logo: "/assets/nos-references/couleur/federation-nationale-anthracite.webp" },
  ],
  team: [
    {
      name: "Youssef MAADOUR",
      role: "CEO & Fondateur",
      image: "/assets/team/youssef-maadour.webp",
    },
    {
      name: "Asmaa EL MASSAR",
      role: "Chef de Projet Développement",
      image: "/assets/team/asmaa-el-massar.webp",
    },
    {
      name: "El Mehdi MOUTRIB",
      role: "Vidéaste & Droniste",
      image: "/assets/team/mehdi-elmoutrib.webp",
    },
    {
      name: "Mouhcine BENHALAL",
      role: "Photographe & Vidéaste",
      image: "/assets/team/mouhcine-benhalal.webp",
    },
  ],

  realisations: [
    { title: "UGEP", url: "https://youtu.be/_Oeo3kE7QF0", youtubeId: "_Oeo3kE7QF0" },
    { title: "HTGC", url: "https://youtu.be/gOTkur-rR_w", youtubeId: "gOTkur-rR_w" },
    { title: "DREAMIN AFRICA 2026", url: "https://youtu.be/fyRIb0gvMcE", youtubeId: "fyRIb0gvMcE" },
    { title: "DREAMIN AFRICA 2026", url: "https://youtu.be/r_QRniO6vIM", youtubeId: "r_QRniO6vIM" },
    { title: "KARATE ONE RABAT 2026", url: "https://youtu.be/JUDtu2fOpTc", youtubeId: "JUDtu2fOpTc" },
    { title: "KARATE ONE RABAT 2026", url: "https://youtu.be/z95aeqhrZTA", youtubeId: "z95aeqhrZTA" },
    { title: "DISAGRI MAROC", url: "https://youtu.be/KEuG2E9hKLc", youtubeId: "KEuG2E9hKLc" },
    {
      title: "SALON TANGER D'AUTOMOBILE",
      url: "https://youtu.be/2lkVh-CPmqQ",
      youtubeId: "2lkVh-CPmqQ",
    },
    { title: "CASA MARATHON 2025", url: "https://youtu.be/OLXf04fiIKs", youtubeId: "OLXf04fiIKs" },
    { title: "AMIUM6", url: "https://youtu.be/pNXVtk0z9wg", youtubeId: "pNXVtk0z9wg" },
    { title: "GAB", url: "https://youtu.be/VY8z6cyMSNk", youtubeId: "VY8z6cyMSNk" },
    { title: "HOTEL GARDENIA RABAT", url: "https://youtu.be/IWF43rqNKS4", youtubeId: "IWF43rqNKS4" },
    { title: "RICHBOND", url: "https://youtu.be/oQY9NtelUY8", youtubeId: "oQY9NtelUY8" },
    { title: "SIMMONS", url: "https://youtu.be/E1RW-YyyOqw", youtubeId: "E1RW-YyyOqw" },
    {
      title: "DREAMIN AFRICA 2025",
      url: "https://youtu.be/GumI8rwY8O4",
      youtubeId: "GumI8rwY8O4",
    },
    { title: "DREAMIN AFRICA 2025", url: "https://youtu.be/TJsticcbRI8", youtubeId: "TJsticcbRI8" },
    { title: "DREAMIN AFRICA 2025", url: "https://youtu.be/8XjbRPDmM6g", youtubeId: "8XjbRPDmM6g" },
    { title: "WHITE GARDEN", url: "https://youtu.be/WJkb69qLQWc", youtubeId: "WJkb69qLQWc" },
    {
      title: "AFRICAMED2025",
      url: "https://youtu.be/Z_OaRPO3Iko",
      youtubeId: "Z_OaRPO3Iko",
    },
    {
      title: "HIGH AMEUBLEMENT",
      url: "https://youtu.be/33h3FSDj1Pk",
      youtubeId: "33h3FSDj1Pk",
    },
    {
      title: "SALON INTERNATIONAL DU TEXTILE",
      url: "https://youtu.be/_Xxc2tr09H0",
      youtubeId: "_Xxc2tr09H0",
    },
    { title: "MARATHON RUN TO MORROW 2025", url: "https://youtu.be/zFOTCZVWsEU", youtubeId: "zFOTCZVWsEU" },
    { title: "MARATHON RUN TO MORROW 2026", url: "https://youtu.be/dS6se5XrTUg", youtubeId: "dS6se5XrTUg" },
    { title: "LAFARGE", url: "https://youtu.be/M4zdseMhF_o", youtubeId: "M4zdseMhF_o" },
    {
      title: "DREAMIN AFRICA 2024",
      url: "https://youtu.be/0pbhjZID1Qk",
      youtubeId: "0pbhjZID1Qk",
    },
    { title: "ESCA", url: "https://youtu.be/-ZpQdqXDii4", youtubeId: "-ZpQdqXDii4" },
    { title: "AIEM", url: "https://youtu.be/fxsMnF0e1Hs", youtubeId: "fxsMnF0e1Hs" },
    { title: "MESIDOR", url: "https://youtu.be/piwiymbXf6U", youtubeId: "piwiymbXf6U" },
    { title: "HYUNDAI", url: "https://youtu.be/3cTWs4NhNCw", youtubeId: "3cTWs4NhNCw" },
    { title: "EXPERT DU SOMMEIL", url: "https://youtu.be/svy2gkeHlaI", youtubeId: "svy2gkeHlaI" },
    { title: "GITEX", url: "https://youtu.be/0M_1cuI7Ka0", youtubeId: "0M_1cuI7Ka0" },
    { title: "DREAMIN AFRICA 2024", url: "https://youtu.be/6bcMSx1yUKY", youtubeId: "6bcMSx1yUKY" },
    { title: "REXA GROUP RICHBOND", url: "https://youtu.be/eoXMoNCiicM", youtubeId: "eoXMoNCiicM" },
  ],
  portfolio: {
    evenementiel: [
      "/assets/portfolio/photographie-evenementiel/384321_179971aa539042c4889c26c36003b019~mv2.jpg",
      "/assets/portfolio/photographie-evenementiel/384321_1d1edf0014144b88b667796109a1cb73~mv2.jpg",
      "/assets/portfolio/photographie-evenementiel/384321_2b0298a139504326ac03bdc1f3ce62a8~mv2.jpg",
      "/assets/portfolio/photographie-evenementiel/384321_4325d66eb35f40e38df6568175e338e4~mv2.jpg",
      "/assets/portfolio/photographie-evenementiel/384321_5342e417497f4f5196d4bd05751eec3f~mv2.jpg",
      "/assets/portfolio/photographie-evenementiel/384321_898e8c875751409a8147eadede85174c~mv2.jpg",
      "/assets/portfolio/photographie-evenementiel/384321_8c1da68042bf4a998317234d9749bd32~mv2.jpg",
      "/assets/portfolio/photographie-evenementiel/384321_9e0dbc4718e54e8484af94de66187604~mv2.jpg",
      "/assets/portfolio/photographie-evenementiel/384321_9fb29ca2d28c41a0bad3aa73f683c5fe~mv2.jpg",
      "/assets/portfolio/photographie-evenementiel/384321_a850cd931d304928ab0b74de5514d9ac~mv2.jpg",
      "/assets/portfolio/photographie-evenementiel/384321_a87fb94556a84207999a1229e40f8803~mv2.jpg",
      "/assets/portfolio/photographie-evenementiel/384321_a8c38e3a6a7e45409999055061775d73~mv2.jpg",
      "/assets/portfolio/photographie-evenementiel/384321_bef96c94f9e142758bac102973a4e12d~mv2.jpg",
      "/assets/portfolio/photographie-evenementiel/384321_cd1dbede8feb42eb930e6ee68259ddd6~mv2.jpg",
      "/assets/portfolio/photographie-evenementiel/384321_dde5e53d24d44a0497502c0de8d3be6f~mv2.jpg",
      "/assets/portfolio/photographie-evenementiel/384321_e3e411a372cf46e6be854a93c13be1ff~mv2.jpg",
      "/assets/portfolio/photographie-evenementiel/384321_e6885c4e38e34d55aace636a7b928a48~mv2.jpg",
      "/assets/portfolio/photographie-evenementiel/384321_f3522e919afc4ce7ac267da3033db8d8~mv2.jpg",
    ],
    institutionnelle: [
      "/assets/portfolio/photographie-institutionnelle/384321_2731fd053554473bb6f40faae2d9663d~mv2.jpg",
      "/assets/portfolio/photographie-institutionnelle/384321_2f466e9188c14020a9305fc36d8c5fb1~mv2.jpg",
      "/assets/portfolio/photographie-institutionnelle/384321_302b43fef1134df7aa4bb88dfee5ea1f~mv2.jpg",
      "/assets/portfolio/photographie-institutionnelle/384321_6ec916ebaaa245d5a835ea137de04625~mv2.jpg",
      "/assets/portfolio/photographie-institutionnelle/384321_8c4a94fd45c54ed59a9b59f99c62265f~mv2.jpg",
      "/assets/portfolio/photographie-institutionnelle/384321_9fa228d033e740d1b1c82f339140cf79~mv2.jpg",
      "/assets/portfolio/photographie-institutionnelle/384321_b39e5edf8b75497e967fd1446de63d3b~mv2.jpg",
      "/assets/portfolio/photographie-institutionnelle/384321_bae73bdd6aae4979b7e19b6ae9baf4b4~mv2.jpg",
      "/assets/portfolio/photographie-institutionnelle/384321_bb79c9d16bbe43bdb931da677c9c0f9b~mv2.jpg",
      "/assets/portfolio/photographie-institutionnelle/384321_d8f99e85b9a84a89a498a58863a7621e~mv2.jpg",
      "/assets/portfolio/photographie-institutionnelle/384321_d9d3037af7b44065b4f8608850258c04~mv2.webp",
    ],
    culinaire: [
      "/assets/portfolio/shooting-culinaire/384321_02f8e4eb09ea4e98bfddcfa53bc2d6e6~mv2.jpg",
      "/assets/portfolio/shooting-culinaire/384321_048a11dd20904d5d93702dc1019a0c96~mv2.jpg",
      "/assets/portfolio/shooting-culinaire/384321_11921691394645a0acc7d12a343118f6~mv2.jpg",
      "/assets/portfolio/shooting-culinaire/384321_4c929dfa17854b2b8dd1593230cfc4ed~mv2.jpg",
      "/assets/portfolio/shooting-culinaire/384321_619ef04441ef4fd98005fc0ec1119cd5~mv2.jpg",
      "/assets/portfolio/shooting-culinaire/384321_8575babd2ccd4c6287386aeeb753ab13~mv2.jpg",
      "/assets/portfolio/shooting-culinaire/384321_9455603b6674469385d4a8f3605cb64a~mv2.jpg",
      "/assets/portfolio/shooting-culinaire/384321_af71283392c942bc8602c39911116be3~mv2.jpg",
      "/assets/portfolio/shooting-culinaire/384321_b78f62bfbd214d64989d89c89da69b95~mv2.jpg",
      "/assets/portfolio/shooting-culinaire/384321_cb2506d84d4c461a94de3c678fb59f9e~mv2.jpg",
      "/assets/portfolio/shooting-culinaire/384321_de5cd6bf75a440e3bd2cb61f32af04ad~mv2.jpg",
      "/assets/portfolio/shooting-culinaire/384321_e8187159661946e6bf957756f99946fa~mv2.jpg",
    ],
    immobilier: [
      "/assets/portfolio/shooting-immobilier/384321_21a34eb4e8e14f10af22ba8f8ae808bf~mv2.jpg",
      "/assets/portfolio/shooting-immobilier/384321_2b159710f8c44060be63c0477cdc470f~mv2.jpg",
      "/assets/portfolio/shooting-immobilier/384321_2c83962425ea43b78db7c6d4534f2345~mv2.jpg",
      "/assets/portfolio/shooting-immobilier/384321_3296c17bde0e41eba225ca69711fbcb3~mv2.jpg",
      "/assets/portfolio/shooting-immobilier/384321_49a01418041a4f25a7e4f49a2b9e11f6~mv2.jpg",
      "/assets/portfolio/shooting-immobilier/384321_5c090c199efc413296739e464fb269b9~mv2.jpg",
      "/assets/portfolio/shooting-immobilier/384321_60b319f446dc4237abe7f2491d357032~mv2.jpg",
      "/assets/portfolio/shooting-immobilier/384321_613bd07d70434250b5cf296213233749~mv2.jpg",
      "/assets/portfolio/shooting-immobilier/384321_846e5faad27a4ca18d5b52cc2d67bf7c~mv2.jpg",
      "/assets/portfolio/shooting-immobilier/384321_8499da67c67b4f29aa44d8c51855bb58~mv2.jpg",
      "/assets/portfolio/shooting-immobilier/384321_90f74d2a78c84b68999fc39cf38741ca~mv2.jpg",
      "/assets/portfolio/shooting-immobilier/384321_b1628d37aa8b4079bc799e4835b0eb54~mv2.jpg",
      "/assets/portfolio/shooting-immobilier/384321_fe36baa754cf48ed92e3337b297599ba~mv2.jpg",
    ],
  },
};

export default siteData;
