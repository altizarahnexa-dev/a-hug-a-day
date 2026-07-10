import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { journal } from "@/data/journal";
import candleJournal from "@/assets/journal-candle.jpg";
import candleTestimonial from "@/assets/testimonial-candle.jpg";
import candleSleep from "@/assets/candle-sleep.jpg";

const images = [candleJournal, candleTestimonial, candleSleep];

export default function Journal() {
  return (
    <>
      <PageHero
        kicker="Studio Letters"
        title="The Journal"
        subtitle="Slow essays on presence, materials, and rooms."
        crumbs={[{ label: "Home", to: "/" }, { label: "Journal" }]}
      />
      <section className="bg-ink pb-24">
        <Container>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {journal.map((j, i) => (
              <motion.article
                key={j.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-bone/10 bg-cosmos/20 transition-all duration-500 hover:-translate-y-1 hover:border-ignite/40 hover:shadow-[0_20px_60px_-20px_rgba(229,56,52,0.45)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={images[i % images.length]} alt={j.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-sans text-[10px] uppercase tracking-sanctuary text-ignite">
                    {j.kicker} · {j.date}
                  </p>
                  <h3 className="mt-3 font-serif text-2xl text-bone leading-tight">{j.title}</h3>
                  <p className="mt-3 font-serif italic text-mist/70">{j.excerpt}</p>
                  <div className="mt-6 flex items-center justify-between border-t border-bone/10 pt-4">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-mist/50">{j.read}</span>
                    <Link
                      to={`/journal/${j.id}`}
                      className="inline-flex items-center gap-1.5 font-sans text-[11px] uppercase tracking-wider text-ignite hover:text-bone"
                    >
                      Read <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
