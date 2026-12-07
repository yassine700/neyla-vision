import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";

import { PageHeader } from "../components/shared/PageHeader";
import { ContactForm } from "../components/shared/ContactForm";
import { Reveal } from "../components/shared/Reveal";
import { company } from "../data/site";
import { seo } from "../lib/seo";

const MAP_QUERY = encodeURIComponent("Neyla Production, 144 Rue Mohamed Smiha, Casablanca");

export const Route = createFileRoute("/contact")({
  head: () =>
    seo({
      title: "Contact & Devis — Agence de Production Vidéo à Casablanca | Neyla Production",
      description:
        "Contactez Neyla Production à Casablanca pour un devis vidéo ou photo : 144 Rue Mohamed Smiha, +212 663 66 88 17, Contact@neylaproduction.ma.",
      path: "/contact",
      breadcrumbs: [{ name: "Contact", path: "/contact" }],
    }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Parlons de votre projet"
        subtitle="Décrivez-nous votre besoin : nous revenons vers vous avec une proposition et un devis sous 24h ouvrées."
      />

      <section className="mx-auto grid w-full max-w-7xl gap-14 px-5 py-16 md:py-24 lg:grid-cols-[1.2fr_0.8fr]">
        <Reveal>
          <ContactForm />
        </Reveal>

        <Reveal delay={0.1} className="space-y-8">
          <div className="border border-border bg-card p-8">
            <p className="label-eyebrow">Coordonnées</p>
            <ul className="mt-6 space-y-5 text-sm">
              <li className="flex gap-4">
                <MapPin className="mt-0.5 size-5 shrink-0 text-primary" />
                <span className="text-muted-foreground">{company.address}</span>
              </li>
              {company.phones.map((phone) => (
                <li key={phone} className="flex gap-4">
                  <Phone className="mt-0.5 size-5 shrink-0 text-primary" />
                  <a
                    href={`tel:${phone.replace(/\s/g, "")}`}
                    className="text-muted-foreground hover:text-primary"
                  >
                    {phone}
                  </a>
                </li>
              ))}
              <li className="flex gap-4">
                <Clock className="mt-0.5 size-5 shrink-0 text-primary" />
                <span className="text-muted-foreground">Du lundi au samedi, de 9h à 18h</span>
              </li>
              <li className="flex gap-4">
                <Mail className="mt-0.5 size-5 shrink-0 text-primary" />
                <a
                  href={`mailto:${company.email}`}
                  className="text-muted-foreground hover:text-primary"
                >
                  {company.email}
                </a>
              </li>
            </ul>
          </div>

          <div className="border border-border bg-card">
            <iframe
              title="Neyla Production sur Google Maps — 144 Rue Mohamed Smiha, Casablanca"
              src={`https://maps.google.com/maps?q=${MAP_QUERY}&z=16&hl=fr&output=embed`}
              className="h-72 w-full border-0 grayscale"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${MAP_QUERY}`}
              target="_blank"
              rel="noreferrer noopener"
              className="flex items-center justify-between gap-2 p-5 font-display text-xs tracking-[0.18em] text-primary uppercase hover:text-foreground"
            >
              Itinéraire vers nos bureaux <ArrowUpRight className="size-4" />
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
