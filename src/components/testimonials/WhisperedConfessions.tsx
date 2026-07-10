import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import candleImg from "@/assets/testimonial-candle.jpg";

const items = [
  { quote: "I light it before difficult conversations." },
  { quote: "My room became a place I wanted to return to." },
  { quote: "It reminds me to breathe." },
];

export default function WhisperedConfessions() {
  return (
    <section className="relative bg-ink py-16 md:py-20 border-t border-bone/10">
      <Container>
        <h2 className="text-center font-sans text-[11px] uppercase tracking-sanctuary text-mist/80">
          Whispered Confessions
        </h2>

        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {items.map((t, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: i * 0.12 }}
              className="group relative overflow-hidden rounded-sm border border-bone/10 bg-ink hover:border-ignite/40 transition-colors duration-500"
            >
              <div className="grid grid-cols-2 items-stretch min-h-[170px] md:min-h-[190px]">
                {/* Quote side */}
                <div className="relative flex flex-col items-center justify-center text-center p-6 md:p-8">
                  <p className="font-serif italic text-bone leading-snug text-lg md:text-xl">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <span className="mt-4 h-px w-10 bg-ignite/70" />
                </div>
                {/* Image side */}
                <div className="relative overflow-hidden">
                  <img
                    src={candleImg}
                    alt=""
                    width={800}
                    height={600}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1800ms] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/30 to-transparent" />
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_65%_55%,rgba(229,56,52,0.28),transparent_65%)]" />
                </div>
              </div>
            </motion.li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
