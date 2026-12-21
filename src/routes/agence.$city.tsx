import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowUpRight, Check, MapPin } from "lucide-react";

import { PageHeader } from "../components/shared/PageHeader";
import { Reveal } from "../components/shared/Reveal";
import { CtaBanner } from "../components/home/CtaBanner";
import { caseStudies } from "../data/caseStudies";
import { cityPages, getCityPage } from "../data/cityPages";
import { faqSchema, seo, SITE_URL } from "../lib/seo";

export const Route = createFileRoute("/agence/$city")({
  loader: ({ params }) => {
    const page = getCityPage(params.city);
    if (!page) throw notFound();
    return { page };
  },
  head: ({ loaderData }) => {
    const page = loaderData?.page;
    if (!page) return {};
    const path = `/agence/${page.slug}`;
    return seo({
      title: page.metaTitle,
      description: page.metaDescription,
      path,
      breadcrumbs: [
        { name: "Zones d'intervention", path: "/agence" },
        { name: page.city, path },
      ],
      schemas: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: page.h1,
          description: page.metaDescription,
          serviceType: "Production audiovisuelle et communication",
          url: `${SITE_URL}${path}`,
          provider: { "@id": `${SITE_URL}/#organization` },
          areaServed: { "@type": "City", name: page.city },
        },
        faqSchema(page.faqs),
      ],
    });
  },
  component: CityPageView,
});

function CityPageView() {
  const { page } = Route.useLoaderData();
  const cityCases = caseStudies.filter((cs) => cs.city === page.city);
  const otherCities = cityPages.filter((c) => c.slug !== page.slug);

  return (
    <>
      <PageHeader eyebrow={page.city} title={page.h1} subtitle={page.intro} />

      <nav aria-label="Fil d'Ariane" className="mx-auto w-full max-w-7xl px-5 pt-8">
        <ol className="flex flex-wrap gap-2 text-xs text-muted-foreground">
          <li>
            <Link to="/" className="hover:text-primary">
              Accueil
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link to="/agence" className="hover:text-primary">
              Zones d'intervention
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li className="text-foreground">{page.city}</li>
        </ol>
      </nav>

      <section className="mx-auto w-full max-w-7xl px-5 py-16 md:py-20">
        <h2 className="text-4xl font-bold md:text-5xl">Nos services à {page.city}</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {page.services.map((service, i) => (
            <Reveal key={service.label} delay={i * 0.05} className="border border-border bg-card p-8">
              <h3 className="text-2xl font-bold">
                {service.label} à {page.city}
              </h3>
              <p className="mt-3 text-sm text-muted-foreground">{service.text}</p>
              <Link
                to="/services/$slug"
                params={{ slug: service.slug }}
                className="mt-6 inline-flex items-center gap-2 font-display text-xs tracking-[0.18em] text-primary uppercase hover:text-foreground"
              >
                Voir le service <ArrowUpRight className="size-4" />
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto w-full max-w-7xl px-5 py-16 md:py-20">
          <h2 className="text-4xl font-bold md:text-5xl">Pour qui nous travaillons à {page.city}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {page.sectors.map((sector) => (
              <div key={sector.title}>
                <h3 className="text-2xl font-bold">{sector.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{sector.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {cityCases.length > 0 ? (
        <section className="border-t border-border">
          <div className="mx-auto w-full max-w-7xl px-5 py-16 md:py-20">
            <h2 className="text-4xl font-bold md:text-5xl">
              {cityCases.length > 1 ? "Études de cas" : "Étude de cas"} à {page.city}
            </h2>
            <div className="mt-10 grid gap-8 md:grid-cols-2">
              {cityCases.map((cs) => (
                <Link
                  key={cs.id}
                  to="/etudes-de-cas"
                  hash={cs.id}
                  className="group block border border-border transition-colors hover:border-primary"
                >
                  <img
                    src={`https://i.ytimg.com/vi/${cs.youtubeId}/hqdefault.jpg`}
                    alt={`Vidéo ${cs.title} — Neyla Production`}
                    loading="lazy"
                    width={480}
                    height={360}
                    className="aspect-video w-full object-cover"
                  />
                  <div className="p-6">
                    <p className="label-eyebrow">{cs.services.join(" · ")}</p>
                    <h3 className="mt-3 text-2xl font-bold">{cs.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{cs.intro}</p>
                    <span className="mt-4 inline-flex items-center gap-2 font-display text-xs tracking-[0.18em] text-primary uppercase group-hover:text-foreground">
                      Lire l'étude de cas <ArrowUpRight className="size-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="border-t border-border">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 md:py-20">
          <div>
            <h2 className="text-4xl font-bold md:text-5xl">
              {page.projects.length > 0 ? `Nos projets à ${page.city}` : `Intervenir à ${page.city}`}
            </h2>
            {page.projects.length > 0 ? (
              <ul className="mt-8 space-y-3">
                {page.projects.map((project) => (
                  <li key={project} className="flex gap-3 text-sm text-muted-foreground">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                    {project}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
                Nous accompagnons des marques, institutions et organisateurs d'événements partout au
                Maroc. Découvrez{" "}
                <Link to="/nos-realisations" className="text-primary hover:underline">
                  nos réalisations
                </Link>{" "}
                pour voir le type de projets que nous pouvons mener à {page.city}.
              </p>
            )}
            <Link
              to="/nos-realisations"
              className="mt-8 inline-flex items-center gap-2 font-display text-xs tracking-[0.18em] text-primary uppercase hover:text-foreground"
            >
              Voir toutes nos réalisations <ArrowUpRight className="size-4" />
            </Link>
          </div>
          <div className="border border-border bg-card p-8">
            <p className="label-eyebrow">Organisation</p>
            <p className="mt-4 flex gap-3 text-sm leading-relaxed text-muted-foreground">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
              <span>
                Équipe basée à Casablanca, intervenant à {page.city}. {page.logistics}
              </span>
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto w-full max-w-3xl px-5 py-16 md:py-20">
          <h2 className="text-4xl font-bold md:text-5xl">Questions fréquentes</h2>
          <div className="mt-8 divide-y divide-border border-y border-border">
            {page.faqs.map((faq) => (
              <details key={faq.question} className="py-5">
                <summary className="cursor-pointer list-none font-semibold">{faq.question}</summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto w-full max-w-7xl px-5 py-12">
          <p className="label-eyebrow">Nous intervenons aussi à</p>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
            <li>
              <Link to="/nos-services" className="text-sm text-muted-foreground hover:text-primary">
                Casablanca
              </Link>
            </li>
            {otherCities.map((c) => (
              <li key={c.slug}>
                <Link
                  to="/agence/$city"
                  params={{ city: c.slug }}
                  className="text-sm text-muted-foreground hover:text-primary"
                >
                  {c.city}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
