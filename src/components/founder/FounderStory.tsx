import { motion } from "framer-motion";

export default function FounderStory() {
  return (
    <div id="founder" className="h-full p-8 md:p-16 flex flex-col justify-center items-center text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-xl"
      >
        <h3 className="font-serif text-3xl md:text-5xl uppercase tracking-widest text-bone mb-8">
          Why Enkindle Exists.
        </h3>
        <p className="text-mist/80 leading-relaxed text-lg md:text-xl font-light">
          In a world that moves too fast, we create space for you to slow down.
          Enkindle is our love letter to quiet evenings, soft rituals, and the
          return to your truest self.
        </p>
        <p className="mt-10 font-serif italic text-ignite/90 text-base">— Founder's Note</p>
      </motion.div>
    </div>
  );
}
