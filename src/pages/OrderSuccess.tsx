import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Flame, Package, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";

export default function OrderSuccess() {
  const [params] = useSearchParams();
  const id = params.get("id") ?? "EK-000000";

  return (
    <section className="relative bg-ink pt-32 pb-24 md:pt-40 md:pb-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-[radial-gradient(ellipse_at_50%_0%,rgba(229,56,52,0.24),transparent_70%)]" />
      <Container className="relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full border border-ignite/40 bg-morocco/20 shadow-[0_0_60px_rgba(229,56,52,0.35)]">
            <Flame
              className="h-10 w-10 text-ignite animate-flicker"
              strokeWidth={1.4}
            />
          </div>

          <p className="font-sans text-[11px] uppercase tracking-sanctuary text-ignite">
            Ritual Complete
          </p>
          <h1 className="mt-5 font-serif leading-[1.05] text-bone [font-size:clamp(2.5rem,8vw,4.5rem)]">
            Thank you.
          </h1>
          <p className="mx-auto mt-6 max-w-md font-serif italic text-mist/70 [font-size:clamp(1rem,3.6vw,1.15rem)] leading-relaxed">
            Your candle is being prepared with quiet attention. A confirmation
            has been sent to your inbox.
          </p>

          <div className="mx-auto mt-10 inline-flex flex-col items-center gap-2 rounded-2xl border border-bone/10 bg-cosmos/30 px-8 py-6">
            <span className="font-mono text-[10px] uppercase tracking-widest text-mist/50">
              Order Number
            </span>
            <span className="font-serif text-3xl tracking-widest text-bone">{id}</span>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link
              to={`/order-tracking?id=${id}`}
              className="group inline-flex min-h-[52px] items-center gap-3 rounded-full bg-morocco px-8 font-sans text-[11px] uppercase tracking-wider text-bone transition-all duration-500 hover:bg-ignite hover:shadow-[0_0_32px_rgba(229,56,52,0.55)]"
            >
              <Package className="h-4 w-4" />
              Track Order
              <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
            <Link
              to="/collection"
              className="inline-flex min-h-[52px] items-center gap-3 rounded-full border border-bone/25 px-8 font-sans text-[11px] uppercase tracking-wider text-bone hover:border-ignite hover:text-ignite transition-all duration-500"
            >
              Continue Shopping
            </Link>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
