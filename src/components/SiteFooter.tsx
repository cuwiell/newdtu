import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Youtube, Linkedin } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export function SiteFooter() {
  const [contact, setContact] = useState<any>({});

  useEffect(() => {
    supabase.from("contact_settings").select("*").eq("id", 1).single().then(({ data }) => {
      if (data) setContact(data);
    });
  }, []);

  return (
    <footer className="bg-background border-t border-border">
      <div className="container mx-auto px-6 py-14 grid md:grid-cols-2 lg:grid-cols-4 gap-10 text-sm">
        <div>
          <h3 className="font-display text-lg mb-4">ABOUT US</h3>
          <div className="w-10 h-0.5 bg-primary mb-4" />
          <p className="text-muted-foreground leading-relaxed">
            DARTEK is a trusted heavy equipment spare parts supplier in Indonesia. We provide high-quality products with competitive prices and the best service to support your heavy equipment performance.
          </p>
          <button className="mt-5 border border-primary text-primary text-xs font-bold px-5 py-2.5 rounded tracking-wider hover:bg-primary hover:text-primary-foreground transition">
            READ MORE
          </button>
        </div>
        <div>
          <h3 className="font-display text-lg mb-4">QUICK LINKS</h3>
          <div className="w-10 h-0.5 bg-primary mb-4" />
          <ul className="space-y-2.5 text-muted-foreground">
            <li><Link to="/" className="hover:text-primary">Home</Link></li>
            <li><Link to="/about" className="hover:text-primary">About Us</Link></li>
            <li><Link to="/" className="hover:text-primary">Services</Link></li>
            <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-lg mb-4">CONTACT US</h3>
          <div className="w-10 h-0.5 bg-primary mb-4" />
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex gap-3"><MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />Jababeka Ecommerce Digital Hub Blok WW4 C6<br/>Bekasi, Indonesia</li>
            <li className="flex gap-3 items-center"><a href={`tel:${contact.phone}`} className="hover:text-primary"><Phone className="w-4 h-4 text-primary shrink-0" /></a>{contact.phone}</li>
            <li className="flex gap-3 items-center"><a href={`mailto:${contact.email}`} className="hover:text-primary"><Mail className="w-4 h-4 text-primary shrink-0" /></a>{contact.email}</li>
            <li className="flex gap-3 items-start"><Clock className="w-4 h-4 text-primary mt-0.5 shrink-0" /><span>Monday - Saturday<br/>08.00 - 17.00 WIB</span></li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-lg mb-4">NEWSLETTER</h3>
          <div className="w-10 h-0.5 bg-primary mb-4" />
          <p className="text-muted-foreground mb-4">Get the latest information and attractive promos from us.</p>
          <form className="flex">
            <input type="email" placeholder="Enter your email" className="flex-1 bg-surface border border-border rounded-l px-3 py-2.5 text-sm focus:outline-none focus:border-primary" />
            <button className="bg-primary text-primary-foreground px-4 rounded-r font-bold">→</button>
          </form>
          <h4 className="font-display mt-6 mb-3">FOLLOW US</h4>
          <div className="flex gap-2">
            {[Facebook,Instagram,Youtube,Linkedin].map((Icon,i)=>(
              <a key={i} href="#" className="w-9 h-9 rounded-full border border-border grid place-items-center hover:border-primary hover:text-primary transition"><Icon className="w-4 h-4"/></a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container mx-auto px-6 py-5 flex flex-wrap gap-3 justify-between text-xs text-muted-foreground">
          <p>© 2024 DARTEK. All Rights Reserved.</p>
          <div className="flex gap-6"><a href="#" className="hover:text-primary">Privacy Policy</a><a href="#" className="hover:text-primary">Terms & Conditions</a></div>
        </div>
      </div>
    </footer>
  );
}
