import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { rituals } from "@/data/rituals";

export default function RitualGuide() {
  return (
    <section id="ritual" className="relative bg-dark py-32 md:py-44 border-t border-bone/10">
      <Container>
        <div className="mb-16 max-w-2xl">
          <Eyebrow>Ritual Guide</Eyebrow>
          <h2 className="mt-6 font-serif text-5xl md:text-6xl leading-[1.05] text-balance">
            Six invitations
            <br />
            <em className="text-mist/70 font-light">to slow the room.</em>
          </h2>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {rituals.map((r, i) => (
            <motion.li
              key={r.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6 }}
              className="group relative aspect-[4/5] border border-bone/10 p-8 flex flex-col justify-between overflow-hidden transition-colors duration-500 hover:border-ignite/60"
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                style={{
                  background:
                    "radial-gradient(circle at 30% 20%, rgba(229,56,52,0.18), transparent 60%)",
                }}
              />
              <div className="relative flex items-start justify-between">
                <span className="font-mono text-[10px] uppercase tracking-widest text-mist/40">
                  0{i + 1}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-mist/40">
                  {r.hour}
                </span>
              </div>
              <div className="relative">
                <h3 className="font-serif text-4xl text-bone group-hover:text-ignite transition-colors duration-500">
                  {r.name}
                </h3>
                <p className="mt-3 font-serif italic text-mist/60 max-w-[220px]">
                  {r.invitation}
                </p>
              </div>
            </motion.li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
