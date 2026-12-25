"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useWoofProgress } from "@/hooks/useWoofProgress";

export interface ConstellationTopicItem {
  slug: string;
  title: string;
  blurb: string;
  lessonCount: number;
  previewImage?: string;
  previewAlt?: string;
  firstLessonTitle?: string;
}

// Desktop ascending constellation coordinates (viewBox 0 0 1000 410)
const DESKTOP_POINTS: { x: number; y: number; labelDy: number }[] = [
  { x: 68, y: 312, labelDy: 34 },
  { x: 170, y: 266, labelDy: 34 },
  { x: 274, y: 222, labelDy: 34 },
  { x: 382, y: 196, labelDy: 34 },
  { x: 486, y: 236, labelDy: 34 },
  { x: 590, y: 224, labelDy: 34 },
  { x: 696, y: 162, labelDy: 36 },
  { x: 806, y: 112, labelDy: 34 },
  { x: 916, y: 66, labelDy: 34 },
];

// Mobile zig-zag constellation coordinates (viewBox 0 0 360 520)
const MOBILE_POINTS: { x: number; y: number; align: "left" | "right" }[] = [
  { x: 68, y: 42, align: "right" },
  { x: 278, y: 92, align: "left" },
  { x: 86, y: 148, align: "right" },
  { x: 266, y: 204, align: "left" },
  { x: 76, y: 262, align: "right" },
  { x: 274, y: 318, align: "left" },
  { x: 88, y: 374, align: "right" },
  { x: 264, y: 428, align: "left" },
  { x: 180, y: 482, align: "right" },
];

// Deterministic decorative background stars for the nebula canvas
const NEBULA_STARS = Array.from({ length: 78 }, (_, i) => {
  const s1 = Math.sin(i * 19.13 + 7.4) * 43758.5453;
  const s2 = Math.sin(i * 73.91 + 21.7) * 24634.6345;
  const s3 = Math.sin(i * 37.3 + 5.1) * 19283.1234;
  return {
    x: ((s1 - Math.floor(s1)) * 980 + 10).toFixed(1),
    y: ((s2 - Math.floor(s2)) * 390 + 10).toFixed(1),
    r: (0.7 + (s3 - Math.floor(s3)) * 1.4).toFixed(2),
    opacity: (0.28 + ((i * 13) % 10) * 0.065).toFixed(2),
  };
});

function splitLabel(title: string): string[] {
  const words = title.split(" ");
  if (words.length <= 1 || title.length <= 11) return [title];
  if (words.length === 2) return words;
  return [words.slice(0, -1).join(" "), words[words.length - 1]];
}

export function ConstellationCampus({
  topics,
}: {
  topics: ConstellationTopicItem[];
}) {
  const router = useRouter();
  const { ready, isWoofed, woofedCount, totalTopics, progress } =
    useWoofProgress();
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);

  // Next unwoofed topic in suggested order (fallback to last topic when 9/9)
  const nextSuggested =
    topics.find((t) => !(ready && isWoofed(t.slug))) ?? topics[topics.length - 1];
  const activeSlug = selectedSlug ?? nextSuggested?.slug ?? topics[0]?.slug;
  const activeTopic =
    topics.find((t) => t.slug === activeSlug) ?? topics[0];

  const pct = totalTopics > 0 ? Math.min(100, Math.round((woofedCount / totalTopics) * 100)) : 0;

  const handleStarClick = (slug: string) => {
    if (selectedSlug === slug) {
      router.push("/school/" + slug);
      return;
    }
    setSelectedSlug(slug);
  };

  const activeIsStamped = ready && isWoofed(activeTopic.slug);
  const activeIsVisited = ready && progress.visited.includes(activeTopic.slug);

  return (
    <section
      aria-label="Woof School Constellation Path"
      className="relative overflow-hidden rounded-3xl border border-white/12 bg-[#03091a] p-4 shadow-[0_24px_70px_rgba(0,0,0,0.6)] sm:p-7"
    >
      {/* Nebula wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 50% at 15% 30%, rgba(62, 207, 255, 0.13), transparent 62%), radial-gradient(ellipse 55% 45% at 85% 20%, rgba(184, 160, 248, 0.16), transparent 60%), radial-gradient(ellipse 60% 45% at 50% 95%, rgba(245, 197, 66, 0.08), transparent 62%)",
        }}
      />

      {/* Top row: Eyebrow + Heading + Wooftag Progress Pill */}
      <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Woof School
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Open campus
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-slate">
            Follow the constellation or jump to any star freely. Finish all{" "}
            {totalTopics} Tiny Woof Checks for your{" "}
            <span className="text-lavender">Certified Nebula Sniffer</span>{" "}
            sticker &amp; Wooftag.
          </p>
        </div>

        {/* Sleek glass Wooftag progress pill */}
        <div className="w-full shrink-0 rounded-2xl border border-white/15 bg-[#071127]/85 px-4 py-3 backdrop-blur-md sm:w-64">
          <div className="flex items-center justify-between gap-3 text-xs">
            <span className="font-semibold tracking-wide text-white">Wooftag</span>
            <span className="font-mono text-slate">
              {ready ? woofedCount : 0} / {totalTopics} paths stamped
            </span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: pct + "%",
                background:
                  "linear-gradient(90deg, #b8a0f8 0%, #3ecfff 55%, #f5c542 100%)",
              }}
            />
          </div>
        </div>
      </div>

      {/* Desktop interactive constellation SVG (hidden on small phones) */}
      <div className="relative z-10 mt-5 hidden sm:block">
        <svg
          viewBox="0 0 1000 410"
          className="h-auto w-full select-none overflow-visible"
          role="img"
          aria-label="Interactive constellation of 9 Woof School astronomy paths"
        >
          <defs>
            <radialGradient id="star-gold" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fffbeb" />
              <stop offset="35%" stopColor="#f5c542" />
              <stop offset="100%" stopColor="#f5c542" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="star-blue" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="35%" stopColor="#3ecfff" />
              <stop offset="100%" stopColor="#3ecfff" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="star-violet" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="38%" stopColor="#d4c4fd" />
              <stop offset="100%" stopColor="#b8a0f8" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Twinkling background stars */}
          {NEBULA_STARS.map((st, idx) => (
            <circle
              key={idx}
              cx={st.x}
              cy={st.y}
              r={st.r}
              fill="#f8fafc"
              opacity={st.opacity}
            />
          ))}

          {/* Connecting constellation lines */}
          {topics.slice(0, -1).map((t, i) => {
            const a = DESKTOP_POINTS[i];
            const b = DESKTOP_POINTS[i + 1];
            if (!a || !b) return null;
            const nextTopic = topics[i + 1];
            const bothGold = ready && isWoofed(t.slug) && isWoofed(nextTopic.slug);
            const intoActive = nextTopic.slug === activeSlug || t.slug === activeSlug;
            const stroke = bothGold
              ? "#f5c542"
              : intoActive
                ? "#3ecfff"
                : "rgba(212, 196, 253, 0.45)";
            return (
              <line
                key={t.slug + "-line"}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={stroke}
                strokeWidth={bothGold || intoActive ? 2.2 : 1.35}
                strokeOpacity={bothGold || intoActive ? 0.9 : 0.6}
              />
            );
          })}

          {/* 9 Star Nodes */}
          {topics.map((topic, i) => {
            const pt = DESKTOP_POINTS[i];
            if (!pt) return null;
            const stamped = ready && isWoofed(topic.slug);
            const isFocused = topic.slug === activeSlug;
            const fillGrad = stamped
              ? "url(#star-gold)"
              : isFocused
                ? "url(#star-blue)"
                : "url(#star-violet)";
            const coreColor = stamped
              ? "#fffbeb"
              : isFocused
                ? "#ffffff"
                : "#f5f3ff";
            const lines = splitLabel(topic.title);
            return (
              <g
                key={topic.slug}
                transform={"translate(" + pt.x + "," + pt.y + ")"}
                onClick={() => handleStarClick(topic.slug)}
                onMouseEnter={() => setSelectedSlug(topic.slug)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleStarClick(topic.slug);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={
                  topic.title +
                  (stamped ? " (stamped)" : isFocused ? " (selected)" : " (open)")
                }
                className="cursor-pointer focus:outline-none"
              >
                {/* Invisible generous hit area */}
                <circle r="28" fill="transparent" />
                {/* Pulsing concentric rings for focused/next star */}
                {isFocused ? (
                  <>
                    <circle
                      r="26"
                      fill="none"
                      stroke="#3ecfff"
                      strokeWidth="1.4"
                      className="constellation-pulse-ring"
                    />
                    <circle
                      r="17"
                      fill="none"
                      stroke="#3ecfff"
                      strokeWidth="1.2"
                      strokeOpacity="0.8"
                    />
                  </>
                ) : null}
                {/* Soft star halo */}
                <circle r={isFocused ? 24 : 20} fill={fillGrad} opacity={isFocused ? 0.95 : 0.85} />
                {/* 4-point star flare */}
                <path
                  d="M0 -13 L2.2 -2.2 L13 0 L2.2 2.2 L0 13 L-2.2 2.2 L-13 0 L-2.2 -2.2 Z"
                  fill={coreColor}
                  opacity={stamped || isFocused ? 0.95 : 0.78}
                />
                <circle r={isFocused ? 5.2 : 4.2} fill={coreColor} />
                {/* Star label */}
                <text
                  y={pt.labelDy}
                  textAnchor="middle"
                  fill={isFocused ? "#ffffff" : stamped ? "#fde68a" : "#cbd5e1"}
                  fontSize="13"
                  fontWeight={isFocused || stamped ? "600" : "500"}
                >
                  {lines.map((line, li) => (
                    <tspan key={li} x="0" dy={li === 0 ? 0 : 16}>
                      {line}
                    </tspan>
                  ))}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Mobile vertical zig-zag constellation SVG (shown on small phones) */}
      <div className="relative z-10 mt-4 sm:hidden">
        <svg
          viewBox="0 0 360 520"
          className="mx-auto h-auto w-full max-w-[360px] select-none overflow-visible"
          role="img"
          aria-label="Interactive constellation of 9 Woof School astronomy paths"
        >
          <defs>
            <radialGradient id="m-star-gold" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fffbeb" />
              <stop offset="38%" stopColor="#f5c542" />
              <stop offset="100%" stopColor="#f5c542" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="m-star-blue" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="38%" stopColor="#3ecfff" />
              <stop offset="100%" stopColor="#3ecfff" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="m-star-violet" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="40%" stopColor="#d4c4fd" />
              <stop offset="100%" stopColor="#b8a0f8" stopOpacity="0" />
            </radialGradient>
          </defs>

          {topics.slice(0, -1).map((t, i) => {
            const a = MOBILE_POINTS[i];
            const b = MOBILE_POINTS[i + 1];
            if (!a || !b) return null;
            const nextTopic = topics[i + 1];
            const bothGold = ready && isWoofed(t.slug) && isWoofed(nextTopic.slug);
            const intoActive = nextTopic.slug === activeSlug || t.slug === activeSlug;
            return (
              <line
                key={t.slug + "-mline"}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={bothGold ? "#f5c542" : intoActive ? "#3ecfff" : "rgba(212,196,253,0.45)"}
                strokeWidth={bothGold || intoActive ? 2.1 : 1.3}
              />
            );
          })}

          {topics.map((topic, i) => {
            const pt = MOBILE_POINTS[i];
            if (!pt) return null;
            const stamped = ready && isWoofed(topic.slug);
            const isFocused = topic.slug === activeSlug;
            const fillGrad = stamped
              ? "url(#m-star-gold)"
              : isFocused
                ? "url(#m-star-blue)"
                : "url(#m-star-violet)";
            const textX = i === 8 ? 0 : pt.align === "right" ? 26 : -26;
            const textY = i === 8 ? 28 : 4;
            const anchor = i === 8 ? "middle" : pt.align === "right" ? "start" : "end";
            return (
              <g
                key={topic.slug}
                transform={"translate(" + pt.x + "," + pt.y + ")"}
                onClick={() => handleStarClick(topic.slug)}
                role="button"
                tabIndex={0}
                aria-label={topic.title}
                className="cursor-pointer"
              >
                <circle r="24" fill="transparent" />
                {isFocused ? (
                  <circle
                    r="21"
                    fill="none"
                    stroke="#3ecfff"
                    strokeWidth="1.4"
                    className="constellation-pulse-ring"
                  />
                ) : null}
                <circle r={isFocused ? 20 : 16} fill={fillGrad} />
                <path
                  d="M0 -11 L1.8 -1.8 L11 0 L1.8 1.8 L0 11 L-1.8 1.8 L-11 0 L-1.8 -1.8 Z"
                  fill="#ffffff"
                  opacity="0.92"
                />
                <circle r="4" fill="#ffffff" />
                <text
                  x={textX}
                  y={textY}
                  textAnchor={anchor}
                  fill={isFocused ? "#ffffff" : stamped ? "#fde68a" : "#cbd5e1"}
                  fontSize="13"
                  fontWeight={isFocused || stamped ? "600" : "500"}
                >
                  {i + 1}. {topic.title}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Floating glass preview card for the focused/selected star */}
      {activeTopic ? (
        <div className="relative z-10 mt-5 grid gap-4 rounded-2xl border border-white/15 bg-[#08142b]/90 p-4 backdrop-blur-md sm:grid-cols-[200px_1fr] sm:items-center sm:p-5">
          {activeTopic.previewImage ? (
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-white/10 bg-[#0a1224] sm:aspect-[4/3]">
              <Image
                src={activeTopic.previewImage}
                alt={activeTopic.previewAlt ?? activeTopic.title}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 200px"
              />
            </div>
          ) : null}

          <div className="flex flex-col justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={
                    "rounded-full px-2.5 py-0.5 text-[0.68rem] font-semibold uppercase tracking-wide " +
                    (activeIsStamped
                      ? "bg-gold/20 text-gold"
                      : activeIsVisited
                        ? "bg-electric/20 text-electric"
                        : "bg-lavender/20 text-lavender")
                  }
                >
                  {activeIsStamped
                    ? "Stamped"
                    : activeIsVisited
                      ? "In progress"
                      : "Open path"}
                </span>
                <span className="font-mono text-xs text-slate-muted">
                  {activeTopic.lessonCount} slides · Tiny woof check
                </span>
              </div>
              <h2 className="mt-2 text-xl font-semibold text-white">
                {activeTopic.title}
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-slate">
                {activeTopic.blurb}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={"/school/" + activeTopic.slug}
                className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2 text-sm font-semibold text-navy transition hover:bg-gold-dim"
              >
                {activeIsStamped ? "Revisit path →" : "Open " + activeTopic.title + " →"}
              </Link>
              <span className="text-xs text-slate-muted">
                Tap any star above to preview · open campus
              </span>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}