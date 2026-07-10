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
      <Container className="py-20">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-4xl text-bone tracking-widest">
              ENKINDLE
              <span className="text-ignite">.</span>
            </p>
            <p className="mt-4 max-w-sm font-serif italic text-mist/60">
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
              <p className="font-sans text-[10px] uppercase tracking-sanctuary text-ignite">
                {col.heading}
              </p>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-serif text-lg text-bone/80 hover:text-ignite transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-20 pt-8 border-t border-bone/10 flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-widest text-mist/40">
          <p>© {new Date().getFullYear()} ENKINDLE · Dhaka, Bangladesh</p>
          <p>Hand-poured · Never automated</p>
        </div>
      </Container>
    </footer>
  );
}
