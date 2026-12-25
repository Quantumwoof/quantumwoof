import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata({
  title: "White Paper · Quantumwoof Coin",
  description:
    "The Quantumwoof coin white paper — bringing back the good times of Doge and Shiba Inu with a real community and Hosky, before the coin goes live for trading on Cardano.",
  path: "/whitepaper",
});

const snapshot = [
  { label: "Created", value: "August 31" },
  { label: "Network", value: "Cardano" },
  { label: "Trading status", value: "Created — not live for trading yet" },
  { label: "Total supply", value: "~100 quadrillion Quantumwoof" },
  { label: "Philosophy", value: "Community first, big ideas, zero quick-rug mindset" },
];

const roadmap = [
  {
    phase: "Phase 1",
    title: "Build the World",
    body: "Grow the Quantumwoof home, games, and open sky campus with Hosky so there’s something real to enjoy.",
  },
  {
    phase: "Phase 2",
    title: "Grow the Pack",
    body: "Welcome curious people from everywhere, share voluntary Hosky tips through Wooftags, and build genuine community energy.",
  },
  {
    phase: "Phase 3",
    title: "Open the Doors",
    body: "Bring Quantumwoof online for trading on Cardano only when the community is ready — not as an overnight flip.",
  },
];

function SectionLabel({ children, tone }: { children: React.ReactNode; tone: "blue" | "gold" }) {
  return (
    <p
      className={`card-label ${tone === "blue" ? "text-[#38bdf8]" : "text-[#fbbf24]"}`}
    >
      {children}
    </p>
  );
}

export default function WhitePaperPage() {
  return (
    <article className="mx-auto max-w-2xl overflow-hidden rounded-2xl border border-white/10 bg-slate-950/60 shadow-[0_0_60px_-20px_rgba(56,189,248,0.25)] backdrop-blur-md">
      {/* Document header */}
      <header className="space-y-3 px-5 pb-5 pt-5 sm:px-8 sm:pb-6 sm:pt-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="card-label text-[#38bdf8]">White Paper · v1.0</p>
          <p className="inline-flex items-center gap-1.5 rounded-full border border-[#fbbf24]/25 bg-[#fbbf24]/[0.06] px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-[#fbbf24]">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[#fbbf24]" />
            Cardano · Not live for trading yet
          </p>
        </div>
        <div className="space-y-1">
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Quantumwoof
          </h1>
          <p className="text-lg font-medium tracking-tight text-slate-200 sm:text-xl">
            Bringing Back the Good Times
          </p>
        </div>
        <p className="text-xs text-slate-muted sm:text-sm">
          Created August 31 <span aria-hidden className="px-1 text-white/25">·</span> Mascot: Hosky{" "}
          <span aria-hidden className="px-1 text-white/25">·</span> Supply: ~100 Quadrillion
        </p>
      </header>

      {/* 01 */}
      <section className="space-y-1.5 border-t border-white/[0.08] px-5 py-5 sm:px-8">
        <SectionLabel tone="gold">01 · The Good Times</SectionLabel>
        <h2 className="text-lg font-semibold tracking-tight text-white">
          When a coin felt like a shared good time
        </h2>
        <p className="text-sm leading-relaxed text-slate">
          There was a real moment when dog coins hit huge numbers. Dogecoin, launched on
          December 6, 2013, and Shiba Inu, launched in August 2020, brought regular people
          together and made crypto actually fun — jokes, memes, and a pack that loved showing
          up — instead of stiff corporate hype.
        </p>
      </section>

      {/* 02 */}
      <section className="space-y-1.5 border-t border-white/[0.08] px-5 py-5 sm:px-8">
        <SectionLabel tone="blue">02 · The Rug Era (And Why We’re Skipping It)</SectionLabel>
        <h2 className="text-lg font-semibold tracking-tight text-white">
          Quick gains replaced the community
        </h2>
        <p className="text-sm leading-relaxed text-slate">
          Somewhere along the way, too many launches became overnight quick-gain rugs: spin it
          up, cash out, disappear. No community, no care, and no inspiration to build anything
          big. Fun while it lasted — for exactly one person.
        </p>
      </section>

      {/* 03 */}
      <section className="space-y-1.5 border-t border-white/[0.08] px-5 py-5 sm:px-8">
        <SectionLabel tone="gold">03 · Enter Quantumwoof (The 1 &amp; 3 Coincidence)</SectionLabel>
        <h2 className="text-lg font-semibold tracking-tight text-white">
          The good times, built the right way
        </h2>
        <p className="text-sm leading-relaxed text-slate">
          Quantumwoof wants to replicate those good times the right way: real community, real
          imagination, and something worth sticking around for with Hosky before chasing any
          chart.
        </p>
        <blockquote className="my-3 border-l-2 border-[#fbbf24]/60 pl-3 text-sm italic leading-relaxed text-slate-200">
          2013, then 13 years later on the 31st — maybe it’s just 1 and 3 taking turns, or
          maybe the universe really wanted another good dog run.
        </blockquote>
        <p className="text-sm leading-relaxed text-slate">
          Quantumwoof was created on August 31, sharing its birth month with Shiba Inu. It
          lives on Cardano and has not been put online for trading yet, because the community
          and the vision come first.
        </p>
      </section>

      {/* 04 */}
      <section className="border-t border-white/[0.08] px-5 py-5 sm:px-8">
        <SectionLabel tone="blue">04 · Token Snapshot</SectionLabel>
        <dl className="mt-2 divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {snapshot.map((row) => (
            <div
              key={row.label}
              className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
            >
              <dt className="text-sm text-white">{row.label}</dt>
              <dd className="text-sm text-slate sm:text-right">{row.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 05 */}
      <section className="border-t border-white/[0.08] px-5 py-5 sm:px-8">
        <SectionLabel tone="gold">05 · Simple Roadmap</SectionLabel>
        <ol className="mt-3 space-y-3">
          {roadmap.map((step, i) => (
            <li key={step.phase} className="flex gap-3">
              <span
                aria-hidden
                className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#38bdf8]/30 bg-[#38bdf8]/[0.08] text-xs font-semibold text-[#38bdf8]"
              >
                {i + 1}
              </span>
              <div className="space-y-0.5">
                <h3 className="text-sm font-semibold text-white">
                  {step.phase} — {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Honesty note */}
      <footer className="border-t border-white/[0.08] px-5 py-4 sm:px-8">
        <p className="text-xs leading-relaxed text-slate-muted">
          Quantumwoof is a community meme coin built for good times and big ideas — not
          financial advice or a promise of returns.
        </p>
      </footer>
    </article>
  );
}
