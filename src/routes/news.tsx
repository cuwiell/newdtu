import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export const Route = createFileRoute("/news")({
  component: NewsPage,
});

function SectionReveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { ref, className: revealClass } = useScrollReveal();
  return (
    <div ref={ref} className={`${revealClass} ${className}`}>
      {children}
    </div>
  );
}

function NewsPage() {
  const [news, setNews] = useState<any[]>([]);

  useEffect(() => {
    const fetchNews = async () => {
      const { data } = await supabase.from("news").select("*").order('created_at', { ascending: false });
      if (data) setNews(data);
    };
    fetchNews();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="container mx-auto px-6 pt-32 pb-16">
        <SectionReveal>
          <h1 className="font-display text-4xl mb-8 uppercase tracking-wide">LATEST NEWS</h1>
          <div className="grid md:grid-cols-3 gap-8">
            {news.map((item) => (
              <div key={item.id} className="bg-surface border border-border rounded-lg overflow-hidden p-4 hover:border-primary transition group">
                {item.image_url && (
                  <div className="aspect-video overflow-hidden rounded mb-4 bg-background/40">
                    <img src={item.image_url} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                  </div>
                )}
                <h3 className="font-display text-lg mb-4 h-14 line-clamp-2 uppercase tracking-wide">{item.title}</h3>
                <Link to="/news-detail/$id" params={{ id: item.id }} className="inline-block bg-primary text-primary-foreground text-xs font-bold px-6 py-2.5 rounded hover:brightness-110 transition uppercase">
                  READ MORE
                </Link>
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>
      <SiteFooter />
    </div>
  );
}
