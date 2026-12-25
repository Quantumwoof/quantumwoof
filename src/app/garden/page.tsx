import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";
import { AboutCard } from "@/components/AboutCard";
import { BentoCard } from "@/components/BentoCard";
import { HomeCampusTeaser } from "@/components/HomeCampusTeaser";
import { InstallNudge } from "@/components/InstallNudge";
import { SkyFactBanner } from "@/components/SkyFactBanner";
import { SkyTonight } from "@/components/SkyTonight";
import { pageMetadata } from "@/lib/page-metadata";

const Socials = dynamic(
  () => import("@/components/Socials").then((m) => m.Socials),
  { ssr: true },
);

export const metadata: Metadata = pageMetadata({
  title: "Garden Courtyard · Quantumwoof",
  description:
    "Hosky's astronomy garden courtyard — tonight's sky for your country, sky facts, campus teaser, and porch notes.",
  path: "/garden",
});

export default function GardenPage() {
  return (
    <div className="space-y-4 py-1">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
        <div>
          <p className="card-label text-electric">Garden courtyard</p>
          <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Hosky&apos;s Porch &amp; Observatory
          </h1>
        </div>
        <Link
          href="/"
          className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-slate transition hover:border-electric/40 hover:text-white"
        >
          ← Back to Solar System
        </Link>
      </div>

      <SkyFactBanner />

      <BentoCard label="About Hosky">
        <AboutCard />
      </BentoCard>

      <BentoCard label="Observatory">
        <SkyTonight />
      </BentoCard>

      <BentoCard label="Campus">
        <HomeCampusTeaser />
      </BentoCard>

      <InstallNudge />

      <BentoCard label="Reach out">
        <Socials />
      </BentoCard>
    </div>
  );
}
