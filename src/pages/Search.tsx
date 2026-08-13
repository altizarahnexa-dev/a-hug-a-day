import { useMemo, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Search as SearchIcon, X, Clock, Flame } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import candleHero from "@/assets/hero-match.jpg";
import candleJournal from "@/assets/journal-candle.jpg";
import candleTestimonial from "@/assets/testimonial-candle.jpg";
import candleSleep from "@/assets/candle-sleep.jpg";
import mosquitoCandle from "@/assets/mosquito-candle.png";
import sleepBlissCandle from "@/assets/sleep-bliss-candle.png";
import lavenderLatteCandle from "@/assets/lavender-latte-candle.png";
import coffeeLatteCandle from "@/assets/coffee-latte-candle.png";
import fishbowlCandle from "@/assets/fishbowl-candle.png";
import roseRoundCandle from "@/assets/rose-round-candle.jpg";
import matchaLatteCandle from "@/assets/matcha-latte-candle.png";
import imperialVelvetCandle from "@/assets/imperial-velvet-candle.png";
import { supabase } from "@/integrations/supabase/client";

const catalog = [
  {
    id: "imperial-velvet-candle",
    name: "Enkindle Imperial Velvet Candle",
    tag: "Velvet Musk · Luxury · 220 ML",
    image: imperialVelvetCandle,
  },
  {
    id: "matcha-latte-candle",
    name: "Enkindle Matcha Latte Candle",
    tag: "Matcha · Steamed Milk · Dessert Candle",
    image: matchaLatteCandle,
  },
  {
    id: "rose-round-candle",
    name: "Enkindle Rose Round Candle",
    tag: "Rose · Artisan · 220 ML",
    image: roseRoundCandle,
  },
  {
    id: "fishbowl-candle",
    name: "Enkindle Fishbowl Candle",
    tag: "Floral · Artisan · 220 ML",
    image: fishbowlCandle,
  },
  {
    id: "coffee-latte-candle",
    name: "Enkindle Coffee Latte",
    tag: "Espresso · Steamed Milk · Dessert Candle",
    image: coffeeLatteCandle,
  },
  {
    id: "lavender-latte-candle",
    name: "Enkindle Lavender Latte",
    tag: "Lavender · Creamy Vanilla · Dessert Candle",
    image: lavenderLatteCandle,
  },
  {
    id: "sleep-bliss-perfume-candle",
    name: "Enkindle Sleep Bliss Perfume Candle",
    tag: "Lavender · Soft Musk · Luxury Candles",
    image: sleepBlissCandle,
  },
  {
    id: "mosquito-repellent-perfume-candle",
    name: "Enkindle Mosquito Repellent Perfume Candle",
    tag: "Citronella · Lemongrass · Luxury Candles",
    image: mosquitoCandle,
  },
  { id: "noir", name: "Noir Cuir", tag: "Leather · Smoke", image: candleHero },
  { id: "oud", name: "Oud Silence", tag: "Oud · Amber", image: candleTestimonial },
  { id: "rose", name: "Rose Noir", tag: "Rose · Vetiver", image: candleJournal },
  { id: "santal", name: "Santal Smoke", tag: "Sandalwood · Cedar", image: candleSleep },
  { id: "lavender", name: "Lavender Fog", tag: "Lavender · Iris", image: candleSleep },
  { id: "citrus", name: "Citrus Dawn", tag: "Bergamot · Fig", image: candleHero },
];

const popular = ["Morning", "Evening", "Reading", "Rain", "Oud", "Bergamot"];

export default function Search() {
  const [q, setQ] = useState("");
  const [dbCatalog, setDbCatalog] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [recent, setRecent] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem("enkindle.recent");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    async function fetchProducts() {
      try {
        const { data, error } = await supabase
          .from("products")
          .select("*, product_images(*)")
          .eq("is_published", true);

        if (error) throw error;

        const mapped = data.map((p) => ({
          id: p.slug,
          name: p.name,
          tag: `${p.fragrance || ""} · ${p.category || ""}`,
          image: p.product_images?.[0]?.image_url || imperialVelvetCandle,
        }));

        setDbCatalog(mapped);
      } catch (err) {
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  const results = useMemo(() => {
    if (!q) return [];
    const s = q.toLowerCase();
    const base = dbCatalog.length > 0 ? dbCatalog : catalog;
    return base.filter((c) => c.name.toLowerCase().includes(s) || c.tag.toLowerCase().includes(s));
  }, [q, dbCatalog]);

  const commit = () => {
    if (!q.trim()) return;
    const next = [q, ...recent.filter((r) => r !== q)].slice(0, 6);
    setRecent(next);
    try {
      window.localStorage.setItem("enkindle.recent", JSON.stringify(next));
    } catch {}
  };

  return (
    <>
      <PageHero
        kicker="Find your feeling"
        title="Search"
        crumbs={[{ label: "Home", to: "/" }, { label: "Search" }]}
      />

      <section className="bg-ink pb-24">
        <Container>
          <div className="mx-auto max-w-3xl">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                commit();
              }}
              className="relative"
            >
              <SearchIcon className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-mist/50" />
              <input
                autoFocus
                aria-label="Search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="A ritual, a memory, a fragrance…"
                className="w-full rounded-full border border-bone/15 bg-cosmos/25 py-5 pl-14 pr-14 font-serif text-lg text-bone placeholder:font-serif placeholder:italic placeholder:text-mist/40 backdrop-blur-md focus:border-ignite focus:outline-none"
              />
              {q && (
                <button
                  type="button"
                  onClick={() => setQ("")}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-mist/60 hover:text-ignite"
                  aria-label="Clear"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
            </form>

            {/* Chips */}
            {!q && (
              <div className="mt-10 space-y-8">
                {recent.length > 0 && (
                  <div>
                    <p className="mb-4 font-sans text-[10px] uppercase tracking-sanctuary text-mist/60">
                      <Clock className="mr-2 inline h-3 w-3" />
                      Recent
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {recent.map((r) => (
                        <button
                          key={r}
                          onClick={() => setQ(r)}
                          className="rounded-full border border-bone/15 px-4 py-2 font-sans text-[11px] uppercase tracking-wider text-mist/70 hover:border-ignite hover:text-ignite"
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                <div>
                  <p className="mb-4 font-sans text-[10px] uppercase tracking-sanctuary text-ignite">
                    <Flame className="mr-2 inline h-3 w-3" />
                    Popular Rituals
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {popular.map((p) => (
                      <button
                        key={p}
                        onClick={() => setQ(p)}
                        className="rounded-full border border-bone/15 bg-cosmos/30 px-4 py-2 font-sans text-[11px] uppercase tracking-wider text-bone hover:border-ignite hover:text-ignite"
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {q && (
              <div className="mt-10">
                <p className="font-sans text-[10px] uppercase tracking-sanctuary text-mist/60">
                  {results.length} result{results.length === 1 ? "" : "s"} for "{q}"
                </p>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                  {results.map((r) => (
                    <li key={r.id}>
                      <Link
                        to={`/product/${r.id}`}
                        onClick={commit}
                        className="group flex items-center gap-4 rounded-2xl border border-bone/10 bg-cosmos/20 p-4 transition-all duration-500 hover:-translate-y-1 hover:border-ignite/40 hover:shadow-[0_20px_60px_-20px_rgba(229,56,52,0.45)]"
                      >
                        <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl">
                          <img src={r.image} alt={r.name} className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-serif text-xl text-bone">{r.name}</h3>
                          <p className="mt-1 font-sans text-[11px] uppercase tracking-wider text-mist/60">{r.tag}</p>
                        </div>
                      </Link>
                    </li>
                  ))}
                  {results.length === 0 && (
                    <li className="col-span-full rounded-2xl border border-bone/10 bg-cosmos/20 p-8 text-center font-serif italic text-mist/70">
                      Nothing yet answers to that name.
                    </li>
                  )}
                </ul>
              </div>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}
