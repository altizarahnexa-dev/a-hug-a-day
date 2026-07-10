import { motion } from "framer-motion";
import founderImg from "@/assets/founder.jpg";

export default function FounderStory() {
  return (
    <div id="founder" className="h-full p-8 md:p-10 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8 items-center">
      <div>
        <h3 className="font-serif text-2xl md:text-3xl uppercase tracking-wide text-bone">
          Why Enkindle Exists.
        </h3>
        <p className="mt-5 max-w-md text-mist/70 leading-relaxed text-[15px]">
          In a world that moves too fast, we create space for you to slow down.
          Enkindle is our love letter to quiet evenings, soft rituals, and the
          return to your truest self.
        </p>
        <p className="mt-6 font-serif italic text-ignite/80 text-sm">— Founder's Note</p>
      </div>
      <motion.figure
        initial={{ opacity: 0, scale: 1.04 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-40 md:w-48 aspect-[4/5] overflow-hidden rounded-sm shrink-0"
      >
        <img
          src={founderImg}
          alt="Founder of Enkindle"
          width={1200}
          height={1500}
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
      </motion.figure>
    </div>
  );
}
