import { useQuery } from "@tanstack/react-query";

import { siteData } from "../../data/siteData";
import { fetchClientLogos } from "../../lib/sanityQueries";

export function ClientsMarquee() {
  const { data } = useQuery({
    queryKey: ["sanity", "clientLogos"],
    queryFn: fetchClientLogos,
    initialData: siteData.references,
    staleTime: 5 * 60_000,
  });

  const refs = data?.length ? data : siteData.references;
  const logos = [...refs, ...refs];

  return (
    <div className="relative overflow-hidden border-y border-border py-6 sm:py-10">
      <div className="flex w-max animate-marquee items-center gap-4 sm:gap-6">
        {logos.map((logo, i) => (
          <div
            key={`${logo.name}-${i}`}
            className={`flex h-14 w-28 shrink-0 items-center justify-center rounded-md px-2 sm:h-20 sm:w-44 sm:px-4 ${logo.onDark ? "border border-border bg-background" : "bg-logo-tile"}`}
          >
            <img
              src={logo.logo}
              alt={logo.name}
              loading="lazy"
              decoding="async"
              className="h-9 w-auto max-w-full sm:h-14 object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
