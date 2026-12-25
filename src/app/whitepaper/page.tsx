import type { Metadata } from "next";
import Link from "next/link";
import { READY_TOPIC_COUNT } from "@/content/woofSchool";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata({
  title: "White Paper · Quantumwoof",
  description:
    "How Quantumwoof works — Hosky's open-campus astronomy garden, Woof School, Hosky Star Form, and Wooftags.",
  path: "/whitepaper",
});

export default function WhitePaperPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 py-2">
      <header className="space-y-3">
        <p className="card-label text-lavender">Field manual · White Paper</p>
        <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Quantumwoof Overview
        </h1>
        <p className="text-sm leading-relaxed text-slate sm:text-base">
          Quantumwoof is a free, open-campus astronomy garden led by Hosky. No account is
          needed to learn about the sky, read field notes, or play Hosky Star Form — wherever
          you are in the world.
        </p>
      </header>

      <section className="bento-card space-y-3 p-5 sm:p-6">
        <p className="card-label text-gold">01 · Open Campus (Woof School)</p>
        <h2 className="text-xl font-semibold text-white">
          {READY_TOPIC_COUNT} micro-lesson paths, zero gates
        </h2>
        <p className="text-sm leading-relaxed text-slate">
          Woof School teaches night-sky fundamentals in short visual slides paired with a
          Tiny Woof Check at the end of each path. Guided order is recommended, but every
          topic stays open so anyone can explore in any order.
        </p>
        <p className="text-sm leading-relaxed text-slate">
          Finishing all {READY_TOPIC_COUNT} open paths unlocks the playful{" "}
          <span className="text-lavender">Certified Nebula Sniffer</span> sticker and lets
          learners mint a <span className="text-electric">Wooftag</span> — a fun completion
          credential with no cash value, never framed as income or financial advice.
        </p>
        <div className="pt-1">
          <Link
            href="/school"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-gold hover:underline"
          >
            Enter Woof School →
          </Link>
        </div>
      </section>

      <section className="bento-card space-y-3 p-5 sm:p-6">
        <p className="card-label text-electric">02 · Recess Game</p>
        <h2 className="text-xl font-semibold text-white">Hosky Star Form</h2>
        <p className="text-sm leading-relaxed text-slate">
          Hosky Star Form turns stellar evolution into a browser game: collect interstellar
          gas, compress clouds across the M · K · G · F · A · B · O spectral ladder, detonate
          stars for speed boosts, bank high-mass stars, and dodge hazards alongside remnants
          to travel as far as you can.
        </p>
        <div className="pt-1">
          <Link
            href="/play/star-form"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-electric hover:underline"
          >
            Play Hosky Star Form →
          </Link>
        </div>
      </section>

      <section className="bento-card space-y-3 p-5 sm:p-6">
        <p className="card-label text-electric-dim">03 · Country-Honest Sky &amp; PWA</p>
        <h2 className="text-xl font-semibold text-white">Global sky, lightweight web app</h2>
        <p className="text-sm leading-relaxed text-slate">
          Quantumwoof&apos;s observatory asks for your country locally before personalizing
          tonight&apos;s visible stars, without baking one country into shared links. The site
          installs cleanly as a Progressive Web App (PWA) so it feels snappy on phones and
          desktops alike.
        </p>
        <div className="flex flex-wrap gap-4 pt-1 text-sm">
          <Link href="/garden" className="font-medium text-electric hover:underline">
            Visit Garden Courtyard →
          </Link>
          <Link href="/notes" className="font-medium text-lavender hover:underline">
            Read Field Notes →
          </Link>
        </div>
      </section>

      <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-sm text-slate">
        <h2 className="text-base font-semibold text-white">Porch rules &amp; transparency</h2>
        <p className="mt-1.5 leading-relaxed">
          Everything on Quantumwoof is free and for curiosity. Read our{" "}
          <Link href="/privacy" className="text-electric hover:underline">
            Privacy
          </Link>{" "}
          and{" "}
          <Link href="/terms" className="text-electric hover:underline">
            Terms
          </Link>{" "}
          pages for how browser progress, optional X sign-in, and house rules work.
        </p>
      </section>
    </div>
  );
}
