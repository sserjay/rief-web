import Hero from "@/components/home/hero/hero";
import Process from "@/components/home/process";
import Services from "@/components/home/services";
import FAQ from "@/components/home/faq";
import Comparison from "@/components/home/comparison";
import Pricing from "@/components/home/pricing";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Process />
      <Services />
      <Comparison />
      <Pricing />
      <FAQ />
    </>
  );
}
