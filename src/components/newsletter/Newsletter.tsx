import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import candleImg from "@/assets/newsletter-candle.png";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSent(true);
    setEmail("");
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <section aria-label="Newsletter" className="bg-ink px-4 pt-6 pb-24 md:pb-32">
      <Container>
        <div className="relative overflow-hidden rounded-2xl border-t border-bone/15 bg-ink">
          {/* Radial red glow (subtle) */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgba(229,56,52,0.35),transparent_60%)]" />

          {/* Animated red wave lines */}
          <svg
            className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-40 opacity-60"
            viewBox="0 0 1200 160"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="waveGrad" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0%" stopColor="rgba(229,56,52,0)" />
                <stop offset="50%" stopColor="rgba(229,56,52,0.55)" />
                <stop offset="100%" stopColor="rgba(229,56,52,0)" />
              </linearGradient>
            </defs>
            {[0, 1, 2, 3].map((i) => (
              <motion.path
                key={i}
                d={`M0 ${70 + i * 6} Q 300 ${40 + i * 10} 600 ${70 + i * 6} T 1200 ${70 + i * 6}`}
                fill="none"
                stroke="url(#waveGrad)"
                strokeWidth="0.8"
                initial={{ x: -40, opacity: 0.3 }}
                animate={{ x: 40, opacity: [0.3, 0.7, 0.3] }}
                transition={{
                  duration: 6 + i * 1.5,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                }}
              />
            ))}
          </svg>

          {/* Content */}
          <div className="relative z-10 px-6 pt-14 pb-40 md:pt-16 md:pb-48">
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
              className="text-center font-serif text-2xl md:text-3xl uppercase tracking-wide text-bone"
            >
              Receive quiet once a week.
            </motion.h2>
            <p className="mx-auto mt-3 max-w-md text-center text-sm text-mist/70">
              Join our newsletter for rituals, stories, and new collections.
            </p>

            <form
              onSubmit={onSubmit}
              className="mx-auto mt-8 flex w-full max-w-[560px] items-stretch gap-2 rounded-full border border-bone/15 bg-ink/70 p-1.5 backdrop-blur"
            >
              <label htmlFor="email" className="sr-only">
                Email address
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="flex-1 min-w-0 bg-transparent px-5 py-2.5 font-sans text-sm text-bone placeholder:text-mist/50 focus:outline-none"
                style={{ width: 320 }}
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-morocco px-6 py-2.5 font-sans text-[10px] uppercase tracking-sanctuary text-bone hover:bg-ignite transition-colors"
                style={{ minWidth: 180 }}
              >
                {sent ? "Silence sent" : "Sign Me Up"}
              </button>
            </form>
          </div>

          {/* Bottom glow floor */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-[radial-gradient(ellipse_at_50%_100%,rgba(229,56,52,0.55),transparent_70%)]" />

          {/* Floating ember particles */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {Array.from({ length: 14 }).map((_, i) => (
              <motion.span
                key={i}
                className="absolute block h-0.5 w-0.5 rounded-full bg-ignite"
                style={{
                  left: `${20 + Math.random() * 60}%`,
                  bottom: `${Math.random() * 40}%`,
                  boxShadow: "0 0 6px rgba(229,56,52,0.8)",
                }}
                animate={{
                  y: [0, -60 - Math.random() * 40],
                  opacity: [0, 0.9, 0],
                }}
                transition={{
                  duration: 4 + Math.random() * 4,
                  repeat: Infinity,
                  delay: Math.random() * 4,
                  ease: "easeOut",
                }}
              />
            ))}
          </div>

          {/* Candle - extends outside container */}
          <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-0 translate-y-[45%] w-40 md:w-48">
            {/* Soft red bloom behind candle */}
            <div className="absolute inset-0 -top-16 bg-[radial-gradient(ellipse_at_50%_30%,rgba(229,56,52,0.6),transparent_65%)] blur-2xl" />
            <img
              src={candleImg}
              alt=""
              width={768}
              height={768}
              loading="lazy"
              className="relative w-full h-auto drop-shadow-[0_0_30px_rgba(229,56,52,0.5)]"
            />
            {/* Flame bloom */}
            <div className="absolute left-1/2 top-[18%] -translate-x-1/2 h-16 w-16 rounded-full bg-ignite/40 blur-xl animate-flicker" />
          </div>
        </div>
      </Container>
    </section>
  );
}
