import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata({
  title: "White Paper · Quantumwoof Coin",
  description:
    "The Quantumwoof coin white paper — everything quantum. Bringing back the good times of Doge and Shiba Inu with a real community and Hosky, on Cardano, before the coin goes live for trading.",
  path: "/whitepaper",
});

const snapshot = [
  { label: "Created", value: "August 31" },
  { label: "Network", value: "Cardano (native ledger asset)" },
  {
    label: "Trading status",
    value: "Never traded on the elliptic curve — not live for trading yet",
  },
  { label: "Total supply", value: "~100 quadrillion Quantumwoof" },
  {
    label: "Ethos",
    value: "Everything quantum — ushering us into the quantum era, community first, zero quick-rug mindset",
  },
];

function Divider() {
  return (
    <div
      aria-hidden
      className="mx-5 h-px bg-gradient-to-r from-transparent via-white/[0.09] to-transparent sm:mx-8"
    />
  );
}

function SectionLabel({ children, tone }: { children: React.ReactNode; tone: "blue" | "gold" }) {
  return (
    <p className={`card-label ${tone === "blue" ? "text-[#38bdf8]" : "text-[#fbbf24]"}`}>
      {children}
    </p>
  );
}

export default function WhitePaperPage() {
  return (
    <article className="relative mx-auto max-w-2xl overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-b from-slate-900/50 via-slate-950/65 to-slate-950/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_0_80px_-24px_rgba(56,189,248,0.22)] backdrop-blur-xl">
      {/* Ambient whisper glow behind the header and quote */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[120%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.10),transparent_65%)] blur-2xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-[52%] -right-20 h-56 w-72 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(251,191,36,0.07),transparent_65%)] blur-2xl"
      />

      {/* Document header */}
      <header className="relative space-y-3 px-5 pb-5 pt-5 sm:px-8 sm:pb-6 sm:pt-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="card-label text-[#38bdf8]">White Paper · v1.0</p>
          <p className="inline-flex items-center gap-1.5 rounded-full border border-[#fbbf24]/20 bg-[#fbbf24]/[0.05] px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-[#fbbf24]">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[#fbbf24]/80" />
            Cardano · Not live for trading yet
          </p>
        </div>
        <div className="space-y-1">
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Quantumwoof
          </h1>
          <p className="text-lg font-medium tracking-tight text-slate-200 sm:text-xl">
            Ushering Us Into the Quantum Era. Bringing Back the Good Times.
          </p>
        </div>
        <p className="text-xs text-slate-muted sm:text-sm">
          Created August 31 <span aria-hidden className="px-1 text-white/25">·</span> Mascot: Hosky{" "}
          <span aria-hidden className="px-1 text-white/25">·</span> Supply: ~100 Quadrillion
        </p>
      </header>

      <Divider />

      {/* 01 */}
      <section className="relative space-y-2 px-5 py-5 sm:px-8">
        <SectionLabel tone="gold">01 · The Good Times</SectionLabel>
        <p className="text-sm leading-relaxed text-slate">
          <strong className="font-semibold text-white">Dogecoin</strong> launched on December 6,
          2013 with no white paper at all — just a three-hour parody of the “serious” clone
          coins, a forum post, and a motto (<em>Do Only Good Everyday</em>).
        </p>
        <p className="text-sm leading-relaxed text-slate">
          <strong className="font-semibold text-white">Shiba Inu</strong> followed in August 2020
          with a playful “WoofPaper” — an experiment in spontaneous, gatekeeper-free community
          building that turned internet humor into life-changing numbers.
        </p>
        <p className="text-sm leading-relaxed text-slate">
          Both proved a real crowd and a good joke beat a stiff pitch deck every time.
        </p>
      </section>

      <Divider />

      {/* 02 */}
      <section className="relative space-y-2 px-5 py-5 sm:px-8">
        <SectionLabel tone="blue">02 · Decoherence</SectionLabel>
        <p className="text-sm leading-relaxed text-slate">
          Then the copycats arrived — overnight rugs with zero community, zero craft, and zero
          ambition to build anything big. Fun while it lasted, for exactly one wallet.
        </p>
      </section>

      <Divider />

      {/* 03 */}
      <section className="relative space-y-2 px-5 py-5 sm:px-8">
        <SectionLabel tone="gold">03 · Everything Quantum</SectionLabel>
        <p className="text-sm leading-relaxed text-slate">
          <strong className="font-semibold text-white">Quantumwoof is ushering us into the quantum
          era</strong> — carrying Doge’s zero-ego humor and SHIB’s community-first spirit forward
          with <strong className="font-semibold text-white">Hosky</strong>, building a real pack
          and a real world before a single chart exists.
        </p>
        <blockquote className="relative my-3 overflow-hidden rounded-r-xl bg-gradient-to-r from-white/[0.035] to-transparent py-2.5 pl-4 pr-3 text-sm italic leading-relaxed text-slate-200">
          <span
            aria-hidden
            className="absolute inset-y-0 left-0 w-[2px] rounded-full bg-gradient-to-b from-[#fbbf24]/70 via-[#fbbf24]/30 to-[#38bdf8]/70"
          />
          2013, then 13 years later on the 31st — maybe it’s just 1 and 3 taking turns, or
          maybe the universe really wanted another good dog run.
        </blockquote>
        <p className="text-sm leading-relaxed text-slate">
          Created August 31, sharing SHIB’s birth month, Quantumwoof has never traded on
          the elliptic curve — pure mathematics meets pure superposition: minted, unmeasured,
          and waiting for the community to collapse the wave function. Everything quantum.
        </p>
      </section>

      <Divider />

      {/* 04 */}
      <section className="relative px-5 py-5 sm:px-8">
        <SectionLabel tone="blue">04 · Why Cardano &amp; Token Snapshot</SectionLabel>
        <p className="mt-2 text-sm leading-relaxed text-slate">
          Built on <strong className="font-semibold text-white">Cardano</strong> for zero
          full-network downtime since 2017, peer-reviewed Ouroboros proof-of-stake,
          deterministic eUTXO, and native ledger assets — so Quantumwoof lives directly on the
          ledger instead of a custom token contract prone to approval-drain exploits.
        </p>
        <dl className="mt-3 divide-y divide-white/[0.06] border-y border-white/[0.06]">
          {snapshot.map((row) => (
            <div
              key={row.label}
              className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
            >
              <dt className="shrink-0 text-sm text-white">{row.label}</dt>
              <dd className="text-sm leading-relaxed text-slate sm:text-right">{row.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Divider />

      {/* Honesty note */}
      <footer className="relative px-5 py-4 sm:px-8">
        <p className="text-xs leading-relaxed text-slate-muted">
          Quantumwoof is a community meme coin built for good times and big ideas — not
          financial advice or a promise of returns.
        </p>
      </footer>
    </article>
  );
}
