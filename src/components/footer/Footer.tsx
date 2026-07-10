import { Container } from "@/components/ui/Container";

const columns = [
  {
    heading: "House",
    links: ["About", "Founder", "Journal", "Sustainability"],
  },
  {
    heading: "Shop",
    links: ["The Four", "Sanctuary Sets", "Refills", "Gift Card"],
  },
  {
    heading: "Care",
    links: ["Shipping", "Returns", "Candle Care", "Contact"],
  },
];

export default function Footer() {
  return (
    <footer className="relative bg-ink border-t border-bone/10">
      <Container className="py-16 md:py-20">
        <div className="grid gap-12 sm:gap-14 md:gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-bone tracking-widest [font-size:clamp(2rem,7vw,2.5rem)]">
              ENKINDLE
              <span className="text-ignite">.</span>
            </p>
            <p className="mt-4 max-w-sm font-serif italic text-mist/70 [font-size:clamp(1rem,3.6vw,1.05rem)] leading-relaxed">
              Rituals of presence, hand-poured in small batches. A daily return to
              yourself.
            </p>
          </div>
          {columns.map((col) => (
            <nav
              key={col.heading}
              aria-label={col.heading}
              className="md:col-span-2 last:md:col-span-3"
            >
              <p className="font-sans text-[12px] md:text-[10px] uppercase tracking-sanctuary text-ignite">
                {col.heading}
              </p>
              <ul className="mt-5 space-y-3.5 md:space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-serif text-bone/80 hover:text-ignite transition-colors [font-size:clamp(1.05rem,4vw,1.15rem)] md:text-lg"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-16 md:mt-20 pt-8 border-t border-bone/10 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] md:text-[10px] uppercase tracking-widest text-mist/50 md:text-mist/40">
          <p>© {new Date().getFullYear()} ENKINDLE · Dhaka, Bangladesh</p>
          <p>Hand-poured · Never automated</p>
        </div>
      </Container>
    </footer>
  );
}
