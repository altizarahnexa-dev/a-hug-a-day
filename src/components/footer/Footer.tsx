import { Link } from "react-router-dom";
import { Container } from "@/components/ui/Container";
import logoUrl from "@/assets/enkindle-logo.png";

const columns: { heading: string; links: { label: string; to: string }[] }[] = [
  {
    heading: "House",
    links: [
      { label: "About", to: "/about" },
      { label: "Journal", to: "/journal" },
      { label: "Contact", to: "/contact" },
      { label: "FAQ", to: "/faq" },
    ],
  },
  {
    heading: "Shop",
    links: [
      { label: "Collection", to: "/collection" },
      { label: "Sanctuary Bag", to: "/bag" },
      { label: "Saved Rituals", to: "/account/saved" },
      { label: "Track Order", to: "/order-tracking" },
    ],
  },
  {
    heading: "Care",
    links: [
      { label: "Shipping", to: "/shipping" },
      { label: "Returns", to: "/returns" },
      { label: "Privacy", to: "/privacy" },
      { label: "Terms", to: "/terms" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative bg-ink border-t border-bone/10">
      <Container className="py-16 md:py-20">
        <div className="grid gap-12 sm:gap-14 md:gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" aria-label="Enkindle — home" className="inline-block">
              <img
                src={logoUrl}
                alt="Enkindle"
                loading="lazy"
                decoding="async"
                width={360}
                height={72}
                className="block h-[52px] md:h-[64px] lg:h-[72px] w-auto object-contain select-none"
                draggable={false}
              />
            </Link>
            <p className="mt-6 max-w-sm font-serif italic text-mist/70 [font-size:clamp(1rem,3.6vw,1.05rem)] leading-relaxed">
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
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="font-serif text-bone/80 hover:text-ignite transition-colors [font-size:clamp(1.05rem,4vw,1.15rem)] md:text-lg"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-16 md:mt-20 pt-8 border-t border-bone/10 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] md:text-[10px] uppercase tracking-widest text-mist/50 md:text-mist/40">
          <div className="flex flex-col gap-2">
            <p>© {new Date().getFullYear()} ENKINDLE · Dhaka, Bangladesh</p>
            <Link to="/admin/login" className="opacity-0 hover:opacity-100 transition-opacity duration-300 w-fit">
              Admin
            </Link>
          </div>
          <p>Hand-poured · Never automated</p>
        </div>
      </Container>
    </footer>
  );
}
