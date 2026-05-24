import { createFileRoute, redirect } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { Package, Tags, FileText } from "lucide-react";

export const Route = createFileRoute("/admin/dashboard")({
  beforeLoad: async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw redirect({ to: "/admin/login" });
  },
  component: AdminDashboard,
});

function AdminDashboard() {
  const [stats, setStats] = useState({ products: 0, categories: 0, news: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      const [p, c, n] = await Promise.all([
        supabase.from("products").select("*", { count: "exact", head: true }),
        supabase.from("categories").select("*", { count: "exact", head: true }),
        supabase.from("news").select("*", { count: "exact", head: true }),
      ]);
      setStats({ products: p.count || 0, categories: c.count || 0, news: n.count || 0 });
    };
    fetchStats();
  }, []);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar />
      <main className="flex-1 p-10">
        <h1 className="text-3xl font-bold mb-8 text-slate-800">Dashboard Overview</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-lg"><Package className="w-8 h-8" /></div>
            <div>
              <h3 className="text-sm text-slate-500 font-medium">Total Products</h3>
              <p className="text-3xl font-bold text-slate-800">{stats.products}</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-emerald-100 text-emerald-600 rounded-lg"><Tags className="w-8 h-8" /></div>
            <div>
              <h3 className="text-sm text-slate-500 font-medium">Total Categories</h3>
              <p className="text-3xl font-bold text-slate-800">{stats.categories}</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-amber-100 text-amber-600 rounded-lg"><FileText className="w-8 h-8" /></div>
            <div>
              <h3 className="text-sm text-slate-500 font-medium">Total News</h3>
              <p className="text-3xl font-bold text-slate-800">{stats.news}</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
