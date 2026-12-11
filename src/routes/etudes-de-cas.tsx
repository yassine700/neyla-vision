import { createFileRoute, Link } from "@tanstack/react-router";

import { PageHeader } from "../components/shared/PageHeader";
import { CtaBanner } from "../components/home/CtaBanner";
import { caseStudies } from "../data/caseStudies";
import { cityPages } from "../data/cityPages";
import { siteData } from "../data/siteData";
import { seo } from "../lib/seo";

export const Route = createFileRoute("/etudes-de-cas")({
  head: () =>
    seo({
      title: "Études de cas : Dreamin Africa, Casa Marathon, Gitex Africa | Neyla Production",
      description:
        "Dreamin Africa, Casa Marathon, Run to Morrow, Karate One Rabat, Gitex Africa, Salon automobile de Tanger : 7 projets racontés, de la demande à la livraison.",
      path: "/etudes-de-cas",
      image: "https://i.ytimg.com/vi/TJsticcbRI8/hqdefault.jpg",
      breadcrumbs: [{ name: "Études de cas", path: "/etudes-de-cas" }],
    }),
  component: EtudesDeCasPage,
});

// Projets déjà racontés en étude de cas : on ne les répète pas dans la grille.
const featuredIds = new Set(caseStudies.map((c) => c.youtubeId));
const otherProjects = siteData.realisations.filter(
  (video, index, all) =>
    video.youtubeId &&
    !featuredIds.has(video.youtubeId) &&
    all.findIndex((v) => v.title === video.title) === index,
);

/** Slug de la page ville correspondante, s'il y en a une. */
function cityPageSlug(city: string) {
  return cityPages.find((c) => c.city === city)?.slug;
}

function EtudesDeCasPage() {
  return (
    <>
      <PageHeader eyebrow="Études de cas" title="Nos projets racontés" />

      <section className="mx-auto w-full max-w-3xl space-y-5 px-5 pt-16 text-sm leading-relaxed text-muted-foreground md:text-base">
        <p>
          Derrière chaque vidéo, il y a une demande, des contraintes de terrain et une équipe
          mobilisée. Voici comment nous avons travaillé sur quelques projets récents, à Casablanca,
          Rabat, Marrakech et Tanger.
        </p>
        <nav aria-label="Études de cas">
          <ul className="flex flex-wrap gap-3">
            {caseStudies.map((cs) => (
              <li key={cs.id}>
                <a
                  href={`#${cs.id}`}
                  className="inline-block border border-border px-3 py-1.5 text-xs text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  {cs.navLabel}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </section>

      <div className="mx-auto w-full max-w-5xl space-y-20 px-5 py-16">
        {caseStudies.map((cs) => (
          <article key={cs.id} id={cs.id} className="scroll-mt-32">
            <p className="label-eyebrow">
              {cs.city}
              {cs.year ? ` · ${cs.year}` : ""}
            </p>
            <h2 className="mt-3 text-2xl font-bold text-foreground md:text-3xl">{cs.title}</h2>

            <div className="mt-8 grid gap-10 lg:grid-cols-5">
              <div className="lg:col-span-3">
                <div className="aspect-video w-full overflow-hidden border border-border bg-card">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${cs.youtubeId}`}
                    title={`Vidéo ${cs.title} — Neyla Production`}
                    loading="lazy"
                    allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                    className="h-full w-full border-0"
                  />
                </div>
              </div>

              <dl className="space-y-4 text-sm lg:col-span-2">
                <div>
                  <dt className="text-muted-foreground">Client</dt>
                  <dd className="text-foreground">{cs.client}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Lieu</dt>
                  <dd className="text-foreground">
                    {cityPageSlug(cs.city) ? (
                      <Link
                        to="/agence/$city"
                        params={{ city: cityPageSlug(cs.city)! }}
                        className="text-primary hover:underline"
                      >
                        {cs.city}
                      </Link>
                    ) : (
                      cs.city
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Prestations</dt>
                  <dd className="text-foreground">{cs.services.join(", ")}</dd>
                </div>
                {cs.delivery && (
                  <div>
                    <dt className="text-muted-foreground">Livraison</dt>
                    <dd className="text-foreground">{cs.delivery}</dd>
                  </div>
                )}
              </dl>
            </div>

            <div className="mt-10 grid gap-8 text-sm leading-relaxed text-muted-foreground md:grid-cols-2 md:text-base">
              <p className="md:col-span-2">{cs.intro}</p>
              <div>
                <h3 className="font-display text-sm tracking-[0.12em] text-foreground uppercase">
                  Le défi
                </h3>
                <p className="mt-2">{cs.challenge}</p>
              </div>
              <div>
                <h3 className="font-display text-sm tracking-[0.12em] text-foreground uppercase">
                  Notre réponse
                </h3>
                <p className="mt-2">{cs.solution}</p>
              </div>
              <div className="md:col-span-2">
                <h3 className="font-display text-sm tracking-[0.12em] text-foreground uppercase">
                  Le résultat
                </h3>
                <p className="mt-2">{cs.result}</p>
                <p className="mt-4">
                  Voir aussi :{" "}
                  <Link
                    to="/services/$slug"
                    params={{ slug: cs.relatedService.slug }}
                    className="text-primary hover:underline"
                  >
                    {cs.relatedService.label}
                  </Link>
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <section className="mx-auto w-full max-w-7xl px-5 pb-16">
        <h2 className="text-2xl font-bold text-foreground md:text-3xl">Autres projets en vidéo</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {otherProjects.map((project) => (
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
                width={480}
                height={360}
                className="aspect-video w-full object-cover"
              />
              <div className="flex items-center justify-between p-4">
                <h3 className="font-display text-sm tracking-[0.12em] uppercase">{project.title}</h3>
                <span className="text-xs text-muted-foreground group-hover:text-primary">
                  Voir la vidéo →
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-3xl px-5 pb-16 text-sm text-muted-foreground md:text-base">
        <p>
          Un événement ou un projet similaire ?{" "}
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
