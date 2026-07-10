import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";

const links = [
  { label: "Scents", href: "#scents" },
  { label: "Ritual", href: "#ritual" },
  { label: "Journal", href: "#journal" },
  { label: "Quiz", href: "#quiz" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "backdrop-blur-md bg-ink/70 py-4" : "py-8",
      )}
    >
      <Container className="flex items-center justify-between">
        <Link
          to="/"
          className="font-display text-2xl italic tracking-tight text-bone hover:text-brass transition-colors"
        >
          Ember<span className="text-brass">.</span>Atelier
        </Link>
        <nav className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[11px] uppercase tracking-widest text-bone/70 hover:text-brass transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="#newsletter"
          className="text-[11px] uppercase tracking-widest text-brass hover:text-bone transition-colors"
        >
          Enter →
        </a>
      </Container>
    </header>
  );
}
