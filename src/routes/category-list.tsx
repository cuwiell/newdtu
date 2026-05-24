import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FloatingActions } from "@/components/FloatingActions";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/category-list")({
  component: CategoryListPage,
});

function SectionReveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { ref, className: revealClass } = useScrollReveal();
  return (
    <div ref={ref} className={`${revealClass} ${className}`}>
      {children}
    </div>
  );
}

function CategoryListPage() {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    // Fetch categories with joined products
    const { data } = await supabase
      .from("categories")
      .select("*, products(*)");
    if (data) setData(data);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <FloatingActions />

      <div className="container mx-auto px-6 pt-32 pb-16">
        <h1 className="font-display text-4xl mb-12 uppercase tracking-wide">PRODUCT CATALOG</h1>
        
        {data.map((cat) => (
          <SectionReveal key={cat.id} className="mb-20">
            <div className="flex items-end justify-between mb-8 border-b border-border pb-4">
              <h2 className="font-display text-3xl uppercase tracking-wide text-primary">{cat.name}</h2>
              <Link to="/category/$slug" params={{ slug: cat.slug }} className="text-sm font-semibold inline-flex items-center gap-1 hover:text-primary transition">
                VIEW ALL IN {cat.name.toUpperCase()} <ArrowRight className="w-4 h-4"/>
              </Link>
            </div>

            {cat.products.length === 0 ? (
              <p className="text-muted-foreground italic">No products available in this category.</p>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {cat.products.map((p: any) => (
                  <div key={p.id} className="bg-surface border border-border rounded-lg overflow-hidden p-4 hover:border-primary transition group">
                    <div className="aspect-square bg-background/40 overflow-hidden rounded mb-3">
                      <img src={p.image_url} alt={p.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                    </div>
                    <div className="flex flex-col items-center text-center">
                      <h3 className="font-display text-sm mb-3 h-10 line-clamp-2">{p.name}</h3>
                      <Link to="/product/$slug" params={{ slug: p.slug }} className="bg-primary text-primary-foreground text-xs font-bold px-4 py-2 rounded hover:brightness-110 transition uppercase">
                        VIEW DETAIL
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </SectionReveal>
        ))}
      </div>
      <SiteFooter />
    </div>
  );
}
