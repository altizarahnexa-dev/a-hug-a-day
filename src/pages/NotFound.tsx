import { Link } from "react-router-dom";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center pt-32">
      <Container className="text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-brass">Error 404</p>
        <h1 className="mt-4 font-display text-6xl md:text-8xl">Unlit.</h1>
        <p className="mt-6 text-bone/60">This page burned out. Head back to the atelier.</p>
        <Link
          to="/"
          className="mt-10 inline-block text-[11px] uppercase tracking-widest text-brass hover:text-bone transition-colors"
        >
          ← Return home
        </Link>
      </Container>
    </section>
  );
}
