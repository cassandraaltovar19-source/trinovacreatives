import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { WhyTrinova } from "@/components/WhyTrinova";
import { Services } from "@/components/Services";
import { WhoWeHelp } from "@/components/WhoWeHelp";
import { Results } from "@/components/Results";
import { Testimonials } from "@/components/Testimonials";
import { FAQ } from "@/components/FAQ";
import { DiscoveryCTA } from "@/components/DiscoveryCTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <WhyTrinova />
        <Services />
        <WhoWeHelp />
        <Results />
        <Testimonials />
        <FAQ />
        <DiscoveryCTA />
      </main>
      <Footer />
    </>
  );
}
