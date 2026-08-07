import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Container } from "@/components/ui/Container";
import { MagneticButton } from "@/components/ui/MagneticButton";

export default function FinalCTA() {
  return (
    <section className="relative bg-ink py-14 md:py-16 border-t border-bone/10 overflow-hidden">
      <Container className="relative text-center max-w-2xl">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-2xl md:text-3xl leading-snug text-bone"
        >
          The room is ready.
          <br />
          Are you?
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-6 flex justify-center"
        >
          <Link to="/collection">
            <MagneticButton variant="primary">Enter Your Sanctuary</MagneticButton>
          </Link>
        </motion.div>
      </Container>
    </section>
  );
}
