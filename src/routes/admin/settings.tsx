import { createFileRoute, redirect } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

export const Route = createFileRoute("/admin/settings")({
  beforeLoad: async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw redirect({ to: "/admin/login" });
  },
  component: Settings,
});

function Settings() {
  const [contact, setContact] = useState({ id: 1, whatsapp: "", phone: "", email: "" });
  const [brand, setBrand] = useState({ name1: "", name2: "", description: "", logo_url: "" });
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    fetchContact();
    fetchBrand();
  }, []);

  const fetchContact = async () => {
    const { data } = await supabase.from("contact_settings").select("*").eq("id", 1).single();
    if (data) setContact(data);
  };

  const fetchBrand = async () => {
    const { data } = await supabase.from("brand_settings").select("*").eq("id", 1).single();
    if (data) setBrand(data);
  };

  const updateContact = async () => {
    const { id, ...updateData } = contact;
    const { error } = await supabase.from("contact_settings").upsert({ id: 1, ...updateData });
    if (error) alert("Error saving contact: " + error.message);
    else { alert("Contact settings updated"); fetchContact(); }
  };

  const updateBrand = async () => {
    let logoUrl = brand.logo_url;
    if (file) {
      const { data } = await supabase.storage.from("products").upload(`logo_${Date.now()}.png`, file);
      if (data) logoUrl = supabase.storage.from("products").getPublicUrl(data.path).data.publicUrl;
    }

    const { error } = await supabase.from("brand_settings").upsert({ id: 1, ...brand, logo_url: logoUrl });
    if (error) alert("Error saving brand: " + error.message);
    else { alert("Branding updated successfully!"); fetchBrand(); }
  };

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      <main className="flex-1 p-8 space-y-8">
        <h1 className="text-2xl font-bold">Settings</h1>
        
        {/* Contact Settings */}
        <div className="max-w-xl bg-surface border border-border p-6 rounded-lg space-y-4">
          <h2 className="text-lg font-bold mb-4">Contact Information</h2>
          <input placeholder="WhatsApp" value={contact.whatsapp} onChange={e => setContact({...contact, whatsapp: e.target.value})} className="w-full bg-background border p-3 rounded" />
          <input placeholder="Phone" value={contact.phone} onChange={e => setContact({...contact, phone: e.target.value})} className="w-full bg-background border p-3 rounded" />
          <input placeholder="Email" value={contact.email} onChange={e => setContact({...contact, email: e.target.value})} className="w-full bg-background border p-3 rounded" />
          <button onClick={updateContact} className="bg-primary text-white px-6 py-2 rounded font-bold">SAVE CONTACT</button>
        </div>

        {/* Branding Settings */}
        <div className="max-w-xl bg-surface border border-border p-6 rounded-lg space-y-4">
          <h2 className="text-lg font-bold mb-4">Branding Settings</h2>
          <div>
            <label className="block text-sm font-bold mb-2">Logo</label>
            <input type="file" onChange={(e) => { const f = e.target.files?.[0]; if(f){ setFile(f); setPreview(URL.createObjectURL(f)); } }} className="w-full" />
            {(preview || brand.logo_url) && <img src={preview || brand.logo_url} className="w-32 h-32 mt-4 object-contain" />}
          </div>
          <input placeholder="Business Name 1 (e.g. DAR)" value={brand.name1} onChange={e => setBrand({...brand, name1: e.target.value})} className="w-full bg-background border p-3 rounded" />
          <input placeholder="Business Name 2 (e.g. TEK)" value={brand.name2} onChange={e => setBrand({...brand, name2: e.target.value})} className="w-full bg-background border p-3 rounded" />
          <input placeholder="Description" value={brand.description} onChange={e => setBrand({...brand, description: e.target.value})} className="w-full bg-background border p-3 rounded" />
          <button onClick={updateBrand} className="bg-primary text-white px-6 py-2 rounded font-bold">SAVE BRANDING</button>
        </div>
      </main>
    </div>
  );
}
