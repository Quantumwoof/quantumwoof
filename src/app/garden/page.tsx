import type { Metadata } from "next";
import { AboutCard } from "@/components/AboutCard";
import { BentoCard } from "@/components/BentoCard";
import { InstallNudge } from "@/components/InstallNudge";
import { SkyFactBanner } from "@/components/SkyFactBanner";
import { SkyTonight } from "@/components/SkyTonight";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata({
  title: "Garden Courtyard · Quantumwoof",
  description:
    "Hosky's astronomy garden courtyard — tonight's sky for your country and sky facts.",
  path: "/garden",
});

export default function GardenPage() {
  return (
    <div className="space-y-4 py-1">
      <div className="pb-1">
        <p className="card-label text-electric">Garden courtyard</p>
        <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          Hosky&apos;s Porch &amp; Observatory
        </h1>
      </div>

      <SkyFactBanner />

      <BentoCard label="About Hosky">
        <AboutCard />
      </BentoCard>

      <BentoCard label="Observatory">
        <SkyTonight />
      </BentoCard>

      <InstallNudge />
    </div>
  );
}
