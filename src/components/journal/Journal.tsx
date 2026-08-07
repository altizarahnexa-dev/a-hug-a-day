import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import journalImg from "@/assets/journal-candle.jpg";
import thumbImg from "@/assets/testimonial-candle.jpg";

const articles = [
  { title: "How to Build a Night Ritual" },
  { title: "The Psychology of Warm Light" },
  { title: "A Letter to Your Quiet Self" },
];

export default function Journal() {
  return (
    <section
      id="journal"
      className="relative bg-cosmos py-10 md:py-12 border-t border-bone/10"
    >
      <Container>
        <div className="grid gap-6 md:grid-cols-[44%_1fr] md:gap-8 items-stretch">
          {/* Left: editorial candle image */}
          <motion.figure
            initial={{ opacity: 0, scale: 1.02 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-sm aspect-[16/9] md:aspect-auto md:h-full"
          >
            <img
              src={journalImg}
              alt="Candle beside book and dried flowers"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-ink/30" />
          </motion.figure>

          {/* Right: heading + row of 3 cards */}
          <div className="flex flex-col justify-between gap-5">
            <div>
              <Eyebrow>From the Journal</Eyebrow>
              <p className="mt-4 font-serif text-xl md:text-2xl text-bone">
                Stories for slower living.
              </p>
              <p className="mt-2 text-sm text-mist/70 max-w-md">
                Thoughts on fragrance, rituals, craftsmanship, and intentional living.
              </p>
              <Link
                to="/journal"
                className="mt-4 inline-flex items-center gap-2 font-sans text-[10px] uppercase tracking-sanctuary text-ignite"
              >
                Read Journal
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>

            <ul className="grid gap-3 grid-cols-3">
              {articles.map((a, i) => (
                <motion.li
                  key={a.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                >
                  <a
                    href="#"
                    className="group relative flex h-full min-h-[110px] overflow-hidden rounded-sm border border-ignite/30 bg-ink/40 hover:border-ignite/60 transition-all duration-500"
                  >
                    <div className="relative z-10 flex flex-1 flex-col justify-between p-3 pr-2">
                      <p className="font-serif text-[13px] md:text-sm leading-snug text-bone">
                        {a.title}
                      </p>
                      <span className="inline-flex items-center gap-1 font-sans text-[9px] uppercase tracking-sanctuary text-ignite mt-2">
                        Read Article
                        <ArrowRight className="h-3 w-3 transition-transform duration-500 group-hover:translate-x-1" />
                      </span>
                    </div>
                    {/* Thumbnail on the right */}
                    <div className="relative h-full w-16 shrink-0 overflow-hidden">
                      <img
                        src={thumbImg}
                        alt=""
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-l from-transparent to-ink/60" />
                    </div>
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
