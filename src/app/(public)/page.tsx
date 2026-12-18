import Hero from "@/components/home/hero/hero";
import Process from "@/components/home/process";
import Services from "@/components/home/services";
import FAQ from "@/components/home/faq";
import Pricing from "@/components/home/pricing";
import Features from "@/components/home/features";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <Process />
      <Services />
      <Pricing />
      <FAQ />
    </>
  );
}
