import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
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
      className="relative bg-cosmos py-14 md:py-16 border-t border-bone/10"
    >
      <Container>
        <div className="grid gap-4 md:grid-cols-3 md:min-h-[260px]">
          {/* Left: full-height image */}
          <motion.figure
            initial={{ opacity: 0, scale: 1.03 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-sm aspect-[4/5] md:aspect-auto md:h-full"
          >
            <img
              src={journalImg}
              alt="Candle beside book and dried flowers"
              width={1200}
              height={1408}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
          </motion.figure>

          {/* Right: heading + cards */}
          <div className="md:col-span-2 flex flex-col justify-between gap-5 py-2 md:py-2 md:pl-4">
            <div>
              <p className="font-serif text-2xl md:text-3xl uppercase tracking-wide text-bone">
                From the Journal
              </p>
              <p className="mt-3 text-sm text-mist/70 max-w-md">
                Read stories from our world of rituals, notes, and quiet thoughts.
              </p>
            </div>

            <ul className="grid gap-3 sm:grid-cols-3">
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
                    className="group relative flex flex-col justify-between h-full min-h-[130px] overflow-hidden rounded-sm border border-bone/10 bg-ink/40 hover:border-ignite/50 hover:bg-ignite/5 transition-all duration-500"
                  >
                    <div className="relative z-10 p-4">
                      <p className="font-serif text-[15px] leading-snug text-bone">
                        {a.title}
                      </p>
                    </div>
                    <div className="relative z-10 flex items-end justify-between p-4 pt-6">
                      <span className="inline-flex items-center gap-1 font-sans text-[9px] uppercase tracking-sanctuary text-ignite">
                        Read Article
                        <ArrowRight className="h-3 w-3 transition-transform duration-500 group-hover:translate-x-1" />
                      </span>
                    </div>
                    {/* Thumbnail candle on the right */}
                    <div className="pointer-events-none absolute right-0 bottom-0 h-20 w-20 opacity-90">
                      <img
                        src={thumbImg}
                        alt=""
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-l from-transparent via-ink/40 to-ink" />
                      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_60%,rgba(229,56,52,0.35),transparent_70%)]" />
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
