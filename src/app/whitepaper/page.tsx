import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata({
  title: "White Paper · Quantumwoof Coin",
  description:
    "The Quantumwoof coin white paper — remembering the good times of Doge and Shiba Inu, and building a real community with Hosky before the coin goes live for trading on Cardano.",
  path: "/whitepaper",
});

const snapshot = [
  { label: "Created", value: "August 31" },
  { label: "Network", value: "Cardano" },
  { label: "Trading status", value: "Created — not live for trading yet" },
  { label: "Total supply", value: "~100 quadrillion Quantumwoof" },
  { label: "Focus", value: "Community first, real creativity, zero quick-rug mindset" },
];

export default function WhitePaperPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-3">
      <header className="space-y-1.5">
        <p className="card-label text-[#38bdf8]">White Paper · Quantumwoof Coin</p>
        <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          Bringing Back the Good Times
        </h1>
        <p className="inline-flex items-center rounded-full border border-white/[0.1] bg-slate-950/55 px-2.5 py-1 text-xs text-slate backdrop-blur-md">
          Cardano · Not live for trading yet
        </p>
      </header>

      <section className="bento-card space-y-1.5 p-4 sm:p-5">
        <p className="card-label text-[#fbbf24]">01 · Remembering the Good Times</p>
        <h2 className="text-lg font-semibold tracking-tight text-white">
          When a coin felt like a shared good time
        </h2>
        <p className="text-sm leading-relaxed text-slate">
          There was a real moment when coins like Doge and Shiba Inu reached huge numbers,
          brought people together, and changed a lot of lives. It was not corporate hype.
          It was humor, belief, and a community that actually enjoyed showing up.
        </p>
      </section>

      <section className="bento-card space-y-1.5 p-4 sm:p-5">
        <p className="card-label text-[#38bdf8]">02 · Why Things Changed</p>
        <h2 className="text-lg font-semibold tracking-tight text-white">
          Quick gains replaced the community
        </h2>
        <p className="text-sm leading-relaxed text-slate">
          Too many launches since then have been the opposite: quick-gain rugs spun up
          overnight, with no real community, no care, and no inspiration to build anything
          big or lasting.
        </p>
      </section>

      <section className="bento-card space-y-1.5 p-4 sm:p-5">
        <p className="card-label text-[#fbbf24]">03 · What Quantumwoof Is Here For</p>
        <h2 className="text-lg font-semibold tracking-tight text-white">
          The good times, built the right way
        </h2>
        <p className="text-sm leading-relaxed text-slate">
          Quantumwoof wants to bring back those good times the right way — building a real
          community and something memorable with Hosky first, before chasing charts. It was
          created on August 31, the same month Shiba Inu was born in 2020, carrying forward
          the community spirit that started with Dogecoin in December 2013. The coin lives on
          Cardano, and it has not been put online for trading yet, because the community and
          the vision come first.
        </p>
      </section>

      <section className="bento-card p-4 sm:p-5">
        <p className="card-label text-[#38bdf8]">04 · Token Snapshot</p>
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

      <p className="px-1 text-xs leading-relaxed text-slate-muted">
        Quantumwoof is a community meme coin built for good times and big ideas, not
        financial advice or a promise of returns.
      </p>
    </div>
  );
}
