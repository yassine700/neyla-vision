import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Hero } from "../components/home/Hero";
import { CtaBanner } from "../components/home/CtaBanner";
import { AboutIntro } from "../components/home/AboutIntro";
import { TeamSection } from "../components/home/TeamSection";
import { InstagramBlock } from "../components/home/InstagramBlock";
import { SectionHeading } from "../components/shared/SectionHeading";
import { ServiceCard } from "../components/shared/ServiceCard";
import { PortfolioTabs } from "../components/shared/PortfolioTabs";
import { ClientsMarquee } from "../components/shared/ClientsMarquee";
import { ClientsShowcase } from "../components/shared/ClientsShowcase";
import { ContactForm } from "../components/shared/ContactForm";
import { useServicesContent, useSiteSettings } from "../lib/sanityContent";
import { seo } from "../lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    seo({
      title: "Agence de Communication & Production Audiovisuelle à Casablanca | Neyla Production",
      description:
        "Agence de communication et boîte de production audiovisuelle à Casablanca : vidéo, photographe, réseaux sociaux, motion design et relations presse, partout au Maroc.",
      path: "/",
    }),
  component: HomePage,
});

function HomePage() {
  const { data: services } = useServicesContent();
  const { data: settings } = useSiteSettings();

  return (
    <>
      <Hero />

      <section className="border-t border-border">
        <div className="mx-auto w-full max-w-7xl px-5 py-20 md:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Portfolio"
              title="Réalisations récentes"
              subtitle="Une sélection de films institutionnels, événementiels et corporate."
            />
            <Link
              to="/nos-realisations"
              className="inline-flex items-center gap-2 font-display text-sm font-semibold text-primary"
            >
              Voir plus <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-12">
            <PortfolioTabs videoLimit={6} />
          </div>
          <div className="mt-12 flex justify-center">
            <Link
              to="/nos-realisations"
              className="btn-ghost px-7 py-4 hover:border-primary hover:text-primary"
            >
              Voir plus <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-border pt-20 md:pt-28">
        <div className="mx-auto w-full max-w-7xl px-5 pb-14">
          <SectionHeading eyebrow="Clients & partenaires" title="Ils nous font confiance" />
          <div className="mt-12">
            <ClientsShowcase />
          </div>
        </div>
        <ClientsMarquee />
      </section>

      <section className="mx-auto w-full max-w-7xl px-5 py-20 md:py-28">
        <SectionHeading
          eyebrow="Nos expertises"
          title={settings.servicesTitle}
          subtitle={settings.servicesSubtitle}
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <ServiceCard key={service.slug} service={service} index={i} />
          ))}
        </div>
      </section>

      <CtaBanner />

      <AboutIntro />

      <TeamSection limit={3} showCta />

      <InstagramBlock />

      <section className="border-t border-border">
        <div className="mx-auto w-full max-w-4xl px-5 py-20 md:py-28">
          <SectionHeading
            eyebrow="Contact"
            title="Demander un devis"
            subtitle="Parlez-nous de votre projet, notre équipe vous répond sous 24h ouvrées."
            align="center"
          />
          <div className="mt-12">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
