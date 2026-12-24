import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

import { siteData } from "../../data/siteData";
import { fetchClientLogos } from "../../lib/sanityQueries";
import { Reveal } from "./Reveal";

/**
 * Bloc « Ils nous font confiance » de l'accueil : un compteur rouge cadré comme un viseur,
 * à côté d'une grille de logos. Mêmes données que ClientsMarquee (Sanity, sinon siteData).
 */
export function ClientsShowcase({ max = 9 }: { max?: number }) {
  const { data } = useQuery({
    queryKey: ["sanity", "clientLogos"],
    queryFn: fetchClientLogos,
    initialData: siteData.references,
    staleTime: 5 * 60_000,
  });

  const refs = data?.length ? data : siteData.references;
  const shown = refs.slice(0, max);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)]">
      <Reveal className="relative flex min-h-72 flex-col justify-between rounded-md bg-primary p-8 text-primary-foreground md:p-10">
        <span
          aria-hidden
          className="viewfinder [--vf-color:white] [--vf-inset:12px] [--vf-size:20px]"
        />
        <p className="font-heading text-[clamp(5rem,12vw,8.5rem)] leading-none">{refs.length}+</p>
        <div>
          <p className="max-w-[16rem] font-display text-lg leading-snug font-medium">
            marques et institutions qui nous ont confié leur image
          </p>
          <Link
            to="/nos-references"
            className="mt-5 inline-flex items-center gap-2 font-display text-sm font-semibold underline-offset-4 hover:underline"
          >
            Toutes nos références <ArrowRight className="size-4" />
          </Link>
        </div>
      </Reveal>

      <div className="grid grid-cols-3 border-t border-l border-border">
        {shown.map((logo) => (
          <div
            key={logo.name}
            className={`group grid min-h-20 place-items-center border-r border-b border-border p-3 sm:min-h-28 sm:p-6 ${logo.onDark ? "bg-background" : "bg-logo-tile"}`}
          >
            <img
              src={logo.logo}
              alt={logo.name}
              loading="lazy"
              decoding="async"
              className="h-9 w-auto max-w-full sm:h-14 sm:max-w-[150px] object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
