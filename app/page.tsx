import { AtmosphericDetails } from "@/components/atmospheric-details";
import { Gallery } from "@/components/gallery";
import { Hero } from "@/components/hero";

export default function HomePage() {
  return (
    <main id="main-content" className="relative min-h-screen overflow-x-hidden bg-zinc-950 text-zinc-100">
      <AtmosphericDetails />
      <Hero />
      <Gallery />
    </main>
  );
}
