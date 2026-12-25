"use client";

import { usePathname } from "next/navigation";
import { InnerCosmosBg } from "@/components/InnerCosmosBg";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

/**
 * Site chrome wrapper. The home page (/) is a full-viewport solar system with
 * no header, footer, or decorative background; every other route keeps them.
 */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  if (isHome) {
    return (
      <main className="relative z-10 h-dvh w-full overflow-hidden">
        {children}
      </main>
    );
  }

  return (
    <>
      <InnerCosmosBg />
      <div className="relative z-10 flex min-h-full flex-1 flex-col">
        <Header />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-4 pt-1 sm:px-6">
          {children}
        </main>
        <Footer />
      </div>
    </>
  );
}
