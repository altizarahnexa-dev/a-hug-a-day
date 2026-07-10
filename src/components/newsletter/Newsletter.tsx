import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) return;
    setStatus("sent");
    setEmail("");
  };

  return (
    <section id="newsletter" className="relative py-32 md:py-40 border-t border-bone/10 bg-ember/40 grain">
      <Container className="max-w-3xl text-center">
        <SectionLabel className="justify-center [&>span:first-child]:hidden">
          Correspondence
        </SectionLabel>
        <h2 className="mt-6 font-display text-4xl md:text-6xl leading-tight text-balance">
          A letter, once a month.
          <br />
          <em className="text-brass font-light">Never more.</em>
        </h2>
        <p className="mt-6 text-bone/60 max-w-md mx-auto">
          New pours, studio notes, and the occasional field recording. No promotions.
        </p>

        <form
          onSubmit={submit}
          className="mt-12 flex flex-col sm:flex-row gap-0 max-w-md mx-auto border-b border-bone/20 focus-within:border-brass transition-colors"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@somewhere.com"
            className="flex-1 bg-transparent py-4 px-1 text-bone placeholder:text-bone/30 focus:outline-none"
          />
          <button
            type="submit"
            className="text-[11px] uppercase tracking-widest text-brass hover:text-bone transition-colors py-4 px-2"
          >
            Subscribe →
          </button>
        </form>

        <AnimatePresence>
          {status === "sent" && (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-6 text-sm text-brass font-mono"
            >
              — Received. First letter arrives soon.
            </motion.p>
          )}
        </AnimatePresence>
      </Container>
    </section>
  );
}
