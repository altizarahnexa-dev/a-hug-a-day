import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { MagneticButton } from "@/components/ui/MagneticButton";
import featuredImg from "@/assets/testimonial-candle.jpg";

export default function FeaturedCollection() {
  return (
    <section className="relative bg-ink py-16 md:py-20 border-t border-bone/10" aria-label="Featured collection">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="grid gap-8 overflow-hidden rounded-sm border border-bone/10 bg-cosmos/40 md:grid-cols-2 md:gap-0"
        >
          <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[380px]">
            <img
              src={featuredImg}
              alt="Signature ENKINDLE candle"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-ink/50" />
          </div>
          <div className="flex flex-col justify-center gap-5 p-8 md:p-14">
            <Eyebrow>Featured Collection</Eyebrow>
            <h2 className="font-serif text-3xl md:text-4xl leading-[1.1] text-bone">
              Objects that invite stillness.
            </h2>
            <p className="max-w-md text-mist/70 leading-relaxed">
              Explore our signature candles and home fragrances.
            </p>
            <div>
              <Link to="/collection">
                <MagneticButton variant="primary">View Collection</MagneticButton>
              </Link>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
