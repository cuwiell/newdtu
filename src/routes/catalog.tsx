import { createFileRoute, Link, useSearch } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export const Route = createFileRoute("/catalog")({
  validateSearch: (search: Record<string, unknown>) => ({
    q: search.q as string | undefined,
  }),
  component: CatalogPage,
});

function SectionReveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { ref, className: revealClass } = useScrollReveal();
  return (
    <div ref={ref} className={`${revealClass} ${className}`}>
      {children}
    </div>
  );
}

function CatalogPage() {
  const { q } = useSearch({ from: '/catalog' });
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    fetchProducts();
  }, [q]);

  const fetchProducts = async () => {
    let query = supabase.from("products").select("*");
    if (q) query = query.ilike("name", `%${q}%`);
    const { data } = await query;
    if (data) setProducts(data);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <div className="container mx-auto px-6 pt-32 pb-16">
        <SectionReveal>
          <h1 className="font-display text-4xl mb-8 uppercase tracking-wide">
            {q ? `SEARCH RESULTS FOR "${q}"` : "ALL PRODUCTS"}
          </h1>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {products.map((p) => (
              <div key={p.id} className="bg-surface border border-border rounded-lg overflow-hidden p-4 hover:border-primary transition group">
                <div className="aspect-square bg-background/40 overflow-hidden rounded mb-3">
                  <img src={p.image_url} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                </div>
                <div className="flex flex-col items-center text-center">
                  <h3 className="font-display text-lg mb-3 h-14 line-clamp-2">{p.name}</h3>
                  <Link to="/product/$slug" params={{ slug: p.slug }} className="bg-primary text-primary-foreground text-xs font-bold px-6 py-2.5 rounded hover:brightness-110 transition">VIEW DETAIL</Link>
                </div>
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>
      <SiteFooter />
    </div>
  );
}
