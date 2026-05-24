import { createFileRoute, redirect } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

export const Route = createFileRoute("/admin/about")({
  beforeLoad: async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw redirect({ to: "/admin/login" });
  },
  component: AboutAdmin,
});

function AboutAdmin() {
  const [about, setAbout] = useState<any>({
    hero_title: "", who_we_are_title: "", who_we_are_desc: "", vision: "", mission: [],
    clients_value: "", clients_label: "", experience_value: "", experience_label: "",
    brands_value: "", brands_label: "", satisfaction_value: "", satisfaction_label: ""
  });

  useEffect(() => {
    fetchAbout();
  }, []);

  const fetchAbout = async () => {
    const { data } = await supabase.from("about_settings").select("*").eq("id", 1).single();
    if (data) setAbout(data);
  };

  const saveAbout = async () => {
    const { error } = await supabase.from("about_settings").upsert({ id: 1, ...about });
    if (error) alert("Error: " + error.message);
    else alert("About Us updated!");
  };

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      <main className="flex-1 p-8 space-y-6">
        <h1 className="text-2xl font-bold">About Us Management</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-surface p-6 rounded-lg border border-border space-y-4">
            <h2 className="font-bold">Content Sections</h2>
            <input placeholder="Hero Title" value={about.hero_title} onChange={e => setAbout({...about, hero_title: e.target.value})} className="w-full bg-background border p-3 rounded" />
            <input placeholder="Who We Are Title" value={about.who_we_are_title} onChange={e => setAbout({...about, who_we_are_title: e.target.value})} className="w-full bg-background border p-3 rounded" />
            <textarea placeholder="Who We Are Description" value={about.who_we_are_desc} onChange={e => setAbout({...about, who_we_are_desc: e.target.value})} className="w-full bg-background border p-3 rounded" rows={4} />
            <textarea placeholder="Vision" value={about.vision} onChange={e => setAbout({...about, vision: e.target.value})} className="w-full bg-background border p-3 rounded" rows={3} />
            <textarea placeholder="Mission (comma separated)" value={about.mission?.join('\n')} onChange={e => setAbout({...about, mission: e.target.value.split('\n')})} className="w-full bg-background border p-3 rounded" rows={4} />
          </div>

          <div className="bg-surface p-6 rounded-lg border border-border space-y-4">
            <h2 className="font-bold">Statistics</h2>
            <div className="grid grid-cols-2 gap-4">
              <input placeholder="Clients Value" value={about.clients_value} onChange={e => setAbout({...about, clients_value: e.target.value})} className="bg-background border p-3 rounded" />
              <input placeholder="Clients Label" value={about.clients_label} onChange={e => setAbout({...about, clients_label: e.target.value})} className="bg-background border p-3 rounded" />
              
              <input placeholder="Experience Value" value={about.experience_value} onChange={e => setAbout({...about, experience_value: e.target.value})} className="bg-background border p-3 rounded" />
              <input placeholder="Experience Label" value={about.experience_label} onChange={e => setAbout({...about, experience_label: e.target.value})} className="bg-background border p-3 rounded" />
              
              <input placeholder="Brands Value" value={about.brands_value} onChange={e => setAbout({...about, brands_value: e.target.value})} className="bg-background border p-3 rounded" />
              <input placeholder="Brands Label" value={about.brands_label} onChange={e => setAbout({...about, brands_label: e.target.value})} className="bg-background border p-3 rounded" />
              
              <input placeholder="Satisfaction Value" value={about.satisfaction_value} onChange={e => setAbout({...about, satisfaction_value: e.target.value})} className="bg-background border p-3 rounded" />
              <input placeholder="Satisfaction Label" value={about.satisfaction_label} onChange={e => setAbout({...about, satisfaction_label: e.target.value})} className="bg-background border p-3 rounded" />
            </div>
          </div>
        </div>
        <button onClick={saveAbout} className="bg-primary text-white px-8 py-3 rounded font-bold">SAVE ABOUT US</button>
      </main>
    </div>
  );
}
