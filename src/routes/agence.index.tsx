import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { PageHeader } from "../components/shared/PageHeader";
import { CtaBanner } from "../components/home/CtaBanner";
import { cityPages } from "../data/cityPages";
import { seo } from "../lib/seo";

export const Route = createFileRoute("/agence/")({
  head: () =>
    seo({
      title: "Zones d'intervention — Production Vidéo & Communication partout au Maroc | Neyla Production",
      description:
        "Basée à Casablanca, Neyla Production intervient partout au Maroc : Marrakech, Rabat, Tanger, Agadir, Fès. Production vidéo, captation d'événements, photo et communication.",
      path: "/agence",
      breadcrumbs: [{ name: "Zones d'intervention", path: "/agence" }],
    }),
  component: ZonesPage,
});

function ZonesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Zones d'intervention"
        title="Partout au Maroc"
        subtitle="Notre équipe est basée à Casablanca et se déplace dans tout le Royaume pour vos tournages, vos événements et vos shootings."
      />

      <section className="mx-auto w-full max-w-7xl px-5 py-16 md:py-24">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <article className="flex flex-col border border-border bg-card p-8">
            <p className="label-eyebrow">Siège</p>
            <h2 className="mt-3 text-3xl font-bold">Casablanca</h2>
            <p className="mt-3 flex-1 text-sm text-muted-foreground">
              Nos bureaux et notre équipe sont à Casablanca : production vidéo, captation, photo,
              communication digitale et relations presse.
            </p>
            <Link
              to="/nos-services"
              className="mt-6 inline-flex items-center gap-2 font-display text-xs tracking-[0.18em] text-primary uppercase hover:text-foreground"
            >
              Nos services <ArrowUpRight className="size-4" />
            </Link>
          </article>
          {cityPages.map((page) => (
            <article key={page.slug} className="flex flex-col border border-border bg-card p-8">
              <p className="label-eyebrow">Déplacement</p>
              <h2 className="mt-3 text-3xl font-bold">{page.city}</h2>
              <p className="mt-3 flex-1 text-sm text-muted-foreground">{page.metaDescription}</p>
              <Link
                to="/agence/$city"
                params={{ city: page.slug }}
                className="mt-6 inline-flex items-center gap-2 font-display text-xs tracking-[0.18em] text-primary uppercase hover:text-foreground"
              >
                Notre offre à {page.city} <ArrowUpRight className="size-4" />
              </Link>
            </article>
          ))}
        </div>
        <p className="mt-10 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          Votre projet se déroule dans une autre ville, à Meknès, Kénitra, El Jadida, Oujda ou
          ailleurs ? Nous intervenons partout au Maroc.{" "}
          <Link to="/contact" className="text-primary hover:underline">
            Contactez-nous
          </Link>{" "}
          avec le lieu et les dates : nous vous proposons un dispositif et un devis adaptés.
        </p>
      </section>

      <CtaBanner />
    </>
  );
}
