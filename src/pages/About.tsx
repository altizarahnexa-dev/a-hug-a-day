import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Eyebrow } from "@/components/ui/Eyebrow";
import candleHero from "@/assets/hero-match.jpg";
import candleTestimonial from "@/assets/testimonial-candle.jpg";

const pillars = [
  { n: "01", title: "Slow, on purpose.", body: "We refuse the rhythm of endless novelty. Each ritual is aged, tested, and released only when it earns the room." },
  { n: "02", title: "Ingredients that ask for patience.", body: "Oud rested eighteen months. Bergamot pressed in season. Waxes that behave, not perform." },
  { n: "03", title: "A studio, not a factory.", body: "Every candle is poured by hand in Dhaka. If your name is on the bag, our hands were on the wax." },
];

export default function About() {
  return (
    <>
      <PageHero
        kicker="The House"
        title="About ENKINDLE"
        subtitle="A quiet studio for a louder world."
        crumbs={[{ label: "Home", to: "/" }, { label: "About" }]}
      />

      <section className="bg-ink pb-24">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="grid gap-10 overflow-hidden rounded-2xl border border-bone/10 bg-gradient-to-r from-cosmos/40 via-ink to-ink md:grid-cols-2"
          >
            <div className="relative aspect-[4/3] md:aspect-auto">
              <img src={candleHero} alt="The studio" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-ink/60" />
            </div>
            <div className="flex flex-col justify-center gap-5 p-8 md:p-14">
              <Eyebrow>Our belief</Eyebrow>
              <h2 className="font-serif text-4xl text-bone leading-[1.05] md:text-5xl">
                A candle is a small altar to attention.
              </h2>
              <p className="font-serif italic text-mist/75 leading-relaxed">
                We began ENKINDLE to make a single quiet object worth returning to. Nothing decorative. Nothing loud. A room, a match, a breath.
              </p>
            </div>
          </motion.div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {pillars.map((p) => (
              <motion.article
                key={p.n}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl border border-bone/10 bg-cosmos/25 p-8"
              >
                <span className="font-mono text-[11px] tracking-widest text-ignite">{p.n}</span>
                <h3 className="mt-4 font-serif text-3xl text-bone">{p.title}</h3>
                <p className="mt-4 font-serif italic text-mist/70">{p.body}</p>
              </motion.article>
            ))}
          </div>

          <div className="mt-20 grid gap-10 overflow-hidden rounded-2xl border border-bone/10 bg-gradient-to-l from-cosmos/40 via-ink to-ink md:grid-cols-2">
            <div className="flex flex-col justify-center gap-5 p-8 md:order-2 md:p-14">
              <Eyebrow>The founder</Eyebrow>
              <h2 className="font-serif text-4xl text-bone md:text-5xl">A room, a match, a breath.</h2>
              <p className="font-serif italic text-mist/75 leading-relaxed">
                ENKINDLE is the studio of Rania A., a perfumer trained in Grasse, working out of Dhaka since 2019.
              </p>
            </div>
            <div className="relative aspect-[4/3] md:aspect-auto md:order-1">
              <img src={candleTestimonial} alt="Founder" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent to-ink/60" />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
