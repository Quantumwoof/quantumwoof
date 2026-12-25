import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ConstellationCampus,
  type ConstellationTopicItem,
} from "@/components/school/ConstellationCampus";
import { SnifferCertificate } from "@/components/school/SnifferCertificate";
import { TopicStamp } from "@/components/school/TopicStamp";
import { schoolTopics, suggestedOrder } from "@/content/woofSchool";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata({
  title: "Woof School · Hosky",
  description:
    "Open campus astronomy with Hosky — micro-lessons, tiny woof checks, Certified Nebula Sniffer.",
  path: "/school",
});

export default function SchoolCampusPage() {
  const bySlug = Object.fromEntries(schoolTopics.map((t) => [t.slug, t]));
  const ordered = suggestedOrder.map((s) => bySlug[s]).filter(Boolean);
  const ready = ordered.filter((t) => t.status === "ready");
  const later = ordered.filter((t) => t.status === "later");

  const constellationTopics: ConstellationTopicItem[] = ready.map((topic) => ({
    slug: topic.slug,
    title: topic.title,
    blurb: topic.blurb,
    lessonCount: topic.lessons.length,
    previewImage: topic.lessons[0]?.image,
    previewAlt: topic.lessons[0]?.imageAlt,
    firstLessonTitle: topic.lessons[0]?.title,
  }));

  return (
    <div className="space-y-6 py-2">
      <ConstellationCampus topics={constellationTopics} />

      {/* Certificate & Wooftag auto-mint (preserves #certificate + WooftagMint) */}
      <SnifferCertificate />

      <aside className="rounded-2xl border border-gold/30 bg-gold/[0.05] p-4">
        <p className="card-label text-gold-dim">Recess game</p>
        <p className="mt-1 text-sm text-slate">
          Learn how stars form by playing it —{" "}
          <Link href="/play/star-form" className="text-gold hover:underline">
            Hosky Star Form
          </Link>
          : collapse gas into O to M stars for speed boosts and travel as far as you can.
        </p>
      </aside>

      <section id="campus-map">
        <div className="mb-3 flex items-end justify-between gap-3">
          <h2 className="text-lg font-semibold text-white">All open paths</h2>
          <p className="text-xs text-slate-muted">Always open · never a gate</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ready.map((topic, i) => (
            <Link
              key={topic.slug}
              href={"/school/" + topic.slug}
              className="bento-card group flex flex-col justify-between p-4 transition hover:border-electric/45"
            >
              <div>
                {topic.lessons[0]?.image ? (
                  <div className="relative mb-3 aspect-[16/9] overflow-hidden rounded-xl border border-white/10 bg-[#0a1224]">
                    <Image
                      src={topic.lessons[0].image}
                      alt={topic.lessons[0].imageAlt ?? topic.title}
                      fill
                      className="object-cover transition duration-300 group-hover:scale-[1.03]"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                ) : null}
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-gold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <TopicStamp slug={topic.slug} />
                </div>
                <h3 className="mt-1.5 text-base font-semibold text-white group-hover:text-electric">
                  {topic.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate">
                  {topic.blurb}
                </p>
              </div>
              <p className="mt-3 font-mono text-[0.7rem] text-slate-muted">
                {topic.lessons.length} slides · Tiny woof check →
              </p>
            </Link>
          ))}
        </div>
      </section>

      {later.length > 0 ? (
        <section className="space-y-3">
          <div className="flex items-end justify-between gap-3">
            <h2 className="text-base font-semibold text-slate">Sniff later</h2>
            <p className="text-xs text-slate-muted">Future paths</p>
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {later.map((topic) => (
              <div
                key={topic.slug}
                className="rounded-2xl border border-white/8 bg-white/[0.02] p-3.5 opacity-75"
              >
                <h3 className="text-sm font-medium text-slate">{topic.title}</h3>
                <p className="mt-1 text-xs text-slate-muted">{topic.blurb}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}