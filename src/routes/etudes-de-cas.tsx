import { createFileRoute, Link } from "@tanstack/react-router";

import { PageHeader } from "../components/shared/PageHeader";
import { CtaBanner } from "../components/home/CtaBanner";
import { siteData } from "../data/siteData";
import { seo } from "../lib/seo";

// Les récits détaillés (contexte, défi, dispositif, résultats) seront ajoutés projet par
// projet. Tant qu'ils ne sont pas rédigés, la page reste hors index (noindex, follow)
// pour ne pas présenter à Google une page de contenu encore mince.
const head = seo({
  title: "Études de cas — Projets vidéo & événementiels | Neyla Production",
  description:
    "Les coulisses de nos projets : salons, événements sportifs, films de marque. Études de cas Neyla Production, agence de production audiovisuelle à Casablanca.",
  path: "/etudes-de-cas",
  breadcrumbs: [{ name: "Études de cas", path: "/etudes-de-cas" }],
});

export const Route = createFileRoute("/etudes-de-cas")({
  head: () => ({
    ...head,
    meta: [...head.meta, { name: "robots", content: "noindex, follow" }],
  }),
  component: EtudesDeCasPage,
});

// Un projet par titre (la première vidéo sert de visuel).
const projects = siteData.realisations.filter(
  (video, index, all) =>
    video.youtubeId && all.findIndex((v) => v.title === video.title) === index,
);

function EtudesDeCasPage() {
  return (
    <>
      <PageHeader eyebrow="Études de cas" title="Nos projets racontés" />

      <section className="mx-auto w-full max-w-3xl space-y-5 px-5 pt-16 text-sm leading-relaxed text-muted-foreground md:text-base">
        <p>
          Derrière chaque vidéo, il y a un brief, des contraintes de terrain et une équipe mobilisée.
          Nous préparons ici le récit détaillé de nos projets : le contexte du client, le dispositif
          mis en place et ce qui a été livré. En attendant, retrouvez ci-dessous les projets
          concernés et leurs vidéos.
        </p>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-6 px-5 py-16 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <a
            key={project.title}
            href={project.url}
            target="_blank"
            rel="noreferrer noopener"
            className="group block border border-border transition-colors hover:border-primary"
          >
            <img
              src={`https://i.ytimg.com/vi/${project.youtubeId}/hqdefault.jpg`}
              alt={`Vidéo ${project.title} — Neyla Production`}
              loading="lazy"
              className="aspect-video w-full object-cover"
            />
            <div className="flex items-center justify-between p-4">
              <h2 className="font-display text-sm tracking-[0.12em] uppercase">{project.title}</h2>
              <span className="text-xs text-muted-foreground group-hover:text-primary">
                Voir la vidéo →
              </span>
            </div>
          </a>
        ))}
      </section>

      <section className="mx-auto w-full max-w-3xl px-5 pb-16 text-sm text-muted-foreground md:text-base">
        <p>
          Un projet similaire ?{" "}
          <Link to="/contact" className="text-primary hover:underline">
            Parlons-en
          </Link>{" "}
          ou découvrez{" "}
          <Link to="/nos-realisations" className="text-primary hover:underline">
            toutes nos réalisations
          </Link>
          .
        </p>
      </section>
      <CtaBanner />
    </>
  );
}
