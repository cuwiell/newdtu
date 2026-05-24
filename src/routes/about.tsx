import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FloatingActions } from "@/components/FloatingActions";
import { Award, Users, Truck, Target } from "lucide-react";
import hero from "@/assets/heroimg.gif";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { useState, useEffect, useRef } from "react";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/about")({
  component: AboutPage,
});

function CountUp({ end, suffix = "", duration = 2000 }: { end: string | number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  
  const numericEnd = typeof end === 'string' ? parseInt(end.replace(/[^0-9]/g, '')) || 0 : end;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easedProgress * numericEnd));
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [isVisible, numericEnd, duration]);

  return (
    <span ref={ref}>
      {count.toLocaleString('id-ID')}
      {suffix === '%' ? (
        <span className="text-xl font-bold">{suffix}</span>
      ) : (
        suffix
      )}
    </span>
  );
}

function SectionReveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { ref, className: revealClass } = useScrollReveal();
  return <div ref={ref} className={`${revealClass} ${className}`}>{children}</div>;
}

function AboutPage() {
  const [about, setAbout] = useState<any>(null);

  useEffect(() => {
    supabase.from("about_settings").select("*").eq("id", 1).single().then(({ data }) => setAbout(data));
  }, []);

  if (!about) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <FloatingActions />

      <section className="relative h-[360px] overflow-hidden">
        <img src={hero} alt="" className="absolute inset-0 w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        <div className="container mx-auto px-6 relative h-full flex items-end pb-12">
          <SectionReveal>
            <p className="text-primary font-semibold text-sm tracking-[0.2em] mb-3 uppercase">ABOUT US</p>
            <h1 className="font-display text-5xl md:text-6xl font-bold uppercase">{about.hero_title}</h1>
          </SectionReveal>
        </div>
      </section>

      <section className="container mx-auto px-6 py-16 grid lg:grid-cols-2 gap-12 items-center">
        <SectionReveal>
          <img src={hero} alt="Workshop" className="rounded-lg w-full h-[420px] object-cover border border-border" />
        </SectionReveal>
        <SectionReveal>
          <h2 className="font-display text-4xl mb-4 uppercase">{about.who_we_are_title}</h2>
          <div className="w-12 h-1 bg-primary mb-6" />
          <p className="text-muted-foreground leading-relaxed">{about.who_we_are_desc}</p>
        </SectionReveal>
      </section>

      <section className="bg-surface/50 border-y border-border">
        <div className="container mx-auto px-6 py-14 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Users, val: about.clients_value, lbl: about.clients_label },
            { icon: Truck, val: about.experience_value, lbl: about.experience_label },
            { icon: Award, val: about.brands_value, lbl: about.brands_label },
            { icon: Target, val: about.satisfaction_value, lbl: about.satisfaction_label }
          ].map((s) => {
            const numericVal = typeof s.val === 'string' ? parseInt(s.val.replace(/[^0-9]/g, '')) || 0 : s.val;
            const suffix = typeof s.val === 'string' ? s.val.replace(/[0-9.]/g, '') : '';
            return (
              <SectionReveal key={s.lbl} className="text-center p-6">
                <s.icon className="w-10 h-10 text-primary mx-auto mb-3" />
                <div className="font-display text-4xl text-primary">
                  <CountUp end={numericVal} suffix={suffix} />
                </div>
                <div className="text-sm text-muted-foreground mt-1 tracking-wider uppercase">{s.lbl}</div>
              </SectionReveal>
            );
          })}
        </div>
      </section>

      <section className="container mx-auto px-6 py-16 grid md:grid-cols-2 gap-8">
        <SectionReveal className="bg-surface border border-border p-8 rounded-lg">
          <h3 className="font-display text-2xl text-primary mb-3">VISION</h3>
          <div className="w-10 h-1 bg-primary mb-4" />
          <p className="text-muted-foreground leading-relaxed">{about.vision}</p>
        </SectionReveal>
        <SectionReveal className="bg-surface border border-border p-8 rounded-lg">
          <h3 className="font-display text-2xl text-primary mb-3">MISSION</h3>
          <div className="w-10 h-1 bg-primary mb-4" />
          <ul className="text-muted-foreground space-y-2 list-disc pl-5">
            {about.mission?.map((m: string, i: number) => <li key={i}>{m}</li>)}
          </ul>
        </SectionReveal>
      </section>

      <SiteFooter />
    </div>
  );
}
