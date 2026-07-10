import { Link } from "react-router-dom";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="min-h-[100dvh] flex items-center pt-32 bg-cosmos">
      <Container className="text-center">
        <p className="font-mono text-[10px] uppercase tracking-sanctuary text-ignite">
          Error 404
        </p>
        <h1 className="mt-6 font-serif text-7xl md:text-9xl text-bone">Unlit.</h1>
        <p className="mt-6 font-serif italic text-mist/60 text-xl">
          This page has burned out. The atelier is a step away.
        </p>
        <Link
          to="/"
          className="mt-12 inline-block font-sans text-[11px] uppercase tracking-sanctuary text-ignite hover:text-bone transition-colors"
        >
          ← Return home
        </Link>
      </Container>
    </section>
  );
}
