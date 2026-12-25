import { homeMetadata } from "@/lib/page-metadata";
import { SolarSystemHome } from "@/components/home/SolarSystemHome";
import { InstallNudge } from "@/components/InstallNudge";

export const metadata = homeMetadata;

export default function Home() {
  return (
    <div className="space-y-4">
      <SolarSystemHome />
      <InstallNudge />
    </div>
  );
}