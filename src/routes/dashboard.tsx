import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Package, ShoppingCart, Users, TrendingUp, LogOut, Search, Bell, LayoutDashboard, Boxes, FileText, Settings } from "lucide-react";
import { isAuthed, logout } from "@/lib/auth";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — DARTEK" }] }),
  component: Dashboard,
});

const stats = [
  { label: "Total Products", value: "1,248", change: "+12%", icon: Package },
  { label: "Orders This Month", value: "342", change: "+8%", icon: ShoppingCart },
  { icon: Users, label: "Customers", value: "586", change: "+24%" },
  { label: "Revenue (Rp)", value: "1.2M", change: "+18%", icon: TrendingUp },
];

const recent = [
  { id: "INV-2024-001", cust: "PT Bumi Karya", item: "Hydraulic Pump Komatsu PC200-8", status: "Completed", total: "Rp 24.500.000" },
  { id: "INV-2024-002", cust: "CV Tambang Jaya", item: "Track Roller Hitachi ZX200", status: "Processing", total: "Rp 8.750.000" },
  { id: "INV-2024-003", cust: "PT Mining Indo", item: "Alternator Caterpillar C13", status: "Shipped", total: "Rp 5.200.000" },
  { id: "INV-2024-004", cust: "PT Sumber Daya", item: "Filter Set Donaldson", status: "Completed", total: "Rp 1.850.000" },
  { id: "INV-2024-005", cust: "CV Mandiri Jaya", item: "Water Pump CAT C13", status: "Pending", total: "Rp 4.200.000" },
];

const statusColor: Record<string,string> = {
  "Completed": "bg-emerald-500/15 text-emerald-400",
  "Processing": "bg-amber-500/15 text-amber-400",
  "Shipped": "bg-blue-500/15 text-blue-400",
  "Pending": "bg-zinc-500/15 text-zinc-300",
};

function Dashboard() {
  const nav = useNavigate();
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!isAuthed()) nav({ to: "/login" });
    else setReady(true);
  }, [nav]);
  if (!ready) return null;

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      <aside className="w-64 bg-surface border-r border-border hidden md:flex flex-col">
        <Link to="/" className="px-6 py-6 border-b border-border">
          <span className="font-display text-2xl font-bold">
            <span className="text-foreground">DAR</span><span className="text-primary">TEK</span>
          </span>
          <div className="text-[10px] tracking-[0.2em] text-primary mt-1">ADMIN PANEL</div>
        </Link>
        <nav className="p-4 space-y-1 text-sm">
          {[
            { icon: LayoutDashboard, label: "Dashboard", active: true },
            { icon: Boxes, label: "Products" },
            { icon: ShoppingCart, label: "Orders" },
            { icon: Users, label: "Customers" },
            { icon: FileText, label: "Quotations" },
            { icon: Settings, label: "Settings" },
          ].map((it) => (
            <a key={it.label} href="#" className={`flex items-center gap-3 px-3 py-2.5 rounded transition ${it.active ? "bg-primary text-primary-foreground font-semibold" : "text-muted-foreground hover:bg-background hover:text-foreground"}`}>
              <it.icon className="w-4 h-4" /> {it.label}
            </a>
          ))}
        </nav>
        <div className="mt-auto p-4">
          <button onClick={() => { logout(); nav({ to: "/login" }); }} className="w-full flex items-center gap-3 px-3 py-2.5 rounded text-sm text-muted-foreground hover:text-destructive hover:bg-background">
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col">
        <header className="h-16 border-b border-border flex items-center justify-between px-6 bg-surface/50">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input className="w-full bg-background border border-border rounded pl-10 pr-3 py-2 text-sm focus:outline-none focus:border-primary" placeholder="Search products, orders…" />
          </div>
          <div className="flex items-center gap-4">
            <button className="relative w-9 h-9 grid place-items-center rounded border border-border hover:border-primary"><Bell className="w-4 h-4" /><span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary" /></button>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-primary text-primary-foreground grid place-items-center font-bold text-sm">A</div>
              <div className="text-sm hidden sm:block">
                <div className="font-semibold">Admin DTU</div>
                <div className="text-xs text-muted-foreground">Administrator</div>
              </div>
            </div>
          </div>
        </header>

        <div className="p-6 space-y-6 overflow-auto">
          <div>
            <h1 className="font-display text-3xl">Dashboard</h1>
            <p className="text-muted-foreground text-sm mt-1">DARTEK operational summary.</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-surface border border-border rounded-lg p-5">
                <div className="flex items-center justify-between">
                  <span className="w-10 h-10 rounded bg-primary/10 text-primary grid place-items-center"><s.icon className="w-5 h-5" /></span>
                  <span className="text-xs font-semibold text-emerald-400">{s.change}</span>
                </div>
                <div className="mt-4 font-display text-3xl">{s.value}</div>
                <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 bg-surface border border-border rounded-lg p-5">
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-display text-lg">Weekly Sales</h2>
                <select className="bg-background border border-border rounded px-2 py-1 text-xs"><option>7 days</option><option>30 days</option></select>
              </div>
              <div className="h-56 flex items-end gap-3">
                {[40,65,50,80,55,90,72].map((h, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2">
                    <div className="w-full rounded-t bg-gradient-to-t from-primary/30 to-primary" style={{ height: `${h}%` }} />
                    <span className="text-[10px] text-muted-foreground">{["M","T","W","T","F","S","S"][i]}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-surface border border-border rounded-lg p-5">
              <h2 className="font-display text-lg mb-4">Top Categories</h2>
              <div className="space-y-4">
                {[
                  {n:"Hydraulic Parts",v:82},
                  {n:"Engine Parts",v:68},
                  {n:"Undercarriage",v:54},
                  {n:"Filter",v:41},
                  {n:"Electrical",v:33},
                ].map(c => (
                  <div key={c.n}>
                    <div className="flex justify-between text-xs mb-1"><span>{c.n}</span><span className="text-muted-foreground">{c.v}%</span></div>
                    <div className="h-2 bg-background rounded overflow-hidden"><div className="h-full bg-primary" style={{width:`${c.v}%`}}/></div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-surface border border-border rounded-lg overflow-hidden">
            <div className="px-5 py-4 border-b border-border flex justify-between items-center">
              <h2 className="font-display text-lg">Recent Orders</h2>
              <a href="#" className="text-primary text-xs font-semibold">View all →</a>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-background/50 text-xs uppercase tracking-wider text-muted-foreground">
                  <tr>
                    <th className="text-left px-5 py-3">Invoice No.</th>
                    <th className="text-left px-5 py-3">Customer</th>
                    <th className="text-left px-5 py-3">Product</th>
                    <th className="text-left px-5 py-3">Status</th>
                    <th className="text-right px-5 py-3">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {recent.map(r => (
                    <tr key={r.id} className="border-t border-border hover:bg-background/40">
                      <td className="px-5 py-3 font-mono text-xs">{r.id}</td>
                      <td className="px-5 py-3">{r.cust}</td>
                      <td className="px-5 py-3 text-muted-foreground">{r.item}</td>
                      <td className="px-5 py-3"><span className={`px-2 py-1 rounded text-xs font-semibold ${statusColor[r.status]}`}>{r.status}</span></td>
                      <td className="px-5 py-3 text-right font-semibold">{r.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
