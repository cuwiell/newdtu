import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export const Route = createFileRoute("/news-detail/$id")({
  component: NewsDetail,
});

function SectionReveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { ref, className: revealClass } = useScrollReveal();
  return (
    <div ref={ref} className={`${revealClass} ${className}`}>
      {children}
    </div>
  );
}

function NewsDetail() {
  const { id } = Route.useParams();
  const [news, setNews] = useState<any>(null);

  useEffect(() => {
    const fetchNews = async () => {
      const { data } = await supabase.from("news").select("*").eq("id", id).single();
      if (data) setNews(data);
    };
    fetchNews();
  }, [id]);

  if (!news) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <div className="container mx-auto px-6 pt-32 pb-16 max-w-4xl">
        <SectionReveal>
          <img src={news.image_url} alt={news.title} className="w-full h-[480px] object-cover rounded-lg mb-8 border border-border" />
          <h1 className="font-display text-4xl mb-4 uppercase tracking-wide">{news.title}</h1>
          <p className="text-sm text-primary font-bold mb-8 uppercase tracking-widest">Published on: {new Date(news.created_at).toLocaleDateString()}</p>
          <div className="w-12 h-1 bg-primary mb-8" />
          <div className="text-lg text-muted-foreground leading-relaxed prose prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: news.content }} />
        </SectionReveal>
      </div>
      <SiteFooter />
    </div>
  );
}
