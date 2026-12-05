import { createFileRoute, Link } from "@tanstack/react-router";

import { PageHeader } from "../components/shared/PageHeader";
import { PortfolioTabs } from "../components/shared/PortfolioTabs";
import { CtaBanner } from "../components/home/CtaBanner";
import { seo } from "../lib/seo";

export const Route = createFileRoute("/nos-realisations")({
  head: () =>
    seo({
      title: "Nos Réalisations — Portfolio Vidéo & Photo | Neyla Production",
      description:
        "Découvrez nos réalisations à Casablanca : films institutionnels, aftermovies événementiels, shooting corporate, culinaire et immobilier au Maroc.",
      path: "/nos-realisations",
      breadcrumbs: [{ name: "Nos Réalisations", path: "/nos-realisations" }],
    }),
  component: PortfolioPage,
});

function PortfolioPage() {
  return (
    <>
      <PageHeader
        eyebrow="Portfolio"
        title="Nos Réalisations"
        subtitle="Vidéos et photographies produites pour nos clients : institutionnel, événementiel, corporate et campagnes de marque."
      />

      <section className="mx-auto w-full max-w-7xl px-5 py-16">
        <PortfolioTabs />
      </section>

      <section className="border-t border-border">
        <div className="mx-auto w-full max-w-3xl space-y-5 px-5 py-16 text-sm leading-relaxed text-muted-foreground md:text-base">
          <h2 className="text-2xl font-bold text-foreground md:text-3xl">
            Des productions vidéo et photo pour les marques et les événements au Maroc
          </h2>
          <p>
            Depuis Casablanca, Neyla Production filme et photographie des événements, des entreprises
            et des marques partout au Maroc : salons professionnels, conférences, compétitions
            sportives, lancements de produits et films institutionnels. Notre portfolio réunit
            notamment Dreamin Africa, Casa Marathon, Karate One Rabat, le Salon International du
            Textile, Africamed, Disagri Maroc, Lafarge, Hyundai et Richbond.
          </p>
          <p>
            Chaque projet est pris en charge par une seule équipe, de la préparation au montage :
            captation multi-caméras, prises de vue au drone, interviews, aftermovies, reels pour les
            réseaux sociaux et shooting photo corporate, culinaire ou immobilier.
          </p>
          <p>
            Vous préparez un projet similaire ? Découvrez notre offre de{" "}
            <Link
              to="/services/$slug"
              params={{ slug: "production-video-casablanca" }}
              className="text-primary hover:underline"
            >
              production vidéo à Casablanca
            </Link>
            , de{" "}
            <Link
              to="/services/$slug"
              params={{ slug: "captation-evenementielle-maroc" }}
              className="text-primary hover:underline"
            >
              captation d'événements au Maroc
            </Link>{" "}
            et de{" "}
            <Link
              to="/services/$slug"
              params={{ slug: "shooting-photo-corporate-casablanca" }}
              className="text-primary hover:underline"
            >
              shooting photo corporate
            </Link>
            .
          </p>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
