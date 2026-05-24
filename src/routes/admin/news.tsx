import { createFileRoute, redirect } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

export const Route = createFileRoute("/admin/news")({
  beforeLoad: async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw redirect({ to: "/admin/login" });
  },
  component: News,
});

function News() {
  const [news, setNews] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({ title: "", content: "", file: null as File | null });
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    const { data } = await supabase.from("news").select("*");
    if (data) setNews(data);
  };

  const startEdit = (item: any) => {
    setEditId(item.id);
    setForm({ title: item.title, content: item.content, file: null });
    setPreview(item.image_url);
    setShowModal(true);
  };

  const saveNews = async () => {
    let imageUrl = preview;
    if (form.file) {
      const fileName = `news_${Date.now()}.jpg`;
      const { data, error: uploadError } = await supabase.storage.from("news").upload(fileName, form.file);
      if (uploadError) { alert("Upload error: " + uploadError.message); return; }
      imageUrl = supabase.storage.from("news").getPublicUrl(data.path).data.publicUrl;
    }
    
    if (editId) {
      await supabase.from("news").update({ title: form.title, content: form.content, image_url: imageUrl }).eq("id", editId);
    } else {
      await supabase.from("news").insert({ title: form.title, content: form.content, image_url: imageUrl });
    }
    
    setShowModal(false);
    setForm({ title: "", content: "", file: null });
    setPreview(null);
    setEditId(null);
    fetchNews();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setForm({ ...form, file });
      setPreview(URL.createObjectURL(file));
    }
  };

  const deleteNews = async (id: string) => {
    await supabase.from("news").delete().eq("id", id);
    fetchNews();
  };

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-foreground">News Management</h1>
          <button onClick={() => setShowModal(true)} className="bg-primary text-primary-foreground px-4 py-2 rounded font-bold hover:brightness-110 transition">Add News</button>
        </div>

        {showModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-background border border-border p-8 rounded-lg w-[600px] h-[600px] shadow-2xl overflow-y-auto flex flex-col">
              <h2 className="text-xl font-bold mb-6">{editId ? "Edit News" : "Add New News"}</h2>
              {preview && <img src={preview} className="w-full h-32 object-cover rounded mb-4" />}
              <input type="file" onChange={handleFileChange} className="block w-full text-sm mb-4" />
              <input placeholder="Title" value={form.title} onChange={e => setForm({...form, title: e.target.value})} className="w-full bg-surface border border-border p-3 rounded mb-4" />
              <div className="flex-1">
                <RichTextEditor content={form.content} onChange={html => setForm({...form, content: html})} />
              </div>
              <div className="flex gap-3 mt-4">
                <button onClick={saveNews} className="flex-1 bg-primary text-primary-foreground p-3 rounded font-bold">Save News</button>
                <button onClick={() => setShowModal(false)} className="flex-1 border border-border p-3 rounded">Cancel</button>
              </div>
            </div>
          </div>
        )}
        
        <div className="bg-surface border border-border rounded-lg overflow-hidden shadow-sm">
          <table className="w-full text-sm">
            <thead className="bg-background border-b border-border">
              <tr className="text-left text-muted-foreground uppercase text-[10px] tracking-wider">
                <th className="p-4">Image</th>
                <th className="p-4">Title</th>
                <th className="p-4">Content</th>
                <th className="p-4">Date Created</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {news.map((item) => (
                <tr key={item.id} className="hover:bg-background/50 transition">
                  <td className="p-4">
                    <img src={item.image_url} className="w-12 h-12 object-cover rounded border border-border" />
                  </td>
                  <td className="p-4 font-medium text-foreground">{item.title}</td>
                  <td className="p-4 text-muted-foreground truncate max-w-[200px]">{item.content}</td>
                  <td className="p-4 text-muted-foreground">
                    {item.created_at ? new Date(item.created_at).toLocaleDateString() : "-"}
                  </td>
                  <td className="p-4 text-right space-x-2">
                    <button onClick={() => startEdit(item)} className="text-primary font-bold hover:underline">Edit</button>
                    <button onClick={() => { if(confirm("Are you sure?")) deleteNews(item.id) }} className="text-red-500 font-bold hover:underline">Delete</button>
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
