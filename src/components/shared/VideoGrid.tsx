import { motion } from "motion/react";
import { Play } from "lucide-react";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { siteData } from "../../data/siteData";
import { fetchProjects, type PortfolioProject } from "../../lib/sanityQueries";
import { VideoLightbox } from "./VideoLightbox";

function prettify(title: string) {
  return title.replace(/^\d+\s+/, "").trim();
}

// Vidéo Instagram : le lecteur d'Instagram s'affiche dans la carte (en-tête rogné).
function InstagramVideoCard({ id, title }: { id: string; title: string }) {
  return (
    <div className="group overflow-hidden rounded-md border border-border bg-card text-left transition-colors duration-300 hover:border-primary">
      <div className="relative aspect-video overflow-hidden bg-black">
        <iframe
          title={title}
          src={`https://www.instagram.com/reel/${id}/embed`}
          loading="lazy"
          allow="encrypted-media; picture-in-picture"
          allowFullScreen
          scrolling="no"
          className="absolute top-[-56px] left-0 h-[calc(100%_+_400px)] w-full border-0"
        />
      </div>
      <div className="p-5">
        <p className="font-display text-base leading-snug font-semibold">{title}</p>
      </div>
    </div>
  );
}

export function VideoGrid({ limit }: { limit?: number }) {
  const [active, setActive] = useState<PortfolioProject | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ["sanity", "projects"],
    queryFn: fetchProjects,
    initialData: siteData.realisations as PortfolioProject[],
    staleTime: 5 * 60_000,
  });

  const all = data?.length ? data : (siteData.realisations as PortfolioProject[]);
  const videos = limit ? all.slice(0, limit) : all;

  if (isLoading && !data) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: limit ?? 6 }).map((_, i) => (
          <div key={i} className="animate-pulse rounded-xl bg-neutral-900">
            <div className="aspect-video rounded-xl bg-neutral-900" />
            <div className="p-5">
              <div className="h-3 w-2/3 rounded bg-neutral-800" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((video, i) => video.instagramId ? (
          <InstagramVideoCard key={video.instagramId} id={video.instagramId} title={prettify(video.title)} />
        ) : (
          <motion.button
            key={video.youtubeId ?? video.url ?? video.title}
            type="button"
            onClick={() => setActive(video)}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: Math.min(i, 5) * 0.05 }}
            whileHover={{ y: -6 }}
            className="group overflow-hidden rounded-md border border-border bg-card text-left transition-colors duration-300 hover:border-primary hover:shadow-[0_24px_48px_-28px_var(--primary)]"
          >
            <div className="relative aspect-video overflow-hidden bg-secondary">
              <img
                src={video.thumbnail ?? `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`}
                alt={prettify(video.title)}
                loading="lazy"
                decoding="async"
                className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/30 transition-colors duration-300" />
              <span aria-hidden className="viewfinder [--vf-inset:10px] [--vf-size:16px]" />
              <span aria-hidden className="absolute top-4 left-5 flex items-center gap-1.5 font-display text-[10px] font-semibold tracking-[0.18em]">
                <span className="rec-dot is-static size-1.5" /> REC
              </span>
              <span aria-hidden className="cine-meta absolute top-4 right-5 text-white/70">
                Clip {String(i + 1).padStart(2, "0")} · 4K · 25 FPS
              </span>
              <span className="absolute inset-0 grid place-items-center">
                <span className="grid size-14 scale-90 place-items-center rounded-full bg-primary text-primary-foreground opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                  <Play className="size-5 fill-current" />
                </span>
              </span>
            </div>
            <div className="flex items-start justify-between gap-4 p-5">
              <p className="font-display text-base leading-snug font-semibold">
                {prettify(video.title)}
              </p>
              <span className="mt-0.5 inline-flex shrink-0 items-center gap-1 font-display text-xs font-semibold text-primary">
                Lire <Play className="size-3 fill-current" />
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      {active ? (
        <VideoLightbox
          youtubeId={active.youtubeId ?? ""}
          title={prettify(active.title)}
          onClose={() => setActive(null)}
        />
      ) : null}
    </>
  );
}
