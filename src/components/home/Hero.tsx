import { motion } from "motion/react";
import { Link } from "@tanstack/react-router";
import { Play, Volume2, VolumeX } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import { siteData } from "../../data/siteData";
import { useHeroContent } from "../../lib/sanityContent";

export function Hero() {
  const [muted, setMuted] = useState(true);
  const playerRef = useRef<HTMLIFrameElement>(null);
  const { data: hero } = useHeroContent();
  // La vidéo Vimeo (plusieurs Mo) n'est chargée qu'une fois la page affichée, pour ne pas
  // retarder le premier affichage. L'image d'aperçu s'affiche immédiatement.
  const [showVideo, setShowVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (nav.connection?.saveData) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    const start = () => {
      timer = setTimeout(() => setShowVideo(true), 1500);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      if (timer) clearTimeout(timer);
    };
  }, []);

  const src = useMemo(() => {
    const params = new URLSearchParams({
      background: "1",
      autoplay: "1",
      loop: "1",
      byline: "0",
      title: "0",
      muted: "1",
      autopause: "0",
      playsinline: "1",
      quality: "auto",
      dnt: "1",
      api: "1",
      player_id: "neyla-hero-player",
    });
    return `https://player.vimeo.com/video/${siteData.heroVideo.vimeoId}?${params.toString()}`;
  }, []);

  // Grand titre : la fin (dernier mot) passe en lettres contour, comme un générique.
  const words = hero.headline.trim().split(/\s+/);
  const solid = words.length > 1 ? words.slice(0, -1).join(" ") : words[0];
  const outlined = words.length > 1 ? words[words.length - 1] : "";
  const ctaLabel = hero.ctaText.charAt(0).toUpperCase() + hero.ctaText.slice(1).toLowerCase();

  const sendPlayerCommand = (method: string, value?: number) => {
    playerRef.current?.contentWindow?.postMessage({ method, value }, "https://player.vimeo.com");
  };

  const toggleSound = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    sendPlayerCommand("setVolume", nextMuted ? 0 : 1);
    sendPlayerCommand("play");
  };

  return (
    <section className="relative flex min-h-svh items-center overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden bg-[#07080a]"
      >
        <img
          src="/hero-poster.webp"
          srcSet="/hero-poster-960.webp 960w, /hero-poster.webp 1920w"
          sizes="100vw"
          alt=""
          width={1920}
          height={1080}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {showVideo && (
        <iframe
          id="neyla-hero-player"
          ref={playerRef}
          src={src}
          title="Showreel Neyla Production"
          allow="autoplay; fullscreen; picture-in-picture"
          onLoad={() => {
            sendPlayerCommand("play");
            setTimeout(() => setVideoReady(true), 800);
          }}
          className={`absolute top-1/2 left-1/2 aspect-video h-[56.25vw] min-h-full w-[177.77vh] min-w-full -translate-x-1/2 -translate-y-1/2 border-0 transition-opacity duration-700 ${
            videoReady ? "opacity-100" : "opacity-0"
          }`}
        />
        )}
      </div>
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-[#07080a]/95 via-[#07080a]/55 to-[#07080a]/20"
      />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />

      {/* Habillage viseur de caméra */}
      <div aria-hidden className="viewfinder [--vf-inset:96px_20px_20px] [--vf-size:34px] md:[--vf-inset:128px_32px_32px]" />
      <div
        aria-hidden
        className="absolute top-[112px] right-9 flex items-center gap-2 font-display text-xs font-semibold tracking-[0.2em] md:top-[148px] md:right-14"
      >
        <span className="rec-dot" /> REC
      </div>
      <div aria-hidden className="cine-meta absolute right-9 bottom-9 hidden sm:block md:right-14 md:bottom-12">
        TC <Timecode /> · 4K · 25 FPS
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-8 pt-36 pb-28 md:px-14">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="label-eyebrow"
        >
          Casablanca · Maroc
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="mt-5 text-[clamp(3.6rem,12vw,10rem)] leading-[0.86] drop-shadow-xl"
        >
          {solid ? <span className="block">{solid}</span> : null}
          {outlined ? <span className="block text-outline">{outlined}</span> : null}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 max-w-2xl font-display text-base font-semibold md:text-xl"
        >
          {hero.subheadlineLines.map((line) => line.replace(/\.$/, "")).join(" · ")}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-9 flex flex-wrap gap-3"
        >
          <Link to="/nos-realisations" className="btn-red">
            <Play className="size-4 fill-current" /> Voir nos réalisations
          </Link>
          <Link to="/contact" className="btn-ghost bg-background/30 backdrop-blur">
            {ctaLabel}
          </Link>
        </motion.div>
      </div>

      <button
        type="button"
        onClick={toggleSound}
        aria-label={muted ? "Activer le son" : "Couper le son"}
        className="absolute bottom-9 left-9 z-10 grid size-11 place-items-center rounded-full border border-border bg-background/60 backdrop-blur transition-colors hover:border-primary hover:text-primary md:bottom-12 md:left-14"
      >
        {muted ? <VolumeX className="size-5" /> : <Volume2 className="size-5" />}
      </button>
    </section>
  );
}

// Timecode qui défile (HH:MM:SS:images à 25 i/s), mis à jour sans re-rendu React.
function Timecode() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = performance.now();
    let raf = 0;
    const pad = (n: number) => String(n).padStart(2, "0");
    const tick = (now: number) => {
      const frames = Math.floor(((now - start) / 1000) * 25);
      const f = frames % 25;
      const sec = Math.floor(frames / 25);
      if (ref.current) {
        ref.current.textContent = `${pad(Math.floor(sec / 3600))}:${pad(Math.floor(sec / 60) % 60)}:${pad(sec % 60)}:${pad(f)}`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return <span ref={ref}>00:00:00:01</span>;
}
