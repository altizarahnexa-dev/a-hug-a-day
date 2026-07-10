import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import journalImg from "@/assets/journal-candle.jpg";

const articles = [
  { title: "How to Build a Night Ritual" },
  { title: "The Psychology of Warm Light" },
  { title: "A Letter to Your Quiet Self" },
];

export default function Journal() {
  return (
    <section
      id="journal"
      className="relative bg-cosmos py-20 md:py-24 border-t border-bone/10"
    >
      <Container>
        <div className="grid gap-6 md:grid-cols-2">
          <motion.figure
            initial={{ opacity: 0, scale: 1.03 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-sm aspect-[4/5] md:aspect-auto md:min-h-[420px]"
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

          <div className="flex flex-col justify-center p-2 md:p-6">
            <p className="font-serif text-3xl md:text-4xl uppercase tracking-wide text-bone">
              From the Journal
            </p>
            <p className="mt-3 text-mist/70 max-w-md">
              Read stories from our world of rituals, notes, and quiet thoughts.
            </p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-3">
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
                    className="group block h-full p-5 rounded-sm border border-bone/10 bg-ink/40 hover:border-ignite/50 hover:bg-ignite/5 transition-all duration-500"
                  >
                    <p className="font-serif text-lg text-bone leading-snug">
                      {a.title}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 font-sans text-[10px] uppercase tracking-sanctuary text-ignite">
                      Read Article
                      <ArrowRight className="h-3 w-3 transition-transform duration-500 group-hover:translate-x-1" />
                    </span>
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
