import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

export default function FounderStory() {
  return (
    <section
      id="founder"
      className="relative bg-cosmos py-32 md:py-44 border-t border-bone/10 overflow-hidden"
    >
      <Container>
        <div className="grid gap-16 lg:grid-cols-12 items-center">
          <motion.figure
            initial={{ opacity: 0, scale: 1.04 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative lg:col-span-5 aspect-[3/4] overflow-hidden"
          >
            {/* Editorial portrait — abstract, palette-locked */}
            <div className="absolute inset-0 bg-dark" />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse at 30% 30%, rgba(229,56,52,0.35), transparent 55%), radial-gradient(ellipse at 70% 80%, rgba(163,30,34,0.4), transparent 60%)",
              }}
            />
            {/* Silhouette */}
            <svg
              viewBox="0 0 300 400"
              className="absolute inset-0 h-full w-full"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden
            >
              <defs>
                <linearGradient id="portrait" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0B1C1C" stopOpacity="0.1" />
                  <stop offset="70%" stopColor="#000000" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="#000000" stopOpacity="0.95" />
                </linearGradient>
              </defs>
              <path
                d="M150 90 Q210 90 210 160 Q210 210 180 230 L220 280 Q260 300 260 360 L260 400 L40 400 L40 360 Q40 300 80 280 L120 230 Q90 210 90 160 Q90 90 150 90 Z"
                fill="url(#portrait)"
              />
            </svg>
            <div className="absolute inset-0 noise" />
            <figcaption className="absolute bottom-6 left-6 font-mono text-[10px] uppercase tracking-widest text-mist/60">
              Nur Ahmed — Founder, Dhaka
            </figcaption>
          </motion.figure>

          <div className="lg:col-span-7 lg:pl-8">
            <Eyebrow>Founder</Eyebrow>
            <blockquote className="mt-8">
              <p className="font-serif text-3xl md:text-5xl leading-tight text-balance text-bone">
                <span className="text-ignite">"</span>
                I did not set out to sell candles. I set out to protect an hour of the day
                that kept disappearing.
                <span className="text-ignite">"</span>
              </p>
              <footer className="mt-10 flex items-center gap-6">
                <span className="h-px w-16 bg-ignite" />
                <div>
                  <p className="font-sans text-[10px] uppercase tracking-sanctuary text-mist/70">
                    Nur Ahmed
                  </p>
                  <p className="mt-1 font-serif italic text-mist/60">
                    Founder · Perfumer · ENKINDLE, est. 2019
                  </p>
                </div>
              </footer>
            </blockquote>

            <div className="mt-12 grid grid-cols-2 gap-8 max-w-md">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-mist/40">
                  Poured in
                </p>
                <p className="mt-1 font-serif text-xl text-bone">Bangladesh</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-mist/40">
                  Batch size
                </p>
                <p className="mt-1 font-serif text-xl text-bone">40 at a time</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
