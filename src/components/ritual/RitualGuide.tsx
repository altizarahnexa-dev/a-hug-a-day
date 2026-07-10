import { motion } from "framer-motion";
import { Sunrise, Sunset, BookOpen, Bath, CloudRain, User } from "lucide-react";

const rituals = [
  { icon: Sunrise, label: "Morning Ritual" },
  { icon: Sunset, label: "Evening Ritual" },
  { icon: BookOpen, label: "Reading Ritual" },
  { icon: Bath, label: "Bath Ritual" },
  { icon: CloudRain, label: "Rain Ritual" },
  { icon: User, label: "Meditation Ritual" },
];

export default function RitualGuide() {
  return (
    <div id="ritual" className="h-full p-8 md:p-10">
      <p className="font-sans text-[10px] uppercase tracking-sanctuary text-mist/70">
        Ritual Guide
      </p>

      <ul className="mt-8 grid grid-cols-3 sm:grid-cols-6 gap-2">
        {rituals.map((r, i) => {
          const Icon = r.icon;
          return (
            <motion.li
              key={r.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0.05 * i }}
            >
              <button className="group w-full h-full min-h-[92px] flex flex-col items-center justify-center gap-2 p-3 rounded-sm border border-bone/10 bg-ink/40 hover:border-ignite/50 hover:bg-ignite/5 transition-all duration-500">
                <Icon className="h-5 w-5 text-bone/70 group-hover:text-ignite transition-colors" />
                <span className="text-center font-sans text-[9px] uppercase tracking-widest text-bone/70 group-hover:text-ignite transition-colors leading-tight">
                  {r.label}
                </span>
              </button>
            </motion.li>
          );
        })}
      </ul>

      <p className="mt-6 text-[12px] text-mist/50 max-w-md leading-relaxed">
        Choose a ritual to see how Enkindle moves with your moment.
      </p>
    </div>
  );
}
