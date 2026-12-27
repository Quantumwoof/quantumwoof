import Image from "next/image";
import { site } from "@/content/site";

export function AboutCard() {
  return (
    <div className="flex h-full flex-row items-start gap-3.5 sm:gap-4">
      <div className="relative shrink-0">
        <div className="absolute inset-0 rounded-full bg-electric/20 blur-xl animate-pulse-glow" />
        <Image
          src="/hosky-mark.png"
          alt="Hosky — half cosmic dog, half wireframe"
          width={128}
          height={191}
          className="relative h-16 w-16 rounded-full object-cover object-top ring-2 ring-white/10 shadow-[0_0_28px_rgba(0,204,255,0.2)] sm:h-20 sm:w-20"
          priority
        />
      </div>
      <div className="min-w-0 flex-1">
        <h1 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
          {site.name}
        </h1>
        <p className="mt-1 text-sm text-electric-dim">{site.tagline}</p>
        <div className="prose-garden mt-2 space-y-2 text-sm leading-relaxed">
          <p>
            Hello. I am Hosky — part backyard philosopher, part careful explainer.
            This garden is where I leave notes on quantum metaphors, night skies,
            and the occasional well-timed joke that does not try too hard.
          </p>
          <p>
            Think of it as a desk with open notebooks, not a lecture hall. Pull up
            a card. Stay as long as the curiosity lasts.
          </p>
        </div>
      </div>
    </div>
  );
}
