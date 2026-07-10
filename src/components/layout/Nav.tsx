import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";

const links = [
  { label: "Rituals", href: "/#ritual" },
  { label: "Collection", href: "/collection" },
  { label: "Journal", href: "/#journal" },
  { label: "About", href: "/#founder" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "py-3 glass border-b border-bone/10" : "py-5",
      )}
    >
      <Container className="flex items-center justify-between gap-6">
        <Link
          to="/"
          className="flex flex-col leading-none"
          aria-label="ENKINDLE — home"
        >
          <span className="font-serif text-xl tracking-[0.32em] text-bone">ENKINDLE</span>
          <span className="mt-1 font-sans text-[9px] tracking-[0.24em] text-mist/60 uppercase">
            A daily return to yourself
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-10" aria-label="Primary">
          {links.map((l) => {
            const isRoute = l.href.startsWith("/") && !l.href.includes("#");
            const active = isRoute && pathname === l.href;
            const cls = cn(
              "relative font-sans text-[10px] uppercase tracking-sanctuary transition-colors duration-500 after:absolute after:-bottom-1.5 after:left-0 after:right-0 after:h-px after:bg-ignite after:origin-left after:transition-transform after:duration-500",
              active
                ? "text-bone after:scale-x-100"
                : "text-bone/80 hover:text-bone after:scale-x-0 hover:after:scale-x-100",
            );
            return isRoute ? (
              <Link key={l.href} to={l.href} className={cls}>
                {l.label}
              </Link>
            ) : (
              <a key={l.href} href={l.href} className={cls}>
                {l.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="#quiz"
            className="hidden md:inline-flex items-center gap-2 font-sans text-[10px] uppercase tracking-sanctuary text-bone/80 hover:text-ignite transition-colors"
          >
            Sanctuary Bag <span className="font-mono text-mist/60">(0)</span>
          </a>
          <button
            className="inline-flex h-10 w-10 items-center justify-center text-bone hover:text-ignite transition-colors"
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
            className="glass border-t border-bone/10"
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
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
