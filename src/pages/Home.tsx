import Hero from "@/components/hero/Hero";
import EditorialQuote from "@/components/editorial/EditorialQuote";
import FragranceQuiz from "@/components/quiz/FragranceQuiz";
import WhyEnkindle from "@/components/philosophy/WhyEnkindle";
import OurValues from "@/components/values/OurValues";
import FeaturedCollection from "@/components/featured/FeaturedCollection";
import ScentJourney from "@/components/journey/ScentJourney";
import FounderStory from "@/components/founder/FounderStory";
import RitualGuide from "@/components/ritual/RitualGuide";
import PremiumDetails from "@/components/details/PremiumDetails";
import WhisperedConfessions from "@/components/testimonials/WhisperedConfessions";
import Journal from "@/components/journal/Journal";
import Newsletter from "@/components/newsletter/Newsletter";
import FinalCTA from "@/components/cta/FinalCTA";
import { Container } from "@/components/ui/Container";

export default function Home() {
  return (
    <>
      {/* 01 — Hero */}
      <Hero />
      {/* 02 — Editorial Quote */}
      <EditorialQuote />
      {/* 03 — What does your evening need today? */}
      <FragranceQuiz />
      {/* 04 — Why ENKINDLE exists */}
      <WhyEnkindle />
      {/* 05 — Our Values */}
      <OurValues />
      {/* 06 — Featured Collection */}
      <FeaturedCollection />

      {/* Journey */}
      <section className="relative bg-ink py-6 border-t border-bone/10">
        <Container>
          <div className="rounded-sm border border-bone/10 bg-cosmos/40">
            <ScentJourney />
          </div>
        </Container>
      </section>

      {/* Founder Note - Text Only Full Width */}
      <section className="relative bg-ink py-12 border-t border-bone/10">
        <Container>
          <div className="rounded-sm border border-bone/10 bg-cosmos/40 overflow-hidden">
            <FounderStory />
          </div>
        </Container>
      </section>

      {/* Ritual + Details */}
      <section className="relative bg-ink pt-2 pb-6">
        <Container>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-sm border border-bone/10 bg-cosmos/40">
              <RitualGuide />
            </div>
            <div className="rounded-sm border border-bone/10 bg-cosmos/40">
              <PremiumDetails />
            </div>
          </div>
        </Container>
      </section>

      <WhisperedConfessions />
      {/* 07 — Journal */}
      <Journal />
      {/* 08 — Newsletter */}
      <Newsletter />
      {/* 09 — Final CTA */}
      <FinalCTA />
    </>
  );
}
