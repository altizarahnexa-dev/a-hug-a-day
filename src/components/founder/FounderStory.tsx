import { motion } from "framer-motion";

export default function FounderStory() {
  return (
    <div id="founder" className="h-full p-8 md:p-12 flex flex-col justify-center items-center text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-xl"
      >
        <h3 className="font-serif text-2xl md:text-4xl uppercase tracking-[0.2em] text-bone mb-6">
          Why Enkindle Exists.
        </h3>
        <p className="text-mist/70 leading-relaxed text-sm md:text-base font-light px-4">
          In a world that moves too fast, we create space for you to slow down.
          Enkindle is our love letter to quiet evenings, soft rituals, and the
          return to your truest self.
        </p>
        <p className="mt-8 font-serif italic text-ignite/80 text-xs tracking-wider">— Founder's Note</p>
      </motion.div>
    </div>
  );
}
