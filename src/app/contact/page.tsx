import type { Metadata } from "next";
import { Socials } from "@/components/Socials";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata({
  title: "Contacts · Quantumwoof",
  description: "Reach Hosky and Quantumwoof by email, X, or GitHub.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-3">
      <header className="space-y-1">
        <p className="card-label text-gold">Reach out</p>
        <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          Contacts
        </h1>
        <p className="text-sm leading-relaxed text-slate sm:text-base">
          Questions, sky sightings, bug reports, or a friendly woof — here is where to find
          Quantumwoof.
        </p>
      </header>

      <section className="bento-card p-4">
        <Socials />
        <div className="mt-3 border-t border-white/[0.08] pt-3 text-sm text-slate">
        <p className="font-medium text-white">Public repository &amp; profile</p>
        <p className="mt-1 leading-relaxed">
          Browse the open-source site code at{" "}
          <a
            href="https://github.com/Quantumwoof"
            target="_blank"
            rel="noopener noreferrer"
            className="text-electric hover:underline"
          >
            github.com/Quantumwoof
          </a>{" "}
          or write directly to{" "}
          <a href={`mailto:${site.contact.email}`} className="text-lavender hover:underline">
            {site.contact.email}
          </a>
          .
        </p>
        </div>
      </section>
    </div>
  );
}
