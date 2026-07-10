import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Container } from "@/components/ui/Container";
import { MagneticButton } from "@/components/ui/MagneticButton";
import Flame from "@/components/hero/Flame";

export default function FinalCTA() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yFlame = useTransform(scrollYProgress, [0, 1], ["30%", "-20%"]);

  return (
    <section
      ref={ref}
      className="relative bg-ink py-40 md:py-56 border-t border-bone/10 overflow-hidden"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 55%, rgba(229,56,52,0.22), transparent 55%), radial-gradient(ellipse at 50% 100%, rgba(163,30,34,0.35), transparent 60%)",
        }}
      />
      <motion.div
        style={{ y: yFlame }}
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center pointer-events-none"
      >
        <Flame size="lg" />
      </motion.div>

      <Container className="relative text-center max-w-3xl">
        <motion.h2
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-6xl md:text-8xl leading-[0.95] text-balance text-bone"
        >
          The room is ready.
          <br />
          <em className="text-ignite font-light">Are you?</em>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 flex justify-center"
        >
          <MagneticButton variant="primary">Enter the Sanctuary</MagneticButton>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-10 font-serif italic text-mist/60"
        >
          Free shipping on rituals of two or more.
        </motion.p>
      </Container>
    </section>
  );
}
