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

export default function Home() {
  return (
    <>
      <Hero />
      <EmotionalArc />
      <FragranceQuiz />
      <ScentJourney />
      <FounderStory />
      <RitualGuide />
      <PremiumDetails />
      <WhisperedConfessions />
      <Journal />
      <Newsletter />
      <FinalCTA />
    </>
  );
}
