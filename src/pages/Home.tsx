import Hero from "@/components/hero/Hero";
import EmotionalArc from "@/components/arc/EmotionalArc";
import FragranceQuiz from "@/components/quiz/FragranceQuiz";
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
      <Hero />
      <EmotionalArc />
      <FragranceQuiz />

      {/* Journey + Founder */}
      <section className="relative bg-ink py-6 border-t border-bone/10">
        <Container>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-sm border border-bone/10 bg-cosmos/40">
              <ScentJourney />
            </div>
            <div className="rounded-sm border border-bone/10 bg-cosmos/40 overflow-hidden">
              <FounderStory />
            </div>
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
      <Journal />
      <Newsletter />
      <FinalCTA />
    </>
  );
}
