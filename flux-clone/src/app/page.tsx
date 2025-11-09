import { DesignCanvas } from "@/components/design-canvas";
import { FeatureGrid } from "@/components/feature-grid";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { Pricing } from "@/components/pricing";
import { Showcase } from "@/components/showcase";

export default function Home() {
  return (
    <main className="relative mx-auto flex min-h-screen w-full max-w-[110rem] flex-col items-center gap-16 px-6 pb-24 pt-8">
      <Navbar />
      <Hero />
      <DesignCanvas />
      <FeatureGrid />
      <Showcase />
      <Pricing />
      <Footer />
    </main>
  );
}
