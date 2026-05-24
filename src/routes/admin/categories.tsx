import { createFileRoute, redirect } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

export const Route = createFileRoute("/admin/categories")({
  beforeLoad: async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw redirect({ to: "/admin/login" });
  },
  component: Categories,
});

function Categories() {
  const [categories, setCategories] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", file: null as File | null });
  const [preview, setPreview] = useState<string | null>(null);

  const startEdit = (cat: any) => {
    setEditId(cat.id);
    setForm({ name: cat.name, file: null });
    setPreview(cat.image_url);
    setShowModal(true);
  };

  const saveCategory = async () => {
    let imageUrl = preview;
    if (form.file) {
      const { data } = await supabase.storage.from("categories").upload(`${Date.now()}_${form.file.name}`, form.file);
      imageUrl = supabase.storage.from("categories").getPublicUrl(data?.path || "").data.publicUrl;
    }
    const slug = form.name.toLowerCase().replace(/ /g, "-");

    if (editId) {
      await supabase.from("categories").update({ name: form.name, slug, image_url: imageUrl }).eq("id", editId);
    } else {
      await supabase.from("categories").insert({ name: form.name, slug, image_url: imageUrl });
    }

    setShowModal(false);
    setForm({ name: "", file: null });
    setPreview(null);
    setEditId(null);
    fetchCategories();
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    const { data, error } = await supabase.from("categories").select("*");
    if (error) {
      console.error("Error fetching categories:", error);
      return;
    }
    if (data) setCategories(data);
  };


  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setForm({ ...form, file });
      setPreview(URL.createObjectURL(file));
    }
  };

  const deleteCategory = async (id: string) => {
    await supabase.from("categories").delete().eq("id", id);
    fetchCategories();
  };

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-foreground">Categories</h1>
          <button onClick={() => setShowModal(true)} className="bg-primary text-primary-foreground px-4 py-2 rounded font-bold hover:brightness-110 transition">Add Category</button>
        </div>

        {showModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-background border border-border p-8 rounded-lg w-full max-w-sm shadow-2xl">
              <h2 className="text-xl font-bold mb-6">{editId ? "Edit Category" : "Add New Category"}</h2>
              {preview && <img src={preview} className="w-full h-32 object-cover rounded border border-border mb-4" />}
              <input type="file" onChange={handleFileChange} className="block w-full text-sm mb-4" />
              <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Category Name" className="w-full bg-surface border border-border p-3 rounded mb-4" />
              <div className="flex gap-3">
                <button onClick={saveCategory} className="flex-1 bg-primary text-primary-foreground p-3 rounded font-bold">Save</button>
                <button onClick={() => { setShowModal(false); setEditId(null); setForm({name:"", file:null}); setPreview(null); }} className="flex-1 border border-border p-3 rounded">Cancel</button>
              </div>
            </div>
          </div>
        )}

        <div className="bg-surface border border-border rounded-lg overflow-hidden shadow-sm">
          <table className="w-full text-sm">
            <thead className="bg-background border-b border-border">
              <tr className="text-left text-muted-foreground uppercase text-[10px] tracking-wider">
                <th className="p-4">Image</th>
                <th className="p-4">Name</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {categories.map((cat) => (
                <tr key={cat.id} className="hover:bg-background/50 transition">
                  <td className="p-4">
                    <img src={cat.image_url} className="w-12 h-12 object-cover rounded border border-border" />
                  </td>
                  <td className="p-4 font-medium text-foreground">{cat.name}</td>
                  <td className="p-4 text-right space-x-4">
                    <button onClick={() => startEdit(cat)} className="text-primary font-bold hover:underline">Edit</button>
                    <button onClick={() => deleteCategory(cat.id)} className="text-red-500 hover:underline">Delete</button>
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
