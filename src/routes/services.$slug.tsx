import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";

import { PageHeader } from "../components/shared/PageHeader";
import { SectionHeading } from "../components/shared/SectionHeading";
import { Reveal } from "../components/shared/Reveal";
import { CtaBanner } from "../components/home/CtaBanner";
import { processSteps } from "../data/site";
import { getServicePage, servicePages } from "../data/servicePages";
import { faqSchema, seo, serviceSchema } from "../lib/seo";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const page = getServicePage(params.slug);
    if (!page) throw notFound();
    return { page };
  },
  head: ({ loaderData }) => {
    const page = loaderData?.page;
    if (!page) return {};
    const path = `/services/${page.slug}`;
    return seo({
      title: page.metaTitle,
      description: page.metaDescription,
      path,
      breadcrumbs: [
        { name: "Nos Services", path: "/nos-services" },
        { name: page.navLabel, path },
      ],
      schemas: [
        serviceSchema({
          name: page.h1,
          description: page.metaDescription,
          path,
          serviceType: page.serviceType,
        }),
        faqSchema(page.faqs),
      ],
    });
  },
  component: ServiceLandingPage,
});

function ServiceLandingPage() {
  const { page } = Route.useLoaderData();
  const otherPages = servicePages.filter((p) => p.slug !== page.slug);

  return (
    <>
      <PageHeader eyebrow={page.eyebrow} title={page.h1} subtitle={page.intro} />

      <nav aria-label="Fil d'Ariane" className="mx-auto w-full max-w-7xl px-5 pt-8">
        <ol className="flex flex-wrap gap-2 text-xs text-muted-foreground">
          <li>
            <Link to="/" className="hover:text-primary">
              Accueil
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link to="/nos-services" className="hover:text-primary">
              Nos Services
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li className="text-foreground">{page.navLabel}</li>
        </ol>
      </nav>

      <section className="mx-auto w-full max-w-7xl px-5 py-16 md:py-20">
        <div className="grid gap-6 md:grid-cols-3">
          {page.sections.map((section, i) => (
            <Reveal key={section.title} delay={i * 0.06} className="border border-border bg-card p-8">
              <h2 className="text-3xl font-bold">{section.title}</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{section.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 md:py-20">
          <div>
            <h2 className="text-4xl font-bold md:text-5xl">Ce que nous prenons en charge</h2>
            <ul className="mt-8 space-y-3">
              {page.deliverables.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-muted-foreground">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-4xl font-bold md:text-5xl">Pour quels projets ?</h2>
            <ul className="mt-8 flex flex-wrap gap-3">
              {page.useCases.map((item) => (
                <li key={item} className="border border-border px-4 py-2 text-sm text-muted-foreground">
                  {item}
                </li>
              ))}
            </ul>
            <Link
              to="/nos-realisations"
              className="mt-10 inline-flex items-center gap-2 font-display text-xs tracking-[0.18em] text-primary uppercase hover:text-foreground"
            >
              Voir nos réalisations <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto w-full max-w-7xl px-5 py-16 md:py-20">
          <SectionHeading
            eyebrow="Méthode"
            title="Notre processus"
            subtitle="Un cadre clair, du premier brief à la livraison."
          />
          <div className="mt-12 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <div key={step.step} className="bg-background p-8">
                <p className="font-display text-4xl font-bold text-primary">{step.step}</p>
                <h3 className="mt-4 text-2xl font-bold">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto w-full max-w-3xl px-5 py-16 md:py-20">
          <h2 className="text-4xl font-bold md:text-5xl">Questions fréquentes</h2>
          <div className="mt-8 divide-y divide-border border-y border-border">
            {page.faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="cursor-pointer list-none font-semibold marker:hidden">
                  {faq.question}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto w-full max-w-7xl px-5 py-12">
          <p className="label-eyebrow">Nos autres services</p>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
            {otherPages.map((p) => (
              <li key={p.slug}>
                <Link
                  to="/services/$slug"
                  params={{ slug: p.slug }}
                  className="text-sm text-muted-foreground hover:text-primary"
                >
                  {p.h1}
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
