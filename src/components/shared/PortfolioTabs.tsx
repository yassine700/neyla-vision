import { Camera, Clapperboard, Film } from "lucide-react";
import { useState } from "react";

import { VideoGrid } from "./VideoGrid";
import { PhotoGallery } from "./PhotoGallery";
import { ReelsGallery } from "./ReelsGallery";

export function PortfolioTabs({ videoLimit }: { videoLimit?: number }) {
  const [tab, setTab] = useState<"videos" | "reels" | "photos">("videos");

  return (
    <div>
      <div className="mb-10 inline-flex rounded-full border border-border p-1">
        <button
          type="button"
          onClick={() => setTab("videos")}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 font-display text-xs font-semibold tracking-[0.14em] uppercase transition-colors sm:px-6 ${
            tab === "videos" ? "bg-primary text-primary-foreground" : "text-muted-foreground"
          }`}
        >
          <Film className="size-4" /> Vidéos
        </button>
        <button
          type="button"
          onClick={() => setTab("reels")}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 font-display text-xs font-semibold tracking-[0.14em] uppercase transition-colors sm:px-6 ${
            tab === "reels" ? "bg-primary text-primary-foreground" : "text-muted-foreground"
          }`}
        >
          <Clapperboard className="size-4" /> Reels
        </button>
        <button
          type="button"
          onClick={() => setTab("photos")}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 font-display text-xs font-semibold tracking-[0.14em] uppercase transition-colors sm:px-6 ${
            tab === "photos" ? "bg-primary text-primary-foreground" : "text-muted-foreground"
          }`}
        >
          <Camera className="size-4" /> Photos
        </button>
      </div>

      {tab === "videos" ? (
        <VideoGrid {...(videoLimit ? { limit: videoLimit } : {})} />
      ) : tab === "reels" ? (
        <ReelsGallery />
      ) : (
        <PhotoGallery />
      )}
    </div>
  );
}
