import { Container } from "@/components/ui/Container";

export default function Footer() {
  return (
    <footer className="border-t border-bone/10 py-16">
      <Container className="grid gap-12 md:grid-cols-3 items-end">
        <div>
          <p className="font-display text-3xl italic text-bone">
            Ember<span className="text-brass">.</span>Atelier
          </p>
          <p className="mt-3 text-xs text-bone/40 max-w-xs">
            Portland, Maine · Est. 2022 · Made slowly on purpose.
          </p>
        </div>
        <div className="text-[11px] uppercase tracking-widest text-bone/50 flex flex-wrap gap-x-6 gap-y-2">
          <a href="#" className="hover:text-brass transition-colors">Shipping</a>
          <a href="#" className="hover:text-brass transition-colors">Care</a>
          <a href="#" className="hover:text-brass transition-colors">Contact</a>
          <a href="#" className="hover:text-brass transition-colors">Trade</a>
        </div>
        <p className="text-xs text-bone/40 md:text-right font-mono">
          © {new Date().getFullYear()} Ember Atelier
        </p>
      </Container>
    </footer>
  );
}
