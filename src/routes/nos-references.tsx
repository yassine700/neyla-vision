import { createFileRoute, Link } from "@tanstack/react-router";

import { PageHeader } from "../components/shared/PageHeader";
import { LogoGrid } from "../components/shared/LogoGrid";
import { ClientsMarquee } from "../components/shared/ClientsMarquee";
import { CtaBanner } from "../components/home/CtaBanner";
import { seo } from "../lib/seo";

export const Route = createFileRoute("/nos-references")({
  head: () =>
    seo({
      title: "Nos Références — Clients & Partenaires | Neyla Production",
      description:
        "Lafarge, Hyundai, Richbond, UM6P, Gitex Africa, FRMK… découvrez les marques et institutions qui font confiance à Neyla Production à Casablanca.",
      path: "/nos-references",
      breadcrumbs: [{ name: "Nos Références", path: "/nos-references" }],
    }),
  component: ReferencesPage,
});

function ReferencesPage() {
  return (
    <>
      <PageHeader eyebrow="Clientèle" title="Ils nous font confiance" />

      <section className="mx-auto w-full max-w-7xl px-5 py-16 md:py-24">
        <LogoGrid />
      </section>

      <ClientsMarquee />

      <section className="mx-auto w-full max-w-3xl space-y-5 px-5 py-16 text-sm leading-relaxed text-muted-foreground md:text-base">
        <h2 className="text-2xl font-bold text-foreground md:text-3xl">
          Entreprises, institutions et organisateurs d'événements
        </h2>
        <p>
          Industriels, marques grand public, établissements d'enseignement, salons internationaux et
          événements sportifs : Neyla Production accompagne des clients de secteurs très différents,
          de Casablanca à Rabat, Tanger et Marrakech. Parmi eux figurent Lafarge, Hyundai, Richbond,
          Simmons, Gitex Africa, Africamed, Disagri, la FRMK et la Morocco Foundation.
        </p>
        <p>
          Pour eux, nous réalisons des films institutionnels, la captation de leurs événements, des
          contenus pour les réseaux sociaux, des shootings photo et des actions de relations presse.
          Consultez{" "}
          <Link to="/nos-realisations" className="text-primary hover:underline">
            nos réalisations
          </Link>{" "}
          ou{" "}
          <Link to="/contact" className="text-primary hover:underline">
            demandez un devis
          </Link>{" "}
          pour votre projet.
        </p>
      </section>
      <CtaBanner />
    </>
  );
}
