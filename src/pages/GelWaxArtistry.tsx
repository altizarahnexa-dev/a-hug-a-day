import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Coffee, Feather, Sparkles, Flame, Clock, Droplet, Wind, Hand, X } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import logoUrl from "@/assets/enkindle-logo.png";

import lavenderCloseUp from "@/assets/gel-wax/587c71fd.json";
import lavenderTop from "@/assets/gel-wax/5a7871f5.json";
import lavenderSingle from "@/assets/gel-wax/26c071f5.json";
import lavenderLabeled from "@/assets/gel-wax/75f8720b.json";
import coffeeLabelTop from "@/assets/gel-wax/772071fd.json";
import coffeeLabelFront from "@/assets/gel-wax/da3c720b.json";
import lavenderPile from "@/assets/gel-wax/f8c871f8.json";
import coffeeTrio from "@/assets/gel-wax/1d58720b.json";
import coffeeFour from "@/assets/gel-wax/875c71f8.json";
import coffeeMacro from "@/assets/gel-wax/655471fd.json";

const easeLux: [number, number, number, number] = [0.16, 1, 0.3, 1];

const reveal = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 1.1, ease: easeLux },
  }),
};

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono text-[10px] uppercase tracking-[0.32em] text-ignite">
      {children}
    </span>
  );
}

function NoteCard({
  Icon,
  title,
  desc,
  i,
}: {
  Icon: typeof Coffee;
  title: string;
  desc: string;
  i: number;
}) {
  return (
    <motion.div
      variants={reveal}
      custom={i}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className="group relative overflow-hidden rounded-2xl border border-bone/10 bg-gradient-to-b from-cosmos/40 via-ink/50 to-ink/30 p-8 backdrop-blur-xl transition-all duration-700 hover:-translate-y-1 hover:border-morocco/50 hover:shadow-[0_30px_80px_-30px_rgba(163,30,34,0.45)]"
    >
      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(229,56,52,0.18),transparent_70%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-bone/15 bg-ink/60 text-ignite transition-transform duration-700 group-hover:rotate-6">
        <Icon className="h-5 w-5" strokeWidth={1.4} />
      </span>
      <h3 className="mt-6 font-serif text-2xl text-bone">{title}</h3>
      <p className="mt-3 font-sans text-sm leading-relaxed text-mist/70">{desc}</p>
    </motion.div>
  );
}

const WHATSAPP_NUMBER = "8801300444976";
const openWhatsApp = (message: string) => {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
};

type Product = {
  id: "coffee" | "lavender";
  name: string;
  tagline: string;
  image: string;
  description: string;
  craft: string;
  notes: { title: string; desc: string }[];
  reasons: string[];
  whatsappMessage: string;
};

const COFFEE_PRODUCT: Product = {
  id: "coffee",
  name: "Coffee Latte",
  tagline: "The Comfort of a Freshly Brewed Latte, Captured in a Candle.",
  image: "",
  description:
    "A rich blend inspired by the warmth of your favorite coffeehouse. Coffee Latte combines the bold aroma of freshly roasted coffee, the smooth elegance of fine leather, and the indulgent sweetness of dark chocolate. Hand-poured with artistic precision, this luxurious candle transforms every corner into a warm, sophisticated retreat.",
  craft:
    "Crafted with premium Bees Wax and Crystal Gel Wax, it delivers a clean, long-lasting burn while showcasing Enkindle's signature gel wax artistry.",
  notes: [
    { title: "Roasted Coffee", desc: "Bold, freshly brewed coffee with deep roasted warmth." },
    { title: "Leather", desc: "A refined, velvety leather accord that adds richness and elegance." },
    { title: "Dark Chocolate", desc: "Smooth cocoa sweetness that creates a comforting, luxurious finish." },
  ],
  reasons: [
    "Premium Hand-Poured Luxury",
    "Signature Artistic Gel Wax Design",
    "Clean Smoke-Free Burn",
    "Long Lasting Fragrance Performance",
    "Designed to Elevate Every Space",
  ],
  whatsappMessage:
    "Hello Enkindle,\nI'd like to order the Coffee Latte Gel Wax Candle (120 ml).",
};

const LAVENDER_PRODUCT: Product = {
  id: "lavender",
  name: "Lavender Latte",
  tagline: "A Serene Escape, Crafted in Every Glow.",
  image: "",
  description:
    "Inspired by the elegance of blooming lavender fields, Lavender Latte is a luxurious hand-poured candle that brings tranquility and sophistication into your space. Delicate lavender unfolds with calming floral notes, while elegant jasmine adds a soft, graceful finish. Encased in Enkindle's signature artistic gel wax design, every candle is a masterpiece that transforms everyday moments into timeless rituals.",
  craft:
    "Crafted with premium Bees Wax and Crystal Gel Wax, it offers a clean, long-lasting burn while filling your home with a refined floral fragrance.",
  notes: [
    { title: "Lavender", desc: "Soft, aromatic lavender that soothes the senses and creates a peaceful atmosphere." },
    { title: "Jasmine", desc: "A delicate floral bouquet that adds elegance, warmth, and timeless luxury." },
  ],
  reasons: [
    "Premium Hand-Poured Luxury",
    "Signature Artistic Gel Wax Design",
    "Clean Smoke-Free Burn",
    "Long-Lasting Floral Fragrance",
    "Designed to Create a Calm & Elegant Ambience",
  ],
  whatsappMessage:
    "Hello Enkindle,\nI'd like to order the Lavender Latte Gel Wax Candle (120 ml).",
};

const SPECS = [
  { label: "Volume", value: "120 ml" },
  { label: "Wax", value: "Premium Bees Wax & Crystal Gel Wax" },
  { label: "Wick", value: "Natural Cotton Wick" },
  { label: "Smoke", value: "Black Smoke Free" },
  { label: "Burn Time", value: "60+ Hours" },
  { label: "Handcrafted", value: "Individually Hand-Poured" },
];

function ProductModal({
  product,
  image,
  onClose,
}: {
  product: Product;
  image: string;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: easeLux }}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto overscroll-contain bg-black/70 px-3 py-6 backdrop-blur-xl sm:px-6 sm:py-10"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <motion.div
        initial={{ opacity: 0, y: 32, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.98 }}
        transition={{ duration: 0.55, ease: easeLux }}
        onClick={(e) => e.stopPropagation()}
        className="relative my-auto w-full max-w-4xl overflow-hidden rounded-[24px] border border-bone/15 bg-gradient-to-b from-cosmos/70 via-[#1a0708]/80 to-ink/85 shadow-[0_60px_140px_-40px_rgba(0,0,0,0.9)] backdrop-blur-2xl"
      >
        {/* ambient glow */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-10%,rgba(229,56,52,0.22),transparent_60%)]" />
          <div className="absolute inset-0 noise opacity-30" />
        </div>

        {/* close */}
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-bone/15 bg-ink/60 text-bone/80 backdrop-blur transition hover:border-ignite hover:text-ignite sm:right-5 sm:top-5"
        >
          <X className="h-4 w-4" strokeWidth={1.5} />
        </button>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2">
          <div className="relative aspect-[4/5] w-full overflow-hidden md:aspect-auto md:min-h-[520px]">
            <img
              src={image}
              alt={product.name}
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
          </div>

          <div className="max-h-[75vh] overflow-y-auto px-6 py-8 sm:px-9 sm:py-10 md:max-h-[85vh]">
            <SectionEyebrow>Hand-Poured Luxury</SectionEyebrow>
            <h3 className="mt-4 font-serif leading-[1.05] tracking-tight text-bone [font-size:clamp(1.75rem,3.4vw,2.5rem)]">
              {product.name}
            </h3>
            <p className="mt-3 font-serif italic text-mist/80 [font-size:clamp(0.95rem,1.6vw,1.15rem)]">
              {product.tagline}
            </p>

            <p className="mt-6 font-sans text-[14px] leading-[1.8] text-mist/75">
              {product.description}
            </p>
            <p className="mt-4 font-serif italic text-mist/60 text-[14px] leading-relaxed">
              {product.craft}
            </p>

            {/* Fragrance Notes */}
            <div className="mt-8">
              <SectionEyebrow>Fragrance Notes</SectionEyebrow>
              <ul className="mt-4 space-y-4">
                {product.notes.map((n) => (
                  <li key={n.title} className="border-l border-ignite/60 pl-4">
                    <p className="font-serif text-lg text-bone">{n.title}</p>
                    <p className="mt-1 font-sans text-[13px] leading-relaxed text-mist/70">
                      {n.desc}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Specifications */}
            <div className="mt-8">
              <SectionEyebrow>Specifications</SectionEyebrow>
              <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-4">
                {SPECS.map((s) => (
                  <div key={s.label} className="border-l border-bone/10 pl-3">
                    <dt className="font-mono text-[9px] uppercase tracking-[0.28em] text-ignite">
                      {s.label}
                    </dt>
                    <dd className="mt-1 font-serif text-[15px] leading-tight text-bone">
                      {s.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Why You'll Love It */}
            <div className="mt-8">
              <SectionEyebrow>Why You'll Love It</SectionEyebrow>
              <ul className="mt-4 space-y-2.5">
                {product.reasons.map((r) => (
                  <li key={r} className="flex items-start gap-3 font-serif text-[15px] text-bone/90">
                    <span className="mt-2 inline-block h-[5px] w-[5px] flex-shrink-0 rounded-full bg-ignite" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>

            {/* Price + CTA (sticky on mobile) */}
            <div className="sticky bottom-0 -mx-6 mt-10 border-t border-bone/10 bg-gradient-to-t from-ink/95 via-ink/85 to-transparent px-6 pb-2 pt-6 backdrop-blur sm:-mx-9 sm:px-9 md:static md:mx-0 md:border-0 md:bg-transparent md:p-0 md:pt-8 md:backdrop-blur-0">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-ignite">Price</p>
                  <p className="mt-1 font-serif text-2xl text-bone">BDT 1,200</p>
                </div>
                <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-mist/60">
                  120 ml • Hand-Poured • 60+ Hours Burn
                </p>
              </div>
              <div className="mt-5 flex justify-center pb-2">
                <MagneticButton
                  variant="primary"
                  onClick={() => openWhatsApp(product.whatsappMessage)}
                >
                  Experience Luxury Fragrance
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function GelWaxArtistry() {
  const [activeProduct, setActiveProduct] = useState<null | "coffee" | "lavender">(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(heroProgress, [0, 1], ["0%", "22%"]);
  const heroScale = useTransform(heroProgress, [0, 1], [1.05, 1.18]);
  const heroFade = useTransform(heroProgress, [0, 0.9], [1, 0]);

  const editorialRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: edProgress } = useScroll({
    target: editorialRef,
    offset: ["start end", "end start"],
  });
  const edY = useTransform(edProgress, [0, 1], ["-6%", "10%"]);

  const bannerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: banProgress } = useScroll({
    target: bannerRef,
    offset: ["start end", "end start"],
  });
  const banY = useTransform(banProgress, [0, 1], ["-8%", "14%"]);

  const galleryImages = [
    { src: coffeeMacro.url, alt: "Coffee Latte macro", ratio: "aspect-[4/3]" },
    { src: lavenderTop.url, alt: "Lavender Latte trio", ratio: "aspect-[4/5]" },
    { src: coffeeFour.url, alt: "Coffee Latte quartet", ratio: "aspect-square" },
    { src: lavenderPile.url, alt: "Lavender candles on lavender", ratio: "aspect-[3/4]" },
    { src: coffeeTrio.url, alt: "Coffee Latte trio", ratio: "aspect-[4/3]" },
    { src: lavenderCloseUp.url, alt: "Lavender candle close-up", ratio: "aspect-square" },
  ];

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#070707] text-bone">
      <Helmet>
        <title>Hand-Poured Luxury, Crafted to Perfection | ENKINDLE</title>
        <meta
          name="description"
          content="Home to the finest gel wax artistry. Explore ENKINDLE's hand-poured luxury candles — Coffee Latte and Lavender Latte — crafted with premium bees wax and crystal gel wax."
        />
        <link rel="canonical" href="https://myenkindlecandle.com/gel-wax-artistry" />
        <meta property="og:title" content="Hand-Poured Luxury, Crafted to Perfection | ENKINDLE" />
        <meta
          property="og:description"
          content="Where hand-poured perfume becomes timeless luxury. Discover ENKINDLE's signature gel wax artistry."
        />
        <meta property="og:type" content="website" />
      </Helmet>

      {/* Global ambient wash */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-10%,rgba(163,30,34,0.28),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_120%,rgba(73,17,17,0.55),transparent_60%)]" />
        <div className="absolute inset-0 noise opacity-40" />
      </div>

      {/* 1. HERO */}
      <section ref={heroRef} className="relative z-10 h-[100svh] min-h-[640px] w-full overflow-hidden">
        <motion.div
          style={{ y: heroY, scale: heroScale }}
          className="absolute inset-0"
        >
          <img
            src={lavenderCloseUp.url}
            alt="Lavender Latte candles"
            className="h-full w-full object-cover object-center"
            loading="eager"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-[#0b0304]/50 to-[#070707]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_60%,rgba(229,56,52,0.18),transparent_70%)]" />

        <motion.div
          style={{ opacity: heroFade }}
          className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 text-center"
        >
          <motion.img
            src={logoUrl}
            alt="ENKINDLE"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: easeLux }}
            className="h-[42px] sm:h-[52px] w-auto select-none"
            draggable={false}
          />

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15, ease: easeLux }}
            className="mt-8"
          >
            <SectionEyebrow>Hand-Poured Luxury</SectionEyebrow>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.25, ease: easeLux }}
            className="mt-6 max-w-5xl font-serif leading-[1.02] tracking-tight text-bone [font-size:clamp(2.5rem,7vw,5.75rem)]"
          >
            Hand-Poured Luxury,
            <br />
            <span className="italic text-bone/95">Crafted to Perfection.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: easeLux }}
            className="mt-6 font-serif italic text-mist/80 [font-size:clamp(1rem,2.4vw,1.4rem)]"
          >
            Home to the Finest Gel Wax Artistry
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.55, ease: easeLux }}
            className="mt-4 max-w-xl font-sans text-sm leading-relaxed text-mist/60"
          >
            Where hand-poured perfume becomes timeless luxury.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.75, ease: easeLux }}
            className="mt-10"
          >
            <Link to="/collection">
              <MagneticButton variant="primary">Experience Luxury Fragrance</MagneticButton>
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-3">
            <span className="font-mono text-[9px] uppercase tracking-[0.4em] text-mist/50">
              Scroll
            </span>
            <span className="relative flex h-10 w-[1px] overflow-hidden bg-bone/15">
              <motion.span
                animate={{ y: ["-100%", "100%"] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-x-0 top-0 h-1/2 bg-ignite"
              />
            </span>
          </div>
        </motion.div>
      </section>

      {/* 2. EDITORIAL — COFFEE LATTE */}
      <section ref={editorialRef} className="relative z-10 px-6 py-28 sm:py-40">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-20">
          <motion.div
            style={{ y: edY }}
            className="relative lg:col-span-7"
          >
            <motion.button
              type="button"
              onClick={() => setActiveProduct("coffee")}
              aria-label="View Coffee Latte details"
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="group relative block w-full overflow-hidden rounded-[28px] border border-bone/10 text-left shadow-[0_60px_120px_-40px_rgba(0,0,0,0.9)] transition-all duration-700 hover:border-morocco/50 hover:shadow-[0_60px_140px_-30px_rgba(163,30,34,0.45)] focus:outline-none focus-visible:border-ignite"
            >
              <img
                src={coffeeLabelFront.url}
                alt="Coffee Latte candle"
                className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              <span className="pointer-events-none absolute bottom-5 left-5 rounded-full border border-bone/25 bg-ink/50 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.32em] text-bone/85 backdrop-blur transition-opacity duration-500 group-hover:border-ignite/70 group-hover:text-ignite">
                View Details
              </span>
            </motion.button>
          </motion.div>

          <div className="flex flex-col justify-center lg:col-span-5">
            <motion.div
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <SectionEyebrow>Coffee Latte</SectionEyebrow>
            </motion.div>
            <motion.h2
              variants={reveal}
              custom={1}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              onClick={() => setActiveProduct("coffee")}
              className="mt-5 cursor-pointer font-serif leading-[1.05] tracking-tight text-bone transition-colors duration-500 hover:text-bone/80 [font-size:clamp(2rem,4.5vw,3.5rem)]"
            >
              The Comfort of a Freshly Brewed Latte,{" "}
              <span className="italic text-bone/90">Captured in a Candle.</span>
            </motion.h2>
            <motion.p
              variants={reveal}
              custom={2}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-8 font-sans text-[15px] leading-[1.85] text-mist/75"
            >
              A rich blend inspired by the warmth of your favorite coffeehouse. Coffee Latte
              combines the bold aroma of freshly roasted coffee, the smooth elegance of fine
              leather, and the indulgent sweetness of dark chocolate. Hand-poured with artistic
              precision, this luxurious candle transforms every corner into a warm, sophisticated
              retreat.
            </motion.p>
            <motion.p
              variants={reveal}
              custom={3}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-5 font-serif italic text-mist/60"
            >
              Crafted with premium Bees Wax and Crystal Gel Wax, it delivers a clean,
              long-lasting burn while showcasing Enkindle's signature gel wax artistry.
            </motion.p>

            <motion.div
              variants={reveal}
              custom={4}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-8 flex items-baseline gap-5"
            >
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-ignite">Price</p>
                <p className="mt-1 font-serif text-3xl text-bone">BDT 1,200</p>
              </div>
              <span className="h-8 w-px bg-bone/15" />
              <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-mist/65">
                120 ml • Hand-Poured
                <br />
                60+ Hours Burn
              </p>
            </motion.div>

            <motion.div
              variants={reveal}
              custom={5}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-8"
            >
              <MagneticButton
                variant="primary"
                onClick={() => openWhatsApp(COFFEE_PRODUCT.whatsappMessage)}
              >
                Experience Luxury Fragrance
              </MagneticButton>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. FRAGRANCE NOTES — COFFEE */}
      <section className="relative z-10 px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-14 text-center"
          >
            <SectionEyebrow>Fragrance Notes</SectionEyebrow>
            <h2 className="mt-4 font-serif text-bone [font-size:clamp(1.75rem,3.5vw,2.75rem)]">
              A composition of warmth
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <NoteCard
              Icon={Coffee}
              title="Roasted Coffee"
              desc="Bold, freshly brewed coffee with deep roasted warmth."
              i={0}
            />
            <NoteCard
              Icon={Feather}
              title="Leather"
              desc="A refined, velvety leather accord that adds richness and elegance."
              i={1}
            />
            <NoteCard
              Icon={Sparkles}
              title="Dark Chocolate"
              desc="Smooth cocoa sweetness that creates a comforting, luxurious finish."
              i={2}
            />
          </div>
        </div>
      </section>

      {/* 4. SPECIFICATIONS */}
      <section className="relative z-10 px-6 py-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[32px] border border-bone/10 bg-gradient-to-b from-cosmos/30 via-ink/40 to-ink/20 p-10 backdrop-blur-xl sm:p-14">
          <div className="mb-12 flex flex-col items-center text-center">
            <SectionEyebrow>Specifications</SectionEyebrow>
            <h2 className="mt-4 font-serif text-bone [font-size:clamp(1.75rem,3.5vw,2.75rem)]">
              The Anatomy of a Ritual
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-6">
            {[
              { label: "Volume", value: "120 ml" },
              { label: "Wax", value: "Bees & Crystal Gel" },
              { label: "Wick", value: "Natural Cotton" },
              { label: "Smoke", value: "Black Smoke-Free" },
              { label: "Burn", value: "60+ Hours" },
              { label: "Crafted", value: "Hand-Poured" },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                variants={reveal}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-col items-start border-l border-bone/10 pl-5"
              >
                <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-ignite">
                  {s.label}
                </span>
                <span className="mt-3 font-serif text-lg leading-tight text-bone">
                  {s.value}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY YOU'LL LOVE IT */}
      <section className="relative z-10 px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-14 text-center"
          >
            <SectionEyebrow>Why You'll Love It</SectionEyebrow>
            <h2 className="mt-4 font-serif text-bone [font-size:clamp(1.75rem,3.5vw,2.75rem)]">
              A quiet obsession, poured into every glass.
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { Icon: Hand, t: "Premium Hand-Poured Luxury" },
              { Icon: Sparkles, t: "Signature Gel Wax Design" },
              { Icon: Wind, t: "Clean Smoke-Free Burn" },
              { Icon: Clock, t: "Long Lasting Fragrance" },
              { Icon: Flame, t: "Elevates Every Space" },
            ].map(({ Icon, t }, i) => (
              <motion.div
                key={t}
                variants={reveal}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-bone/10 bg-cosmos/25 p-6 backdrop-blur transition-all duration-700 hover:-translate-y-1 hover:border-morocco/50 hover:bg-cosmos/40 hover:shadow-[0_24px_60px_-24px_rgba(163,30,34,0.5)]"
              >
                <Icon className="h-6 w-6 text-ignite transition-transform duration-700 group-hover:scale-110" strokeWidth={1.4} />
                <p className="mt-8 font-serif text-lg leading-tight text-bone">{t}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FULL-WIDTH EDITORIAL BANNER */}
      <section ref={bannerRef} className="relative z-10 my-16 h-[80vh] min-h-[500px] w-full overflow-hidden">
        <motion.div style={{ y: banY, scale: 1.12 }} className="absolute inset-0">
          <img
            src={coffeeLabelTop.url}
            alt="Coffee Latte editorial"
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-[#070707]/85" />
        <div className="relative z-10 flex h-full items-end px-6 pb-16 sm:pb-24">
          <motion.p
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mx-auto max-w-3xl text-center font-serif italic text-mist/85 [font-size:clamp(1.1rem,2.2vw,1.6rem)]"
          >
            Crafted for those who appreciate the luxury of slow moments and the timeless
            comfort of freshly brewed coffee.
          </motion.p>
        </div>
      </section>

      {/* 7. LAVENDER LATTE — reverse */}
      <section className="relative z-10 px-6 py-28 sm:py-40">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="flex flex-col justify-center lg:col-span-5 lg:order-1 order-2">
            <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <SectionEyebrow>Lavender Latte</SectionEyebrow>
            </motion.div>
            <motion.h2
              variants={reveal}
              custom={1}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              onClick={() => setActiveProduct("lavender")}
              className="mt-5 cursor-pointer font-serif leading-[1.05] tracking-tight text-bone transition-colors duration-500 hover:text-bone/80 [font-size:clamp(2rem,4.5vw,3.5rem)]"
            >
              A Serene Escape,{" "}
              <span className="italic text-bone/90">Crafted in Every Glow.</span>
            </motion.h2>
            <motion.p
              variants={reveal}
              custom={2}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-8 font-sans text-[15px] leading-[1.85] text-mist/75"
            >
              Inspired by the elegance of blooming lavender fields, Lavender Latte is a
              luxurious hand-poured candle that brings tranquility and sophistication into your
              space. Delicate lavender unfolds with calming floral notes, while elegant jasmine
              adds a soft, graceful finish.
            </motion.p>
            <motion.p
              variants={reveal}
              custom={3}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-5 font-serif italic text-mist/60"
            >
              Crafted with premium Bees Wax and Crystal Gel Wax, it offers a clean long-lasting
              burn while filling your home with a refined floral fragrance.
            </motion.p>

            <motion.div
              variants={reveal}
              custom={4}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-8 flex items-baseline gap-5"
            >
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-ignite">Price</p>
                <p className="mt-1 font-serif text-3xl text-bone">BDT 1,200</p>
              </div>
              <span className="h-8 w-px bg-bone/15" />
              <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-mist/65">
                120 ml • Hand-Poured
                <br />
                60+ Hours Burn
              </p>
            </motion.div>

            <motion.div
              variants={reveal}
              custom={5}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-8"
            >
              <MagneticButton
                variant="primary"
                onClick={() => openWhatsApp(LAVENDER_PRODUCT.whatsappMessage)}
              >
                Experience Luxury Fragrance
              </MagneticButton>
            </motion.div>
          </div>

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="relative lg:col-span-7 lg:order-2 order-1"
          >
            <button
              type="button"
              onClick={() => setActiveProduct("lavender")}
              aria-label="View Lavender Latte details"
              className="group relative block w-full overflow-hidden rounded-[28px] border border-bone/10 text-left shadow-[0_60px_120px_-40px_rgba(0,0,0,0.9)] transition-all duration-700 hover:border-morocco/50 hover:shadow-[0_60px_140px_-30px_rgba(163,30,34,0.45)] focus:outline-none focus-visible:border-ignite"
            >
              <img
                src={lavenderLabeled.url}
                alt="Lavender Latte candle"
                className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              <span className="pointer-events-none absolute bottom-5 left-5 rounded-full border border-bone/25 bg-ink/50 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.32em] text-bone/85 backdrop-blur transition-opacity duration-500 group-hover:border-ignite/70 group-hover:text-ignite">
                View Details
              </span>
            </button>
            {/* floating accent */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: easeLux, delay: 0.3 }}
              className="pointer-events-none absolute -bottom-10 -left-6 hidden w-40 overflow-hidden rounded-2xl border border-bone/10 shadow-2xl md:block"
            >
              <img src={lavenderSingle.url} alt="Lavender candle detail" className="h-full w-full object-cover" loading="lazy" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 8. LAVENDER NOTES */}
      <section className="relative z-10 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-14 text-center"
          >
            <SectionEyebrow>Lavender Notes</SectionEyebrow>
            <h2 className="mt-4 font-serif text-bone [font-size:clamp(1.75rem,3.5vw,2.75rem)]">
              Softly floral, quietly infinite.
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <NoteCard
              Icon={Droplet}
              title="Lavender"
              desc="Soft aromatic lavender that soothes the senses."
              i={0}
            />
            <NoteCard
              Icon={Feather}
              title="Jasmine"
              desc="Elegant floral bouquet with timeless luxury."
              i={1}
            />
          </div>
        </div>
      </section>

      {/* 9. GALLERY — masonry */}
      <section className="relative z-10 px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-14 text-center"
          >
            <SectionEyebrow>The Atelier</SectionEyebrow>
            <h2 className="mt-4 font-serif text-bone [font-size:clamp(1.75rem,3.5vw,2.75rem)]">
              A gallery of hand-poured moments.
            </h2>
          </motion.div>
          <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
            {galleryImages.map((img, i) => (
              <motion.figure
                key={img.src}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 1.1, ease: easeLux, delay: (i % 3) * 0.08 }}
                className={`group relative mb-5 break-inside-avoid overflow-hidden rounded-2xl border border-bone/10 ${img.ratio}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* 10. LUXURY CTA */}
      <section className="relative z-10 overflow-hidden px-6 py-32">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cosmos/30 to-[#070707]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(229,56,52,0.16),transparent_65%)]" />
        </div>
        <div className="relative mx-auto max-w-4xl text-center">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <SectionEyebrow>Bring Luxury Home</SectionEyebrow>
          </motion.div>
          <motion.h2
            variants={reveal}
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-6 font-serif leading-[1.02] tracking-tight text-bone [font-size:clamp(2.25rem,6vw,4.5rem)]"
          >
            Bring Luxury <span className="italic">Home.</span>
          </motion.h2>
          <motion.p
            variants={reveal}
            custom={2}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mx-auto mt-6 max-w-xl font-serif italic text-mist/70 [font-size:clamp(1rem,2vw,1.2rem)]"
          >
            Every ENKINDLE candle is individually hand-poured to transform everyday spaces
            into unforgettable rituals.
          </motion.p>
          <motion.div
            variants={reveal}
            custom={3}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6"
          >
            <Link to="/collection">
              <MagneticButton variant="primary">Shop Collection</MagneticButton>
            </Link>
            <Link to="/know_us">
              <MagneticButton variant="ghost">Know ENKINDLE</MagneticButton>
            </Link>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {activeProduct === "coffee" && (
          <ProductModal
            key="coffee-modal"
            product={COFFEE_PRODUCT}
            image={coffeeLabelFront.url}
            onClose={() => setActiveProduct(null)}
          />
        )}
        {activeProduct === "lavender" && (
          <ProductModal
            key="lavender-modal"
            product={LAVENDER_PRODUCT}
            image={lavenderLabeled.url}
            onClose={() => setActiveProduct(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
