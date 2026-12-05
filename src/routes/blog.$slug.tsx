import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { PageHeader } from "../components/shared/PageHeader";
import { CtaBanner } from "../components/home/CtaBanner";
import { blogPosts, getBlogPost } from "../data/blogPosts";
import { SITE_URL, seo } from "../lib/seo";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getBlogPost(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    const post = loaderData?.post;
    if (!post) return {};
    const path = `/blog/${post.slug}`;
    return seo({
      title: post.metaTitle,
      description: post.metaDescription,
      path,
      type: "article",
      breadcrumbs: [
        { name: "Blog", path: "/blog" },
        { name: post.title, path },
      ],
      schemas: [
        {
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.metaDescription,
          datePublished: post.datePublished,
          dateModified: post.datePublished,
          inLanguage: "fr-MA",
          mainEntityOfPage: `${SITE_URL}${path}`,
          image: `${SITE_URL}/hero-poster.webp`,
          author: { "@id": `${SITE_URL}/#organization` },
          publisher: { "@id": `${SITE_URL}/#organization` },
        },
      ],
    });
  },
  component: BlogPostPage,
});

function BlogPostPage() {
  const { post } = Route.useLoaderData();
  const others = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2);
  const date = new Date(post.datePublished).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <>
      <PageHeader eyebrow="Blog" title={post.title} subtitle={post.excerpt} />

      <article className="mx-auto w-full max-w-3xl px-5 py-12 md:py-16">
        <nav aria-label="Fil d'Ariane" className="mb-8 text-xs text-muted-foreground">
          <Link to="/" className="hover:text-primary">
            Accueil
          </Link>{" "}
          /{" "}
          <Link to="/blog" className="hover:text-primary">
            Blog
          </Link>
          <span className="ml-3">
            {date} · {post.readingMinutes} min de lecture
          </span>
        </nav>

        <div className="space-y-6 text-base leading-relaxed text-muted-foreground">
          {post.body.map((block, i) => {
            if (block.type === "h2") {
              return (
                <h2 key={i} className="pt-6 text-2xl font-bold text-foreground">
                  {block.text}
                </h2>
              );
            }
            if (block.type === "list") {
              return (
                <ul key={i} className="list-disc space-y-2 pl-6">
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              );
            }
            return <p key={i}>{block.text}</p>;
          })}
        </div>

        <div className="mt-12 border border-border bg-card p-8">
          <p className="label-eyebrow">Notre service</p>
          <Link
            to="/services/$slug"
            params={{ slug: post.relatedService.slug }}
            className="mt-3 inline-flex items-center gap-2 text-lg font-bold hover:text-primary"
          >
            {post.relatedService.label} <ArrowUpRight className="size-5" />
          </Link>
        </div>

        {others.length > 0 && (
          <div className="mt-12">
            <p className="label-eyebrow">À lire aussi</p>
            <ul className="mt-4 space-y-3">
              {others.map((p) => (
                <li key={p.slug}>
                  <Link
                    to="/blog/$slug"
                    params={{ slug: p.slug }}
                    className="text-sm text-muted-foreground hover:text-primary"
                  >
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </article>

      <CtaBanner />
    </>
  );
}
