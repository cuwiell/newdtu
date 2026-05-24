import { createFileRoute, redirect } from "@tanstack/react-router";
import { useEffect, useState, useRef } from "react";
import { supabase } from "@/lib/supabase";
import { Plus } from "lucide-react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

export const Route = createFileRoute("/admin/products")({
  beforeLoad: async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw redirect({ to: "/admin/login" });
  },
  component: Products,
});

function Products() {
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  
  // State: mainImage (File | null), galleryFiles (File[]), previewUrls (main + 4)
  const [form, setForm] = useState({ name: "", part_no: "", description: "", stock: 0, category_id: "", mainImage: null as File | null, galleryFiles: [] as (File | null)[] });
  const [previews, setPreviews] = useState<{main: string | null, gallery: (string | null)[]}>({ main: null, gallery: [null, null, null, null] });

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const fetchProducts = async () => {
    const { data } = await supabase.from("products").select("*, categories(name)");
    if (data) setProducts(data);
  };

  const fetchCategories = async () => {
    const { data } = await supabase.from("categories").select("*");
    if (data) setCategories(data);
  };

  const startEdit = async (p: any) => {
    setEditId(p.id);
    setForm({ name: p.name, part_no: p.part_no, description: p.description, stock: p.stock, category_id: p.category_id, mainImage: null, galleryFiles: [null, null, null, null] });
    
    // Fetch gallery images
    const { data: galleryData } = await supabase
      .from("product_images")
      .select("image_url")
      .eq("product_id", p.id);
      
    const galleryUrls = galleryData ? galleryData.map(img => img.image_url) : [];
    const fullGallery = [...galleryUrls, ...Array(4 - galleryUrls.length).fill(null)].slice(0, 4);
    
    setPreviews({ main: p.image_url, gallery: fullGallery });
    setShowModal(true);
  };

  const saveProduct = async () => {
    let mainImageUrl = previews.main;

    if (form.mainImage) {
      const fileName = `product_${Date.now()}_main.jpg`;
      const { data } = await supabase.storage.from("products").upload(fileName, form.mainImage);
      if (data) mainImageUrl = supabase.storage.from("products").getPublicUrl(data.path).data.publicUrl;
    }
    
    const slug = form.name.toLowerCase().replace(/ /g, "-");
    const payload = { name: form.name, slug, part_no: form.part_no, description: form.description, stock: form.stock, category_id: form.category_id || null, image_url: mainImageUrl };

    let productId = editId;
    if (editId) {
      await supabase.from("products").update(payload).eq("id", editId);
    } else {
      const { data } = await supabase.from("products").insert(payload).select('id').single();
      productId = data?.id;
    }
    
    if (productId) {
      for (const file of form.galleryFiles) {
        if (!file) continue;
        const fileName = `product_${productId}_${Date.now()}_${Math.random()}.jpg`;
        const { data } = await supabase.storage.from("products").upload(fileName, file);
        if (data) {
          const { data: urlData } = supabase.storage.from("products").getPublicUrl(data.path);
          await supabase.from("product_images").insert({ product_id: productId, image_url: urlData.publicUrl });
        }
      }
    }
    
    resetForm();
    fetchProducts();
  };

  const resetForm = () => {
    setShowModal(false);
    setForm({ name: "", part_no: "", description: "", stock: 0, category_id: "", mainImage: null, galleryFiles: [null, null, null, null] });
    setPreviews({ main: null, gallery: [null, null, null, null] });
    setEditId(null);
  };

  const handleMainFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setForm({...form, mainImage: file});
      setPreviews({...previews, main: URL.createObjectURL(file)});
    }
  };

  const handleGalleryFileChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const newFiles = [...form.galleryFiles];
      newFiles[index] = file;
      setForm({ ...form, galleryFiles: newFiles });
      
      const newPreviews = [...previews.gallery];
      newPreviews[index] = URL.createObjectURL(file);
      setPreviews({...previews, gallery: newPreviews});
    }
  };

  const deleteProduct = async (id: string) => {
    if(confirm("Are you sure?")) {
      await supabase.from("products").delete().eq("id", id);
      fetchProducts();
    }
  };

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Products</h1>
          <button onClick={() => { resetForm(); setShowModal(true); }} className="bg-primary text-white px-4 py-2 rounded">Add Product</button>
        </div>
        
        {showModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto">
            <div className="bg-background border border-border p-8 rounded-lg w-full max-w-2xl shadow-2xl">
              <h2 className="text-2xl font-display font-bold mb-6 text-foreground">{editId ? "Edit Product" : "Add New Product"}</h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <label className="block text-sm font-bold">Main Image</label>
                  <input type="file" onChange={handleMainFileChange} className="w-full" />
                  {previews.main && <img src={previews.main} className="w-full h-40 object-cover rounded border border-border" />}
                  
                  <label className="block text-sm font-bold mt-4">Gallery Images (4 Slots)</label>
                  <div className="grid grid-cols-4 gap-2">
                    {previews.gallery.map((p, i) => (
                      <div key={i} className="relative w-full aspect-square border border-dashed border-border rounded flex items-center justify-center bg-surface">
                        {p ? (
                          <img src={p} className="w-full h-full object-cover rounded" />
                        ) : (
                          <label className="cursor-pointer w-full h-full flex items-center justify-center">
                            <Plus className="w-6 h-6 text-muted-foreground" />
                            <input type="file" onChange={(e) => handleGalleryFileChange(i, e)} className="hidden" />
                          </label>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <input placeholder="Product Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full bg-surface border p-3 rounded" />
                  <input placeholder="Part No" value={form.part_no} onChange={e => setForm({...form, part_no: e.target.value})} className="w-full bg-surface border p-3 rounded" />
                  <textarea placeholder="Description" value={form.description} onChange={e => setForm({...form, description: e.target.value})} className="w-full bg-surface border p-3 rounded" rows={3} />
                  <select value={form.category_id || ""} onChange={e => setForm({...form, category_id: e.target.value})} className="w-full bg-surface border p-3 rounded">
                    <option value="">Select Category</option>
                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                  <input type="number" placeholder="Stock" value={form.stock} onChange={e => setForm({...form, stock: parseInt(e.target.value)})} className="w-full bg-surface border p-3 rounded" />
                </div>
              </div>

              <div className="flex gap-3 mt-8">
                <button onClick={saveProduct} className="flex-1 bg-primary text-white p-3 rounded font-bold">Save Product</button>
                <button onClick={resetForm} className="flex-1 border p-3 rounded">Cancel</button>
              </div>
            </div>
          </div>
        )}

        <div className="bg-surface border border-border rounded-lg overflow-hidden shadow-sm">
          <table className="w-full text-sm">
            <thead className="bg-background border-b border-border">
              <tr className="text-left text-muted-foreground uppercase text-[10px] tracking-wider">
                <th className="p-4">Image</th>
                <th className="p-4">Product Name</th>
                <th className="p-4">Part No</th>
                <th className="p-4">Category</th>
                <th className="p-4">Stock</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-background/50 transition">
                  <td className="p-4">
                    <img src={p.image_url} className="w-12 h-12 object-cover rounded border border-border" />
                  </td>
                  <td className="p-4 font-medium text-foreground">{p.name}</td>
                  <td className="p-4 text-muted-foreground">{p.part_no}</td>
                  <td className="p-4 text-muted-foreground">{p.categories?.name}</td>
                  <td className="p-4 text-foreground font-semibold">{p.stock}</td>
                  <td className="p-4 text-right space-x-2">
                    <button onClick={() => startEdit(p)} className="text-primary font-bold hover:underline">Edit</button>
                    <button onClick={() => deleteProduct(p.id)} className="text-red-500 font-bold hover:underline">Delete</button>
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
