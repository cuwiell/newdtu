import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export const Route = createFileRoute("/service")({
  component: ServicesPage,
});

function SectionReveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { ref, className: revealClass } = useScrollReveal();
  return (
    <div ref={ref} className={`${revealClass} ${className}`}>
      {children}
    </div>
  );
}

function ServicesPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="container mx-auto px-6 pt-32 pb-16">
        <SectionReveal>
          <h1 className="font-display text-4xl mb-8 uppercase tracking-wide">OUR SERVICES</h1>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Consultation", desc: "Expert advice for your heavy equipment needs." },
              { title: "Installation", desc: "Professional installation services." },
              { title: "Maintenance", desc: "Routine maintenance and repairs." },
            ].map((s) => (
              <div key={s.title} className="p-8 bg-surface border border-border rounded-lg hover:border-primary transition duration-300">
                <h3 className="font-display text-2xl mb-4 uppercase text-primary tracking-wider">{s.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>
      <SiteFooter />
    </div>
  );
}
