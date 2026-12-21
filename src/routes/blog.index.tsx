import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { PageHeader } from "../components/shared/PageHeader";
import { CtaBanner } from "../components/home/CtaBanner";
import { blogPosts } from "../data/blogPosts";
import { seo } from "../lib/seo";

export const Route = createFileRoute("/blog/")({
  head: () =>
    seo({
      title: "Blog — Conseils Vidéo, Photo et Communication au Maroc | Neyla Production",
      description:
        "Conseils pratiques pour réussir vos films d'entreprise, la captation de vos événements, vos shootings photo et votre communication digitale au Maroc.",
      path: "/blog",
      breadcrumbs: [{ name: "Blog", path: "/blog" }],
    }),
  component: BlogIndexPage,
});

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function BlogIndexPage() {
  const posts = [...blogPosts].sort((a, b) => b.datePublished.localeCompare(a.datePublished));

  return (
    <>
      <PageHeader
        eyebrow="Blog"
        title="Conseils vidéo, photo et communication"
        subtitle="Nos conseils pour préparer vos tournages, vos événements et vos contenus, tirés de nos projets au Maroc."
      />

      <section className="mx-auto w-full max-w-7xl px-5 py-16 md:py-24">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col border border-border bg-card p-8 transition-colors hover:border-primary"
            >
              <p className="text-xs text-muted-foreground">
                {formatDate(post.datePublished)} · {post.readingMinutes} min de lecture
              </p>
              <h2 className="mt-4 text-3xl font-bold">
                <Link to="/blog/$slug" params={{ slug: post.slug }} className="hover:text-primary">
                  {post.title}
                </Link>
              </h2>
              <p className="mt-3 flex-1 text-sm text-muted-foreground">{post.excerpt}</p>
              <Link
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="mt-6 inline-flex items-center gap-2 font-display text-xs tracking-[0.18em] text-primary uppercase hover:text-foreground"
              >
                Lire l'article <ArrowUpRight className="size-4" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
