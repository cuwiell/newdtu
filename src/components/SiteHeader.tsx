import { Link, useNavigate } from "@tanstack/react-router";
import { Phone, ChevronDown, Search, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type NavItem = { to: string; label: string; mega?: boolean };
const nav: NavItem[] = [
  { to: "/", label: "HOME" },
  { to: "/about", label: "ABOUT US" },
  { to: "/category-list" as any, label: "PRODUCTS", mega: true },
  { to: "/service", label: "SERVICES" },
  { to: "/stock", label: "STOCK" },
  { to: "/contact", label: "CONTACT" },
];

export function SiteHeader() {
  const navigate = useNavigate();
  const [phone, setPhone] = useState("");
  const [categories, setCategories] = useState<any[]>([]);
  const [brand, setBrand] = useState({ name1: "DARR", name2: "TEK", description: "PREMIUM SPARE PARTS" });
  const [search, setSearch] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    supabase.from("contact_settings").select("phone").eq("id", 1).single().then(({ data }) => {
      if (data) setPhone(data.phone);
    });

    supabase.from("categories").select("id, name, slug, image_url").then(({ data }) => {
      if (data) setCategories(data);
    });

    supabase.from("brand_settings").select("name1, name2, description, logo_url").eq("id", 1).single().then(({ data }) => {
      if (data) setBrand(data);
    });
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      navigate({ to: "/catalog", search: { q: search } });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-background/30 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-3">
          {brand.logo_url && <img src={brand.logo_url} alt="Logo" className="h-12 w-auto object-contain" />}
          <div className="flex flex-col leading-none">
            <span className="font-display text-2xl font-bold tracking-wide">
              <span className="text-foreground">{brand.name1}</span>
              <span className="text-primary">{brand.name2}</span>
            </span>
            <span className="text-[10px] tracking-[0.3em] text-primary mt-0.5 uppercase">{brand.description}</span>
          </div>
        </Link>
        
        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7 text-xs font-semibold tracking-wider">
          {nav.map((n) => (
            <div key={n.to} className="relative group py-7">
              <Link
                to={n.to as any}
                className="text-foreground/85 hover:text-primary transition-all hover:scale-105 flex items-center gap-1"
                activeProps={{ className: "text-primary" }}
                activeOptions={{ exact: n.to === "/" }}
              >
                {n.label}
                {n.mega && <ChevronDown className="w-3 h-3" />}
              </Link>
              {n.mega && categories && categories.length > 0 && (
                <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition absolute left-1/2 -translate-x-1/2 top-full w-[820px] bg-background/95 backdrop-blur-md border border-border rounded-lg shadow-2xl p-6 z-50">
                  <div className="grid grid-cols-3 gap-4">
                    {categories.map((c) => (
                      <Link
                        key={c.slug}
                        to={"/category/" + c.slug as any}
                        className="flex gap-3 p-3 rounded hover:bg-surface border border-transparent hover:border-primary/40 transition group/item"
                      >
                        {c.image_url && <img src={c.image_url} alt={c.name} className="w-14 h-14 object-cover rounded shrink-0" />}
                        <div>
                          <div className="font-display text-sm text-foreground group-hover/item:text-primary">{c.name}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Mobile Toggle */}
        <button className="lg:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Desktop Search & Login */}
        <div className="hidden md:flex items-center gap-4">
          <form onSubmit={handleSearch} className="flex relative">
             <input 
                type="text" 
                placeholder="Search..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-surface border border-border rounded-lg pl-3 pr-8 py-2 text-xs focus:outline-none focus:border-primary transition w-40"
              />
              <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2"><Search className="w-4 h-4 text-primary" /></button>
          </form>
          <div className="flex items-center gap-2 text-sm">
            <a href={`tel:${phone}`} className="w-9 h-9 rounded-full border border-primary/40 grid place-items-center hover:bg-primary transition group">
              <Phone className="w-4 h-4 text-primary group-hover:text-white" />
            </a>
          </div>
          <Link
            to="/admin/login"
            className="bg-primary text-primary-foreground font-bold text-xs tracking-wider px-5 py-3 rounded hover:brightness-110 transition"
          >
            LOGIN
          </Link>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-background/95 backdrop-blur-md p-6 border-b border-border">
          <nav className="flex flex-col gap-4 text-sm font-semibold">
            {nav.map((n) => (
              <Link key={n.to} to={n.to as any} onClick={() => setIsMobileMenuOpen(false)} className="hover:text-primary transition">{n.label}</Link>
            ))}
            <form onSubmit={handleSearch} className="flex relative mt-4">
             <input 
                type="text" 
                placeholder="Search..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-surface border border-border rounded-lg pl-3 pr-10 py-3 text-sm focus:outline-none focus:border-primary transition"
              />
              <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2"><Search className="w-4 h-4 text-primary" /></button>
          </form>
          </nav>
        </div>
      )}
    </header>
  );
}
