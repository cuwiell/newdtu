import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, useRef } from "react";
import { supabase } from "@/lib/supabase";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FloatingActions } from "@/components/FloatingActions";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { Package, Search, ChevronRight, AlertCircle, Filter, ArrowUpDown, FileDown, Lock, Eye, EyeOff, Plus, ChevronUp, ChevronDown } from "lucide-react";

export const Route = createFileRoute("/stock")({
  component: StockPage,
});

function SectionReveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { ref, className: revealClass } = useScrollReveal();
  return (
    <div ref={ref} className={`${revealClass} ${className}`}>
      {children}
    </div>
  );
}

function StockPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("name-asc");
  const [categoryFilter, setCategoryFilter] = useState("all");
  
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isUnlocked) fetchData();
  }, [isUnlocked]);

  const fetchData = async () => {
    setLoading(true);
    const [prodRes, catRes] = await Promise.all([
      supabase.from("products").select("*, categories(name)").order("name", { ascending: true }),
      supabase.from("categories").select("*").order("name", { ascending: true })
    ]);
    if (prodRes.data) setProducts(prodRes.data);
    if (catRes.data) setCategories(catRes.data);
    setLoading(false);
  };

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "dartekok26") {
      setIsUnlocked(true);
      setError("");
    } else {
      setError("Incorrect password. Please try again.");
    }
  };

  const processedProducts = products
    .filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                           (p.part_no && p.part_no.toLowerCase().includes(search.toLowerCase()));
      const matchesCategory = categoryFilter === "all" || p.category_id === categoryFilter;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "name-asc": return a.name.localeCompare(b.name);
        case "name-desc": return b.name.localeCompare(a.name);
        case "stock-high": return b.stock - a.stock;
        case "stock-low": return a.stock - b.stock;
        case "category": return (a.categories?.name || "").localeCompare(b.categories?.name || "");
        default: return 0;
      }
    });

  const exportToPDF = async () => {
    try {
      setExporting(true);
      const { default: jsPDF } = await import("https://esm.sh/jspdf");
      const { default: autoTable } = await import("https://esm.sh/jspdf-autotable");
      const doc = new jsPDF();
      doc.setFontSize(20);
      doc.setTextColor(218, 165, 32); 
      doc.text("DARTEK INVENTORY REPORT", 14, 22);
      doc.setFontSize(10);
      doc.setTextColor(100);
      doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 30);
      doc.text(`Total Items: ${processedProducts.length}`, 14, 35);
      const tableData = processedProducts.map((p, i) => [
        i + 1,
        p.name.toUpperCase(),
        p.part_no || "-",
        p.categories?.name || "-",
        p.stock,
        p.stock > 0 ? "IN STOCK" : "OUT OF STOCK"
      ]);

      autoTable(doc, {
        startY: 45,
        head: [['No.', 'Product Name', 'Part No.', 'Category', 'Stock', 'Status']],
        body: tableData,
        headStyles: { fillColor: [255, 165, 0] },
        alternateRowStyles: { fillColor: [245, 245, 245] },
        styles: { fontSize: 8, cellPadding: 3 },
        didParseCell: (data) => {
          if (data.section === 'body' && data.column.index === 5 && data.cell.text[0] === 'OUT OF STOCK') {
            data.cell.styles.textColor = [220, 38, 38]; // Tailwind red-600
          }
        }
      });
      doc.save(`DARTEK_Stock_Report_${new Date().toISOString().split('T')[0]}.pdf`);
    } catch (error) {
      console.error("PDF Export failed:", error);
      alert("Failed to generate PDF. Please try again.");
    } finally {
      setExporting(false);
    }
  };

  const scrollTable = (direction: 'up' | 'down') => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({ top: direction === 'up' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  if (!isUnlocked) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-6">
        <SiteHeader />
        <div className="w-full max-w-md bg-surface border border-border rounded-2xl p-8 shadow-2xl">
          <div className="flex flex-col items-center text-center mb-8">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <Lock className="w-8 h-8 text-primary" />
            </div>
            <h1 className="font-display text-3xl font-bold uppercase tracking-tight">SECURE ACCESS</h1>
          </div>
          <form onSubmit={handleUnlock} className="space-y-4">
            <div className="relative">
              <input 
                type={showPass ? "text" : "password"} 
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError(""); }}
                placeholder="Enter password..."
                className="w-full bg-background border border-border rounded-lg pl-4 pr-12 py-4 text-sm focus:outline-none focus:border-primary transition"
              />
              <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary">
                {showPass ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            {error && <p className="text-red-500 text-xs font-bold text-center uppercase tracking-wider">{error}</p>}
            <button className="w-full bg-primary text-primary-foreground font-bold py-4 rounded-lg hover:brightness-110 transition uppercase tracking-[0.2em]">
              UNLOCK STOCK
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <FloatingActions />
      <div className="container mx-auto px-6 pt-32 pb-16">
        <SectionReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-2 text-primary font-bold text-xs tracking-[0.2em] mb-3">
                <Package className="w-4 h-4" />
                <span>INVENTORY STATUS</span>
              </div>
              <h1 className="font-display text-5xl font-bold uppercase tracking-tight">REAL-TIME <span className="text-primary">STOCK</span></h1>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto items-center">
              <button onClick={exportToPDF} disabled={exporting || loading} className="bg-red-600 text-white text-xs font-bold px-6 py-2.5 rounded hover:bg-red-700 transition disabled:opacity-50 inline-flex items-center gap-2">
                <FileDown className="w-4 h-4" /> {exporting ? "GENERATING..." : "EXPORT PDF"}
              </button>
              <div className="relative group min-w-[160px]">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="w-full bg-surface border border-border rounded-lg pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-primary transition appearance-none cursor-pointer">
                  <option value="all">All Categories</option>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div className="relative group min-w-[160px]">
                <ArrowUpDown className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="w-full bg-surface border border-border rounded-lg pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-primary transition appearance-none cursor-pointer">
                  <option value="name-asc">Name (A-Z)</option>
                  <option value="name-desc">Name (Z-A)</option>
                  <option value="stock-high">Stock (High to Low)</option>
                  <option value="stock-low">Stock (Low to High)</option>
                  <option value="category">Category</option>
                </select>
              </div>
              <div className="relative w-full sm:w-80">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input type="text" placeholder="Search name or part no..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full bg-surface border border-border rounded-lg pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-primary transition" />
              </div>
            </div>
          </div>
        </SectionReveal>

        <SectionReveal>
          <div className="bg-surface border border-border rounded-xl overflow-hidden shadow-2xl relative">
            <div className="absolute top-2 right-2 flex flex-col gap-2 z-10">
              <button onClick={() => scrollTable('up')} className="p-2 bg-primary/20 text-primary rounded-full hover:bg-primary hover:text-white transition"><ChevronUp className="w-5 h-5" /></button>
              <button onClick={() => scrollTable('down')} className="p-2 bg-primary/20 text-primary rounded-full hover:bg-primary hover:text-white transition"><ChevronDown className="w-5 h-5" /></button>
            </div>
            <div ref={scrollRef} className="overflow-x-auto max-h-[620px] overflow-y-auto custom-scrollbar">
              <table className="w-full text-left border-collapse min-w-[800px]">
                <thead className="sticky top-0 z-10 bg-primary text-white border-b border-primary/20">
                  <tr className="text-left uppercase text-sm tracking-wider">
                    <th className="p-5">No.</th>
                    <th className="p-5">Image</th>
                    <th className="p-5">Product Name</th>
                    <th className="p-5">Part No.</th>
                    <th className="p-5">Category</th>
                    <th className="p-5">QTY STOCK</th>
                    <th className="p-5">STATUS</th>
                    <th className="p-5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                  {loading ? (
                    Array.from({ length: 5 }).map((_, i) => (
                      <tr key={i} className="animate-pulse">
                        <td colSpan={8} className="p-8 text-center bg-background/20 font-bold uppercase tracking-widest text-xs">Loading inventory data...</td>
                      </tr>
                    ))
                  ) : processedProducts.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="p-20 text-center">
                        <div className="flex flex-col items-center gap-3 text-muted-foreground">
                          <AlertCircle className="w-10 h-10 opacity-20" />
                          <p>No products found matching your criteria.</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    processedProducts.map((p, index) => (
                      <tr key={p.id} className="hover:bg-background/40 transition group">
                        <td className="p-5 text-sm font-mono text-muted-foreground">{index + 1}</td>
                        <td className="p-5">
                          <div className="w-14 h-14 rounded-lg bg-background border border-border overflow-hidden group-hover:border-primary/50 transition">
                            <img src={p.image_url} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                          </div>
                        </td>
                        <td className="p-5">
                          <div className="font-bold text-sm tracking-wide uppercase">{p.name}</div>
                          <div className="text-[10px] text-primary font-bold mt-1 tracking-widest">{p.brand}</div>
                        </td>
                        <td className="p-5 font-mono text-xs tracking-wider">{p.part_no || '-'}</td>
                        <td className="p-5">
                          <span className="text-[10px] font-bold bg-surface border border-border px-2 py-1 rounded uppercase tracking-tighter">
                            {p.categories?.name}
                          </span>
                        </td>
                        <td className="p-5 font-display text-lg font-bold">{p.stock}</td>
                        <td className="p-5">
                            <span className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-widest border ${
                              p.stock > 0 
                                ? 'bg-green-500/10 text-green-500 border-green-500/20' 
                                : 'bg-red-500/10 text-red-500 border-red-500/20'
                            }`}>
                              {p.stock > 0 ? 'IN STOCK' : 'OUT OF STOCK'}
                            </span>
                        </td>
                        <td className="p-5 text-right">
                          <Link 
                            to="/product/$slug" 
                            params={{ slug: p.slug }}
                            className="inline-flex items-center justify-center w-8 h-8 rounded border border-border group-hover:bg-primary group-hover:border-primary group-hover:text-primary-foreground transition"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </Link>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </SectionReveal>
      </div>
      <SiteFooter />
    </div>
  );
}
