import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FloatingActions } from "@/components/FloatingActions";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import hero from "@/assets/heroimg2.avif";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — DARTEK" },
      { name: "description", content: "Contact the DARTEK team for heavy equipment spare parts quotes." },
      { property: "og:title", content: "Contact Us — DARTEK" },
      { property: "og:description", content: "Our team is ready to assist with your spare parts needs." },
    ],
  }),
  component: ContactPage,
});

function SectionReveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { ref, className: revealClass } = useScrollReveal();
  return (
    <div ref={ref} className={`${revealClass} ${className}`}>
      {children}
    </div>
  );
}

function ContactPage() {
  const [sent, setSent] = useState(false);
  const [contact, setContact] = useState<any>({});

  useEffect(() => {
    supabase.from("contact_settings").select("*").eq("id", 1).single().then(({ data }) => {
      if (data) setContact(data);
    });
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <FloatingActions />

      <section className="relative h-[360px] overflow-hidden">
        <img src={hero} alt="" className="absolute inset-0 w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        <div className="container mx-auto px-6 relative h-full flex items-end pb-12">
          <SectionReveal>
            <p className="text-primary font-semibold text-sm tracking-[0.2em] mb-3 uppercase">CONTACT US</p>
            <h1 className="font-display text-5xl md:text-6xl font-bold uppercase">GET IN <span className="text-primary">TOUCH</span></h1>
          </SectionReveal>
        </div>
      </section>

      <section className="container mx-auto px-6 py-16 grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-4">
          {[
            { icon: MapPin, title: "Address", value: "Jababeka Ecommerce Digital Hub Blok WW4 C6, Jababeka 2, Cikarang Utara, Bekasi, Jawa Barat, Indonesia" },
            { icon: Phone, title: "Phone", value: contact.phone || "-" },
            { icon: Mail, title: "Email", value: contact.email || "-" },
            { icon: Clock, title: "Operating Hours", value: "Mon - Sat, 08.00 - 17.00 WIB" },
          ].map((c) => (
            <SectionReveal key={c.title} className="bg-surface border border-border rounded-lg p-5 flex gap-4">
              <span className="w-12 h-12 rounded grid place-items-center bg-primary/10 border border-primary/30 text-primary shrink-0">
                <c.icon className="w-5 h-5" />
              </span>
              <div>
                <h3 className="font-display text-base uppercase tracking-wider">{c.title}</h3>
                <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{c.value}</p>
              </div>
            </SectionReveal>
          ))}
        </div>

        <SectionReveal className="lg:col-span-2 bg-surface border border-border rounded-lg p-8">
          <h2 className="font-display text-2xl mb-2 uppercase tracking-wide">SEND A MESSAGE</h2>
          <div className="w-12 h-1 bg-primary mb-6" />
          {sent ? (
            <div className="border border-primary/40 bg-primary/10 text-primary p-6 rounded">Thank you! Your message has been sent. Our team will contact you soon.</div>
          ) : (
            <form
              onSubmit={(e) => { e.preventDefault(); setSent(true); }}
              className="grid md:grid-cols-2 gap-4"
            >
              <input required placeholder="Full Name" className="bg-background border border-border rounded px-4 py-3 text-sm focus:outline-none focus:border-primary" />
              <input required type="email" placeholder="Email Address" className="bg-background border border-border rounded px-4 py-3 text-sm focus:outline-none focus:border-primary" />
              <input required placeholder="Phone Number" className="bg-background border border-border rounded px-4 py-3 text-sm focus:outline-none focus:border-primary" />
              <input placeholder="Company Name" className="bg-background border border-border rounded px-4 py-3 text-sm focus:outline-none focus:border-primary" />
              <input placeholder="Subject" className="md:col-span-2 bg-background border border-border rounded px-4 py-3 text-sm focus:outline-none focus:border-primary" />
              <textarea required rows={6} placeholder="Your Message" className="md:col-span-2 bg-background border border-border rounded px-4 py-3 text-sm focus:outline-none focus:border-primary" />
              <button className="md:col-span-2 bg-primary text-primary-foreground font-bold tracking-wider py-3.5 rounded text-sm inline-flex items-center justify-center gap-2 hover:brightness-110 transition uppercase">
                SEND MESSAGE <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </SectionReveal>
      </section>

      <section className="container mx-auto px-6 pb-16">
        <SectionReveal className="rounded-lg overflow-hidden border border-border">
          <iframe
            title="Location"
            src="https://www.openstreetmap.org/export/embed.html?bbox=107.135%2C-6.315%2C107.175%2C-6.285&layer=mapnik&marker=-6.300%2C107.155"
            className="w-full h-[400px]"
            loading="lazy"
          />
        </SectionReveal>
      </section>

      <SiteFooter />
    </div>
  );
}
