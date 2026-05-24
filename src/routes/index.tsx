import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { Shield, Package, Truck, Headphones, ArrowRight, MessageCircle } from "lucide-react";
import { SiteFooter } from "@/components/SiteFooter";
import { FloatingActions } from "@/components/FloatingActions";
import hero from "@/assets/heroimg2.avif";
import { useEffect, useState, useRef } from "react";
import { supabase } from "@/lib/supabase";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export const Route = createFileRoute("/")({
  component: Home,
});

const features = [
  { icon: Shield, title: "GUARANTEED QUALITY", desc: "High-quality original & aftermarket products" },
  { icon: Package, title: "COMPLETE STOCK", desc: "Wide inventory and ready to ship" },
  { icon: Truck, title: "FAST SHIPPING", desc: "Shipping to all regions in Indonesia" },
  { icon: Headphones, title: "PROFESSIONAL SERVICE", desc: "Experienced team ready to assist you" },
];

const brands = ["KOMATSU", "CAT", "HITACHI", "VOLVO", "KOBELCO", "DOOSAN"];

function SectionReveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { ref, className: revealClass } = useScrollReveal();
  return (
    <div ref={ref} className={`${revealClass} ${className}`}>
      {children}
    </div>
  );
}

function Home() {
  const [categories, setCategories] = useState<any[]>([]);
  const [featured, setFeatured] = useState<any[]>([]);
  const [news, setNews] = useState<any[]>([]);
  const [services, setServices] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const [c, p, n, s] = await Promise.all([
        supabase.from("categories").select("*"),
        supabase.from("products").select("*").order("created_at", { ascending: false }).limit(10),
        supabase.from("news").select("*").order("created_at", { ascending: false }).limit(3),
        supabase.from("services").select("*"),
      ]);
      if (c.data) setCategories(c.data);
      if (p.data) setFeatured(p.data);
      if (n.data) setNews(n.data);
      if (s.data) setServices(s.data);
    };
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <FloatingActions />

      <section className="container mx-auto px-6 pt-24">
        <div className="relative h-[600px] overflow-hidden rounded-lg">
          <img src={hero} alt="Heavy excavator" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/10" />
          <div className="relative h-full flex items-center px-12">
            <SectionReveal className="max-w-xl">
              <p className="text-primary font-semibold text-sm tracking-[0.2em] mb-4">SPARE PARTS SUPPLIER</p>
              <h1 className="font-display text-6xl md:text-7xl font-bold leading-[0.95]">
                HEAVY EQUIPMENT<br />
                <span className="text-primary">SPARE PARTS</span>
              </h1>
              <p className="font-display text-xl mt-4 tracking-wide">BEST QUALITY, MAXIMUM PERFORMANCE</p>
              <p className="text-muted-foreground mt-5 leading-relaxed">
                Providing high-quality spare parts for Excavators, Bulldozers, Wheel Loaders, Dump Trucks, and other heavy machinery.
              </p>
              <div className="flex flex-wrap gap-4 mt-8">
                <Link to="/catalog" className="bg-primary text-primary-foreground font-bold px-7 py-3.5 rounded text-sm tracking-wider inline-flex items-center gap-2 hover:brightness-110 transition">
                  VIEW CATALOG <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/contact" className="border border-border bg-surface/60 text-foreground font-bold px-7 py-3.5 rounded text-sm tracking-wider inline-flex items-center gap-2 hover:border-primary transition">
                  REQUEST QUOTE <MessageCircle className="w-4 h-4" />
                </Link>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      <section className="-mt-12 relative z-10">
        <div className="container mx-auto px-6">
          <SectionReveal className="bg-surface/80 backdrop-blur border border-border rounded-lg grid grid-cols-2 lg:grid-cols-4 divide-x divide-border">
            {features.map((f) => (
              <div key={f.title} className="p-6 flex gap-4 items-start">
                <span className="w-12 h-12 rounded grid place-items-center border border-primary/40 text-primary shrink-0">
                  <f.icon className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="font-display text-base">{f.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </SectionReveal>
        </div>
      </section>

      <div className="container mx-auto px-6 pt-32 pb-16">
        <SectionReveal>
          <div className="flex items-end justify-between mb-2">
            <div>
              <h2 className="font-display text-3xl">PRODUCT CATEGORIES</h2>
              <div className="w-12 h-1 bg-primary mt-2" />
            </div>
            <Link to="/category-list" className="text-primary text-sm font-semibold inline-flex items-center gap-1">VIEW ALL CATEGORIES <ArrowRight className="w-4 h-4"/></Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-8">
            {categories.map((c) => (
              <Link
                key={c.slug}
                to="/category/$slug"
                params={{ slug: c.slug }}
                className="bg-surface border border-border rounded-lg p-4 text-center hover:border-primary transition group"
              >
                <div className="aspect-square overflow-hidden rounded mb-3 bg-background/40">
                  <img src={c.image_url} alt={c.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition" />
                </div>
                <h3 className="font-display text-sm">{c.name}</h3>
              </Link>
            ))}
          </div>
        </SectionReveal>
      </div>

      <section className="container mx-auto px-6 pb-16">
        <SectionReveal>
          <div className="flex items-end justify-between mb-2">
            <div>
              <h2 className="font-display text-3xl">FEATURED PRODUCTS</h2>
              <div className="w-12 h-1 bg-primary mt-2" />
            </div>
            <Link to="/catalog" className="text-primary text-sm font-semibold inline-flex items-center gap-1">VIEW ALL PRODUCTS <ArrowRight className="w-4 h-4"/></Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-8">
            {featured.map((p) => (
              <div
                key={p.slug}
                className="bg-surface border border-border rounded-lg overflow-hidden hover:border-primary transition-all hover:shadow-lg p-4"
              >
                <Link to="/product/$slug" params={{ slug: p.slug }} className="block aspect-square bg-background/40 overflow-hidden rounded mb-3">
                  <img src={p.image_url} alt={p.name} loading="lazy" className="w-full h-full object-contain hover:scale-105 transition-transform duration-300" />
                </Link>
                <div className="flex flex-col items-center text-center">
                  <h3 className="font-display text-lg mb-3">{p.name}</h3>
                  <Link
                    to="/product/$slug"
                    params={{ slug: p.slug }}
                    className="inline-block bg-primary text-primary-foreground text-xs font-bold px-6 py-2.5 rounded hover:brightness-110 transition"
                  >
                    VIEW DETAIL
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </SectionReveal>
      </section>

      <section className="container mx-auto px-6 py-16">
        <SectionReveal>
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="font-display text-3xl uppercase tracking-wide">OUR SERVICES</h2>
              <div className="w-12 h-1 bg-primary mt-2" />
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {categories.length > 0 && services.map((s: any) => (
              <div key={s.id} className="p-8 bg-surface border border-border rounded-lg hover:shadow-2xl hover:border-primary transition-all duration-300 hover:-translate-y-2">
                <h3 className="font-display text-2xl mb-4 uppercase text-primary tracking-wider">{s.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </SectionReveal>
      </section>

      <section className="container mx-auto px-6 pb-16">
        <SectionReveal>
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="font-display text-3xl">LATEST NEWS</h2>
              <div className="w-12 h-1 bg-primary mt-2" />
            </div>
            <Link to="/news" className="text-primary text-sm font-semibold inline-flex items-center gap-1">VIEW ALL NEWS <ArrowRight className="w-4 h-4"/></Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {news.map((n) => (
              <div key={n.id} className="bg-surface border border-border rounded-lg overflow-hidden p-4 hover:shadow-lg transition-all">
                <Link to="/news-detail/$id" params={{ id: n.id }} className="block aspect-video bg-background/40 overflow-hidden rounded mb-4">
                  {n.image_url && <img src={n.image_url} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />}
                </Link>
                <div className="flex flex-col items-center text-center">
                  <h3 className="font-display text-lg mb-3">{n.title}</h3>
                  <Link
                    to="/news-detail/$id"
                    params={{ id: n.id }}
                    className="inline-block bg-primary text-primary-foreground text-xs font-bold px-6 py-2.5 rounded hover:brightness-110 transition"
                  >
                    READ MORE
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </SectionReveal>
      </section>

      <section className="py-12 overflow-hidden bg-transparent">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <h2 className="font-display text-2xl mb-1 uppercase tracking-wider">TRUSTED BRANDS</h2>
            <div className="w-12 h-1 bg-primary mb-12" />
            <div className="flex overflow-hidden">
              <div className="flex gap-16 items-center animate-marquee whitespace-nowrap">
                {[
                  { src: "/assets/logobrands/CAT.png", alt: "CAT" },
                  { src: "/assets/logobrands/doosan.png", alt: "DOOSAN" },
                  { src: "/assets/logobrands/hitachi.png", alt: "HITACHI" },
                  { src: "/assets/logobrands/kobelco.png", alt: "KOBELCO" },
                  { src: "/assets/logobrands/volvo.png", alt: "VOLVO" },
                  // Duplicate for seamless loop
                  { src: "/assets/logobrands/CAT.png", alt: "CAT" },
                  { src: "/assets/logobrands/doosan.png", alt: "DOOSAN" },
                  { src: "/assets/logobrands/hitachi.png", alt: "HITACHI" },
                  { src: "/assets/logobrands/kobelco.png", alt: "KOBELCO" },
                  { src: "/assets/logobrands/volvo.png", alt: "VOLVO" },
                ].map((b, i) => (
                  <img key={i} src={b.src} alt={b.alt} className="h-16 w-auto object-contain opacity-60 hover:opacity-100 transition" />
                ))}
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
