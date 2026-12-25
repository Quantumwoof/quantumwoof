import { homeMetadata } from "@/lib/page-metadata";
import { SolarSystemHome } from "@/components/home/SolarSystemHome";

export const metadata = homeMetadata;

export default function Home() {
  return <SolarSystemHome />;
}
