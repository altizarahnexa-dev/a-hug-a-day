import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";

const links = [
  { label: "Scent Journey", href: "#journey" },
  { label: "Ritual", href: "#ritual" },
  { label: "Journal", href: "#journal" },
  { label: "Founder", href: "#founder" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-700",
        scrolled ? "py-3 glass border-b border-bone/10" : "py-6",
      )}
    >
      <Container className="flex items-center justify-between">
        <Link
          to="/"
          className="group flex items-center gap-2 font-serif text-xl tracking-widest text-bone hover:text-bone transition-colors"
          aria-label="ENKINDLE — home"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ignite-pulse rounded-full bg-ignite opacity-80" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-ignite" />
          </span>
          <span className="tracking-sanctuary">ENKINDLE</span>
        </Link>

        <nav className="hidden md:flex items-center gap-12" aria-label="Primary">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative font-sans text-[10px] uppercase tracking-sanctuary text-bone/70 hover:text-bone transition-colors duration-500 after:absolute after:-bottom-1.5 after:left-0 after:right-0 after:h-px after:bg-ignite after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-500"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="#quiz"
            className="hidden md:inline-flex items-center gap-2 font-sans text-[10px] uppercase tracking-sanctuary text-bone/80 hover:text-ignite transition-colors"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            Sanctuary Bag
            <span className="font-mono text-mist/60">(0)</span>
          </a>
          <button
            className="md:hidden inline-flex h-10 w-10 items-center justify-center text-bone"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="md:hidden glass border-t border-bone/10"
          >
            <Container className="py-8 flex flex-col gap-6">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="font-serif text-3xl text-bone hover:text-ignite transition-colors"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#quiz"
                onClick={() => setOpen(false)}
                className="mt-4 inline-flex items-center gap-2 font-sans text-[10px] uppercase tracking-sanctuary text-ignite"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                Sanctuary Bag (0)
              </a>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
