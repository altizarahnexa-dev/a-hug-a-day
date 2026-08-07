import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { MagneticButton } from "@/components/ui/MagneticButton";
import candleHero from "@/assets/hero-match.jpg";
import candleTestimonial from "@/assets/testimonial-candle.jpg";

const principles = [
  {
    n: "01",
    title: "Slow, On Purpose",
    body: "Every candle is poured, cured, and finished with patience rather than speed.",
  },
  {
    n: "02",
    title: "Ingredients That Matter",
    body: "Premium wax and carefully selected fragrance oils chosen for lasting performance.",
  },
  {
    n: "03",
    title: "A Studio, Not A Factory",
    body: "Every product is created in small batches with careful attention to detail.",
  },
];

export default function About() {
  return (
    <>
      {/* 01 — Hero */}
      <PageHero
        kicker="The House"
        title="About ENKINDLE"
        subtitle="A quiet studio for a louder world."
        crumbs={[{ label: "Home", to: "/" }, { label: "About" }]}
      />

      <section className="bg-ink pb-24">
        <Container>
          {/* 02 — Our Belief */}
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
              <div className="space-y-3 font-serif italic text-mist/75 leading-relaxed">
                <p>ENKINDLE began with a simple idea.</p>
                <p>The objects we choose shape the way we experience our days.</p>
                <p>A candle cannot change the world, but it can change a moment.</p>
                <p>Enough meaningful moments become a meaningful life.</p>
              </div>
            </div>
          </motion.div>

          {/* 03 — Our Principles */}
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {principles.map((p) => (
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

          {/* 04 — Founder Story */}
          <div className="mt-20 grid gap-10 overflow-hidden rounded-2xl border border-bone/10 bg-gradient-to-l from-cosmos/40 via-ink to-ink md:grid-cols-2">
            <div className="flex flex-col justify-center gap-5 p-8 md:order-2 md:p-14">
              <Eyebrow>The founder</Eyebrow>
              <h2 className="font-serif text-4xl text-bone md:text-5xl">A room. A match. A breath.</h2>
              <div className="space-y-3 font-serif italic text-mist/75 leading-relaxed">
                <p>ENKINDLE was created to make everyday life feel a little quieter.</p>
                <p>
                  Every candle is an invitation to pause, breathe, and reconnect with yourself
                  through simple daily rituals.
                </p>
              </div>
            </div>
            <div className="relative aspect-[4/3] md:aspect-auto md:order-1">
              <img src={candleTestimonial} alt="Founder" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent to-ink/60" />
            </div>
          </div>

          {/* 05 — Brand Promise */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-20 max-w-2xl text-center"
          >
            <h2 className="font-serif text-4xl text-bone md:text-5xl">More than fragrance.</h2>
            <div className="mt-6 space-y-3 font-serif italic text-mist/75 leading-relaxed md:text-lg">
              <p>We don't simply make candles.</p>
              <p>
                We create moments of calm, warmth, and presence that stay with you long after the
                flame is gone.
              </p>
            </div>
          </motion.div>

          {/* 06 — Closing */}
          <div className="mt-16 flex flex-col items-center gap-6 border-t border-bone/10 pt-16 text-center">
            <h2 className="font-serif text-3xl text-bone md:text-4xl">
              The ritual begins with one light.
            </h2>
            <Link to="/collection">
              <MagneticButton variant="primary">Explore Collection</MagneticButton>
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
