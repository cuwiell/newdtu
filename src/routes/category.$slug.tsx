import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FloatingActions } from "@/components/FloatingActions";
import { supabase } from "@/lib/supabase";
import { ArrowRight, ChevronRight } from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export const Route = createFileRoute("/category/$slug")({
  loader: async ({ params }) => {
    try {
      const { data: category, error: catError } = await supabase
        .from("categories")
        .select("*")
        .eq("slug", params.slug)
        .maybeSingle();

      if (catError || !category) {
        throw notFound();
      }

      const { data: products, error: prodError } = await supabase
        .from("products")
        .select("*")
        .eq("category_id", category.id);

      if (prodError) {
        console.error("Error fetching products:", prodError);
      }

      return { category, products: products || [] };
    } catch (err) {
      if (err instanceof Error && err.name === 'NotFoundError') {
        throw err;
      }
      console.error("Loader error:", err);
      throw err;
    }
  },
  component: CategoryPage,
  notFoundComponent: () => (
    <div className="min-h-screen grid place-items-center text-center">
      <div>
        <h1 className="font-display text-3xl uppercase">Category not found</h1>
        <Link to="/" className="text-primary mt-4 inline-block font-bold hover:underline">Back to Home</Link>
      </div>
    </div>
  ),
  errorComponent: ({ error }) => <div className="p-10 text-red-500 font-bold">Error: {error.message}</div>,
});

function SectionReveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { ref, className: revealClass } = useScrollReveal();
  return (
    <div ref={ref} className={`${revealClass} ${className}`}>
      {children}
    </div>
  );
}

function CategoryPage() {
  const data = Route.useLoaderData();
  
  if (!data || !data.category) {
    return null;
  }

  const { category, products } = data;
  
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <FloatingActions />

      <section className="relative h-[320px] overflow-hidden">
        {category.image_url && (
          <img 
            src={category.image_url} 
            alt={category.name} 
            className="absolute inset-0 w-full h-full object-cover opacity-30" 
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        <div className="container mx-auto px-6 relative h-full flex items-end pb-10">
          <SectionReveal>
            <div className="text-xs text-muted-foreground flex items-center gap-2 mb-3 uppercase tracking-widest font-bold">
              <Link to="/" className="hover:text-primary transition">Home</Link>
              <ChevronRight className="w-3 h-3" />
              <span>Category</span>
              <ChevronRight className="w-3 h-3" />
              <span className="text-primary">{category.name}</span>
            </div>
            <h1 className="font-display text-5xl font-bold uppercase tracking-wide">{category.name}</h1>
            {category.description && (
              <p className="text-muted-foreground mt-2 max-w-2xl leading-relaxed">{category.description}</p>
            )}
          </SectionReveal>
        </div>
      </section>

      <section className="container mx-auto px-6 py-12">
        <SectionReveal>
          {products.length === 0 ? (
            <div className="text-center text-muted-foreground py-12 font-medium">No products available in this category yet.</div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {products.map((p) => (
                <Link
                  key={p.slug}
                  to="/product/$slug"
                  params={{ slug: p.slug }}
                  className="bg-surface border border-border rounded-lg overflow-hidden hover:border-primary transition group"
                >
                  <div className="aspect-square bg-background/40 overflow-hidden">
                    <img 
                      src={p.image_url} 
                      alt={p.name} 
                      loading="lazy" 
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500" 
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-[10px] text-primary font-bold tracking-widest uppercase">{p.brand}</p>
                    <h3 className="text-sm font-semibold mt-1 leading-tight min-h-[2.5rem] uppercase">{p.name}</h3>
                    <span className="mt-3 w-full bg-primary/10 group-hover:bg-primary group-hover:text-primary-foreground text-primary text-xs font-bold py-2 rounded inline-flex items-center justify-center gap-2 transition duration-300">
                      VIEW DETAIL <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </SectionReveal>
      </section>

      <SiteFooter />
    </div>
  );
}
