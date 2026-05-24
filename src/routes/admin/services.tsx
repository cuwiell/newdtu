import { createFileRoute, redirect } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

export const Route = createFileRoute("/admin/services")({
  beforeLoad: async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw redirect({ to: "/admin/login" });
  },
  component: Services,
});

function Services() {
  const [services, setServices] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({ title: "", description: "" });

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    const { data } = await supabase.from("services").select("*");
    if (data) setServices(data);
  };

  const saveService = async () => {
    if (editId) {
      await supabase.from("services").update(form).eq("id", editId);
    } else {
      await supabase.from("services").insert(form);
    }
    setShowModal(false);
    setForm({ title: "", description: "" });
    setEditId(null);
    fetchServices();
  };

  const startEdit = (s: any) => {
    setEditId(s.id);
    setForm({ title: s.title, description: s.description });
    setShowModal(true);
  };

  const deleteService = async (id: string) => {
    if(confirm("Are you sure?")) {
      await supabase.from("services").delete().eq("id", id);
      fetchServices();
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Services Management</h1>
          <button onClick={() => { setEditId(null); setForm({ title: "", description: "" }); setShowModal(true); }} className="bg-primary text-white px-4 py-2 rounded">Add Service</button>
        </div>

        {showModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-background border border-border p-8 rounded-lg w-full max-w-lg">
              <h2 className="text-2xl font-bold mb-6">{editId ? "Edit Service" : "Add New Service"}</h2>
              <input placeholder="Title" value={form.title} onChange={e => setForm({...form, title: e.target.value})} className="w-full bg-surface border p-3 rounded mb-4" />
              <textarea placeholder="Description" value={form.description} onChange={e => setForm({...form, description: e.target.value})} className="w-full bg-surface border p-3 rounded mb-4" rows={4} />
              <div className="flex gap-3">
                <button onClick={saveService} className="flex-1 bg-primary text-white p-3 rounded font-bold">Save</button>
                <button onClick={() => setShowModal(false)} className="flex-1 border p-3 rounded">Cancel</button>
              </div>
            </div>
          </div>
        )}

        <div className="bg-surface border border-border rounded-lg overflow-hidden shadow-sm">
          <table className="w-full text-sm">
            <thead className="bg-background border-b border-border">
              <tr className="text-left text-muted-foreground uppercase text-[10px] tracking-wider">
                <th className="p-4">Title</th>
                <th className="p-4">Description</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {services.map((s) => (
                <tr key={s.id} className="hover:bg-background/50 transition">
                  <td className="p-4 font-medium">{s.title}</td>
                  <td className="p-4 text-muted-foreground">{s.description}</td>
                  <td className="p-4 text-right space-x-2">
                    <button onClick={() => startEdit(s)} className="text-primary font-bold">Edit</button>
                    <button onClick={() => deleteService(s.id)} className="text-red-500 font-bold">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
