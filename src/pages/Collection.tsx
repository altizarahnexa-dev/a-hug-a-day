import { useMemo, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Sun,
  Moon,
  BookOpen,
  Bath,
  CloudRain,
  Flower2,
  Clock,
  Leaf,
  Feather,
  Package,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import candleSleep from "@/assets/candle-sleep.jpg";
import candleJournal from "@/assets/journal-candle.jpg";
import candleTestimonial from "@/assets/testimonial-candle.jpg";
import candleHero from "@/assets/hero-match.jpg";
import mosquitoCandle from "@/assets/mosquito-candle.png";
import sleepBlissCandle from "@/assets/sleep-bliss-candle.png";
import lavenderLatteCandle from "@/assets/lavender-latte-candle.png";
import coffeeLatteCandle from "@/assets/coffee-latte-candle.png";
import fishbowlCandle from "@/assets/fishbowl-candle.png";
import roseRoundCandle from "@/assets/rose-round-candle.jpg";
import matchaLatteCandle from "@/assets/matcha-latte-candle.png";
import imperialVelvetCandle from "@/assets/imperial-velvet-candle.png";
import { supabase } from "@/integrations/supabase/client";

const sortTabs = ["Newest", "Most Loved", "Morning", "Evening", "Limited Edition"] as const;

const categories = [
  { label: "Morning", icon: Sun },
  { label: "Evening", icon: Moon },
  { label: "Reading", icon: BookOpen },
  { label: "Bath", icon: Bath },
  { label: "Rain", icon: CloudRain },
  { label: "Meditation", icon: Flower2 },
];

type Ritual = {
  id: string;
  name: string;
  tagline: string;
  image: string;
  calm: number;
  focus: number;
  warmth: number;
};

const rituals: Ritual[] = [
  {
    id: "imperial-velvet-candle",
    name: "Imperial Velvet Candle",
    tagline: "Luxury Perfume Candle",
    image: imperialVelvetCandle,
    calm: 4,
    focus: 4,
    warmth: 5,
  },
  {
    id: "matcha-latte-candle",
    name: "Matcha Latte Candle",
    tagline: "Artisan Dessert Candle",
    image: matchaLatteCandle,
    calm: 5,
    focus: 4,
    warmth: 3,
  },
  {
    id: "rose-round-candle",
    name: "Rose Round Candle",
    tagline: "Luxury Floral Artisan Candle",
    image: roseRoundCandle,
    calm: 5,
    focus: 3,
    warmth: 5,
  },
  {
    id: "fishbowl-candle",
    name: "Fishbowl Candle",
    tagline: "Luxury Floral Artisan Candle",
    image: fishbowlCandle,
    calm: 5,
    focus: 3,
    warmth: 4,
  },
  {
    id: "coffee-latte-candle",
    name: "Coffee Latte",
    tagline: "Handcrafted Coffee-Inspired Candle",
    image: coffeeLatteCandle,
    calm: 4,
    focus: 5,
    warmth: 5,
  },
  {
    id: "lavender-latte-candle",
    name: "Lavender Latte",
    tagline: "Handcrafted Dessert Candle",
    image: lavenderLatteCandle,
    calm: 5,
    focus: 3,
    warmth: 5,
  },
  {
    id: "sleep-bliss-perfume-candle",
    name: "Sleep Bliss Perfume Candle",
    tagline: "For the Quiet Return",
    image: sleepBlissCandle,
    calm: 5,
    focus: 2,
    warmth: 4,
  },
  {
    id: "mosquito-repellent-perfume-candle",
    name: "Mosquito Repellent Perfume Candle",
    tagline: "For the Undisturbed Evening",
    image: mosquitoCandle,
    calm: 5,
    focus: 3,
    warmth: 3,
  },
  { id: "noir", name: "Noir Cuir", tagline: "For the Bold Return", image: candleHero, calm: 2, focus: 4, warmth: 5 },
  { id: "oud", name: "Oud Silence", tagline: "For the Deep Return", image: candleTestimonial, calm: 3, focus: 5, warmth: 4 },
  { id: "rose", name: "Rose Noir", tagline: "For the Romantic Return", image: candleJournal, calm: 3, focus: 3, warmth: 5 },
  { id: "santal", name: "Santal Smoke", tagline: "For the Grounded Return", image: candleSleep, calm: 4, focus: 4, warmth: 4 },
  { id: "lavender", name: "Lavender Fog", tagline: "For the Calm Return", image: candleSleep, calm: 5, focus: 3, warmth: 2 },
  { id: "citrus", name: "Citrus Dawn", tagline: "For the Bright Return", image: candleHero, calm: 3, focus: 5, warmth: 3 },
  { id: "vanilla", name: "Vanilla Ember", tagline: "For the Cozy Return", image: candleJournal, calm: 4, focus: 3, warmth: 5 },
  { id: "moss", name: "Moss & Rain", tagline: "For the Quiet Return", image: candleTestimonial, calm: 5, focus: 4, warmth: 2 },
];

function Dots({ level, color }: { level: number; color: string }) {
  return (
    <div className="mt-1.5 flex items-center justify-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className="h-1.5 w-1.5 rounded-full"
          style={{ backgroundColor: i < level ? color : "rgba(201,211,211,0.18)" }}
        />
      ))}
    </div>
  );
}

function RitualCard({ ritual, index }: { ritual: Ritual; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: (index % 4) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-bone/10 bg-gradient-to-b from-cosmos/30 to-ink/60 transition-all duration-500 hover:-translate-y-1 hover:border-ignite/40 hover:shadow-[0_20px_60px_-20px_rgba(229,56,52,0.45)]"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={ritual.image}
          alt={`${ritual.name} candle`}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
      </div>

      <div className="relative flex flex-1 flex-col p-3.5 sm:p-5 md:p-5">
        {/* Emotional indicators */}
        <div className="grid grid-cols-3 gap-1.5 pb-4 border-b border-bone/10">
          {[
            { label: "Calm", val: ritual.calm, color: "#C9D3D3" },
            { label: "Focus", val: ritual.focus, color: "#A31E22" },
            { label: "Warmth", val: ritual.warmth, color: "#E53834" },
          ].map((m) => (
            <div key={m.label} className="min-w-0 text-center">
              <p className="font-sans text-[9px] sm:text-[10px] md:text-[9px] uppercase tracking-normal sm:tracking-wider md:tracking-sanctuary text-mist/70">
                {m.label}
              </p>
              <Dots level={m.val} color={m.color} />
            </div>
          ))}
        </div>

        <div className="mt-4 sm:mt-5 md:mt-4">
          <h3 className="font-serif leading-tight text-bone [font-size:clamp(1.35rem,5.2vw,1.9rem)] md:text-2xl break-words">
            {ritual.name}
          </h3>
          <p className="mt-2 font-sans text-[12px] sm:text-[13px] md:text-xs text-mist/70 leading-snug">
            {ritual.tagline}
          </p>
          <div className="mt-3 h-px w-10 bg-ignite" />
        </div>

        {/* Premium details */}
        <div className="mt-5 md:mt-5 grid grid-cols-2 gap-x-2 gap-y-3 sm:grid-cols-4 sm:gap-2 text-center">
          {[
            { icon: Clock, label: "50 Hrs" },
            { icon: Leaf, label: "Soy Wax" },
            { icon: Feather, label: "Cotton" },
            { icon: Package, label: "Made BD" },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex min-w-0 flex-col items-center gap-1.5">
              <Icon className="h-4 w-4 shrink-0 text-mist/70" strokeWidth={1.4} />
              <span className="font-sans text-[10px] sm:text-[10px] md:text-[9px] uppercase tracking-wider text-mist/60 leading-tight whitespace-nowrap">
                {label}
              </span>
            </div>
          ))}
        </div>

        <p className="mt-5 md:mt-4 text-center font-sans text-[9px] sm:text-[10px] md:text-[9px] uppercase tracking-wider text-mist/50">
          Small Batch · Hand Poured
        </p>


        <div className="mt-auto pt-5 md:pt-4">
          <div className="-mx-3.5 sm:-mx-5 md:mx-0 border-t border-bone/10 px-2 pt-4 sm:px-3 md:px-0">
            <Link
              to={`/product/${ritual.id}`}
              className="group/btn flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap px-1 font-sans font-semibold uppercase tracking-normal sm:tracking-wide md:font-normal md:tracking-sanctuary text-ignite hover:text-bone transition-colors [font-size:clamp(12px,3.4vw,15px)] md:text-[10px]"
            >
              <span className="whitespace-nowrap">Begin this Ritual</span>
              <ArrowRight className="h-4 w-4 shrink-0 md:h-3 md:w-3 transition-transform duration-500 group-hover/btn:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Collection() {
  const [sort, setSort] = useState<(typeof sortTabs)[number]>("Newest");
  const [category, setCategory] = useState("Morning");
  const [dbRituals, setDbRituals] = useState<Ritual[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const { data, error } = await supabase
          .from("products")
          .select("*, product_images(*)")
          .eq("is_published", true)
          .order("sort_order", { ascending: true });

        if (error) throw error;

        const mapped: Ritual[] = data.map((p) => ({
          id: p.slug,
          name: p.name,
          tagline: p.tagline || "",
          image: p.product_images?.[0]?.image_url || imperialVelvetCandle,
          calm: 5, 
          focus: 4,
          warmth: 4,
        }));

        setDbRituals(mapped);
      } catch (err) {
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  const list = useMemo(() => {
    if (dbRituals.length > 0) return dbRituals;
    return rituals;
  }, [dbRituals]);

  return (
    <>
      {/* Hero */}
      <section className="relative bg-ink pt-32 pb-10 md:pt-40 md:pb-14">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(ellipse_at_50%_0%,rgba(229,56,52,0.18),transparent_70%)]" />
        <Container className="relative">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-2xl text-center"
          >
            <div className="mx-auto mb-4 flex justify-center">
              <span className="relative inline-block h-3 w-3">
                <span className="absolute inset-0 rotate-45 bg-ignite" style={{ clipPath: "polygon(50% 0,60% 40%,100% 50%,60% 60%,50% 100%,40% 60%,0 50%,40% 40%)" }} />
              </span>
            </div>
            <h1 className="font-serif text-bone tracking-tight [font-size:clamp(3rem,8vw,4rem)] md:text-6xl lg:text-7xl leading-[1.05]">
              Find Your Feeling.
            </h1>
            <p className="mt-5 font-sans text-mist/75 leading-relaxed [font-size:clamp(1rem,3.5vw,1.05rem)] md:text-base">
              Every room asks for something different.
              <br />
              Find the atmosphere waiting for yours.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Sort */}
      <section className="bg-ink">
        <Container>
          {/* Mobile: rounded dropdown */}
          <div className="flex justify-center pb-10 md:hidden">
            <div className="relative inline-flex min-h-[52px] w-full max-w-[320px] items-center justify-center gap-3 whitespace-nowrap rounded-full border border-bone/15 bg-ink/50 px-5 py-3 backdrop-blur-md">
              <span className="font-sans text-[15px] uppercase tracking-wider text-mist/70">
                Sort By:
              </span>
              <div className="relative inline-flex items-center">
                <select
                  aria-label="Sort collection"
                  value={sort}
                  onChange={(e) => setSort(e.target.value as (typeof sortTabs)[number])}
                  className="appearance-none bg-transparent pr-7 font-sans text-[16px] uppercase tracking-wider text-bone leading-none focus:outline-none"
                >

                  {sortTabs.map((tab) => (
                    <option key={tab} value={tab} className="bg-ink text-bone">
                      {tab}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-ignite" />
              </div>
              <span className="absolute bottom-2 left-1/2 h-px w-10 -translate-x-1/2 bg-ignite" />
            </div>
          </div>

          {/* Desktop: horizontal tabs */}
          <div className="hidden md:flex flex-wrap items-center justify-end gap-6 md:gap-8 pb-8">
            <span className="font-sans text-[10px] uppercase tracking-sanctuary text-mist/60">
              Sort By:
            </span>
            {sortTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setSort(tab)}
                className={`relative font-sans text-[11px] uppercase tracking-wider transition-colors ${
                  sort === tab ? "text-bone" : "text-mist/60 hover:text-bone"
                }`}
              >
                {tab}
                {sort === tab && (
                  <motion.span
                    layoutId="sort-underline"
                    className="absolute -bottom-1.5 left-0 right-0 h-px bg-ignite"
                  />
                )}
              </button>
            ))}
          </div>
        </Container>
      </section>


      {/* Editor's Ritual */}
      <section className="bg-ink pb-10">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="group relative grid overflow-hidden rounded-2xl border border-bone/10 bg-gradient-to-r from-cosmos/40 via-ink to-ink md:grid-cols-2"
          >
            <div className="relative aspect-[4/3] md:aspect-auto md:h-full overflow-hidden">
              <img
                src={candleSleep}
                alt="Sleep Bliss — Editor's Ritual"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-ink/60" />
            </div>

            <div className="relative flex flex-col justify-center gap-5 p-7 sm:p-9 md:gap-6 md:p-14">
              <span className="font-sans text-[12px] md:text-[10px] uppercase tracking-sanctuary text-ignite">
                Editor's Ritual
              </span>
              <h2 className="font-serif text-bone leading-[1.05] [font-size:clamp(2.5rem,9vw,3.5rem)] md:text-6xl">
                Sleep Bliss
              </h2>
              <p className="max-w-sm font-sans text-mist/75 leading-relaxed [font-size:clamp(1rem,3.8vw,1.05rem)] md:text-sm">
                A soft blend for deep rest and quiet dreams.
              </p>
              <div>
                <button className="group/cta inline-flex min-h-[48px] items-center gap-2 rounded-full bg-morocco px-8 py-3.5 font-sans text-[13px] md:text-[11px] uppercase tracking-wider text-bone hover:bg-ignite transition-all duration-500 hover:shadow-[0_0_30px_rgba(229,56,52,0.55)]">
                  Begin Here
                  <ArrowRight className="h-4 w-4 md:h-3.5 md:w-3.5 transition-transform duration-500 group-hover/cta:translate-x-1" />
                </button>
              </div>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Category filter */}
      <section className="bg-ink py-10">
        <Container>
          {/* Mobile: 2 rows, 3 per row */}
          <div className="md:hidden">
            <div className="grid grid-cols-3 gap-3">
              {categories.map(({ label, icon: Icon }) => {
                const active = category === label;
                return (
                  <button
                    key={label}
                    onClick={() => setCategory(label)}
                    className={`group/pill relative inline-flex min-h-[64px] flex-col items-center justify-center gap-1.5 rounded-2xl border px-2 py-3 font-sans text-[12px] uppercase tracking-wider backdrop-blur-md transition-all duration-500 active:scale-[0.98] ${
                      active
                        ? "border-ignite/50 bg-morocco text-bone shadow-[inset_0_0_20px_rgba(229,56,52,0.35),0_0_22px_rgba(229,56,52,0.4)]"
                        : "border-bone/15 bg-ink/40 text-bone"
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 ${active ? "text-bone" : "text-mist/70"}`}
                      strokeWidth={1.6}
                    />
                    <span className="leading-none">{label}</span>
                  </button>
                );
              })}
            </div>
            <p className="mt-7 text-center font-sans text-[12px] uppercase tracking-sanctuary text-mist/50">
              Scroll to explore rituals
            </p>
            <div className="mt-2 flex justify-center">
              <ChevronDown className="h-5 w-5 text-mist/40" />
            </div>
          </div>

          {/* Desktop: single row with arrows */}
          <div className="hidden md:flex items-center gap-4">
            <button
              aria-label="Scroll categories left"
              className="group/arrow flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-bone/15 bg-ink/40 text-mist/70 backdrop-blur-md transition-all duration-500 hover:border-ignite/60 hover:bg-ignite/10 hover:text-bone hover:shadow-[0_0_24px_rgba(229,56,52,0.4)]"
            >
              <ChevronLeft className="h-5 w-5 transition-transform duration-500 group-hover/arrow:-translate-x-0.5" />
            </button>

            <div className="flex-1 overflow-x-auto scrollbar-none">
              <div className="flex items-center justify-between gap-3 min-w-max">
                {categories.map(({ label, icon: Icon }) => {
                  const active = category === label;
                  return (
                    <button
                      key={label}
                      onClick={() => setCategory(label)}
                      className={`group/pill relative inline-flex h-16 items-center gap-3 rounded-full border px-8 font-sans text-[11px] uppercase tracking-wider backdrop-blur-md transition-all duration-500 hover:-translate-y-0.5 ${
                        active
                          ? "border-ignite/50 bg-morocco text-bone shadow-[inset_0_0_20px_rgba(229,56,52,0.35),0_0_28px_rgba(229,56,52,0.45)]"
                          : "border-bone/15 bg-ink/40 text-bone hover:border-ignite hover:shadow-[0_0_22px_rgba(229,56,52,0.35)]"
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 transition-colors ${
                          active ? "text-bone" : "text-mist/70 group-hover/pill:text-ignite"
                        }`}
                        strokeWidth={1.6}
                      />
                      <span>{label}</span>
                      {active && (
                        <motion.span
                          layoutId="category-underline"
                          className="absolute bottom-3 left-1/2 h-px w-8 -translate-x-1/2 bg-bone"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              aria-label="Scroll categories right"
              className="group/arrow flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-bone/15 bg-ink/40 text-mist/70 backdrop-blur-md transition-all duration-500 hover:border-ignite/60 hover:bg-ignite/10 hover:text-bone hover:shadow-[0_0_24px_rgba(229,56,52,0.4)]"
            >
              <ChevronRight className="h-5 w-5 transition-transform duration-500 group-hover/arrow:translate-x-0.5" />
            </button>
          </div>
        </Container>
      </section>


      {/* Grid */}
      <section className="bg-ink py-10">
        <Container>
          <div className="grid grid-cols-2 gap-5 sm:gap-6 lg:grid-cols-4 lg:gap-6">
            {list.map((r, i) => (
              <RitualCard key={r.id} ritual={r} index={i} />
            ))}
          </div>

          <div className="mt-14 flex justify-center">
            <button className="group/rm inline-flex min-h-[52px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-morocco px-9 py-4 font-sans text-[14px] md:text-[11px] uppercase tracking-wider text-bone hover:bg-ignite transition-all duration-500 hover:shadow-[0_0_30px_rgba(229,56,52,0.55)] md:w-auto md:py-3.5">
              Reveal More
              <ChevronDown className="h-4 w-4 transition-transform duration-500 group-hover/rm:translate-y-0.5" />
            </button>
          </div>

          <p className="mt-8 text-center">
            <Link
              to="/"
              className="font-sans text-[12px] md:text-[10px] uppercase tracking-sanctuary text-mist/50 hover:text-ignite transition-colors"
            >
              ← Return to Sanctuary
            </Link>
          </p>
        </Container>
      </section>
    </>
  );
}
