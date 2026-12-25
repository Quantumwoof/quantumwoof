import type { Metadata } from "next";
import Link from "next/link";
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
    <div className="mx-auto max-w-2xl space-y-6 py-2">
      <header className="space-y-2">
        <p className="card-label text-gold">Reach out</p>
        <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Contacts
        </h1>
        <p className="text-sm leading-relaxed text-slate sm:text-base">
          Questions, sky sightings, bug reports, or a friendly woof — here is where to find
          Quantumwoof.
        </p>
      </header>

      <section className="bento-card p-5 sm:p-6">
        <Socials />
      </section>

      <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-sm text-slate">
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
        <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-muted">
          <Link href="/privacy" className="text-electric hover:underline">
            Privacy
          </Link>
          <Link href="/terms" className="text-electric hover:underline">
            Terms
          </Link>
          <Link href="/" className="text-slate hover:text-white">
            ← Back to Solar System
          </Link>
        </div>
      </section>
    </div>
  );
}
