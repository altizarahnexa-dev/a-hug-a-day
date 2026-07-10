import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";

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
    <section
      className="relative overflow-hidden bg-ink py-20 md:py-24 border-t border-bone/10"
      aria-label="Newsletter"
    >
      {/* Glow floor */}
      <div className="absolute inset-x-0 bottom-0 h-64 bg-[radial-gradient(ellipse_at_50%_100%,rgba(229,56,52,0.35),transparent_65%)] pointer-events-none" />
      <div className="absolute inset-x-0 bottom-6 flex justify-center pointer-events-none">
        <div className="relative">
          <div className="h-8 w-8 rounded-full bg-ignite blur-md opacity-70 animate-flicker" />
          <div className="absolute inset-0 h-8 w-8 rounded-full bg-ignite/60 animate-flicker" />
        </div>
      </div>

      <Container className="relative">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="text-center font-serif text-3xl md:text-4xl uppercase tracking-wide text-bone"
        >
          Receive Quiet Once a Week.
        </motion.h2>

        <form
          onSubmit={onSubmit}
          className="mx-auto mt-10 flex max-w-xl items-stretch gap-2 rounded-full border border-bone/15 bg-ink/70 p-1.5 backdrop-blur"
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
            className="flex-1 bg-transparent px-5 py-3 font-sans text-sm text-bone placeholder:text-mist/50 focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-full bg-ignite px-6 py-3 font-sans text-[10px] uppercase tracking-sanctuary text-bone hover:bg-morocco transition-colors ignite-glow"
          >
            {sent ? "Silence sent" : "Send Me Silence"}
          </button>
        </form>
      </Container>
    </section>
  );
}
