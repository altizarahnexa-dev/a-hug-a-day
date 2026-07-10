import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setStatus("error");
      return;
    }
    setStatus("sent");
    setEmail("");
  };

  return (
    <section
      className="relative bg-cosmos py-32 md:py-44 border-t border-bone/10 overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(ellipse at 50% 20%, rgba(229,56,52,0.14), transparent 60%)",
        }}
      />
      <Container className="relative max-w-3xl text-center">
        <Eyebrow className="justify-center">Correspondence</Eyebrow>
        <h2 className="mt-6 font-serif text-5xl md:text-6xl leading-[1.05] text-balance">
          Receive quiet
          <br />
          <em className="text-mist/70 font-light">once a week.</em>
        </h2>
        <p className="mt-6 max-w-lg mx-auto text-mist/60 leading-relaxed">
          A single letter each Sunday. Notes from the studio, a scent, a small thing to
          notice. Never a promotion.
        </p>

        <form
          onSubmit={submit}
          className="mt-14 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
          aria-label="Subscribe to the ENKINDLE letter"
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status === "error") setStatus("idle");
            }}
            placeholder="you@somewhere.com"
            className="flex-1 rounded-full bg-dark/50 border border-bone/15 px-6 py-4 text-bone placeholder:text-mist/40 focus:outline-none focus:border-ignite transition-colors"
          />
          <button
            type="submit"
            className="rounded-full bg-ignite px-8 py-4 font-sans text-[11px] uppercase tracking-widest text-bone hover:bg-morocco transition-colors duration-500 ignite-glow"
          >
            Send Me Silence
          </button>
        </form>

        <AnimatePresence>
          {status === "sent" && (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-6 font-mono text-xs text-ignite"
            >
              — Received. The first letter arrives Sunday.
            </motion.p>
          )}
          {status === "error" && (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-6 font-mono text-xs text-mist/80"
              role="alert"
            >
              — That email looks incomplete. Try once more.
            </motion.p>
          )}
        </AnimatePresence>
      </Container>
    </section>
  );
}
