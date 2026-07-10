import Hero from "@/components/hero/Hero";
import ScentQuiz from "@/components/quiz/ScentQuiz";
import ScentGrid from "@/components/scent/ScentGrid";
import Ritual from "@/components/ritual/Ritual";
import Journal from "@/components/journal/Journal";
import Newsletter from "@/components/newsletter/Newsletter";

export default function Home() {
  return (
    <>
      <Hero />
      <ScentQuiz />
      <ScentGrid />
      <Ritual />
      <Journal />
      <Newsletter />
    </>
  );
}
