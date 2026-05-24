import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MessageSquare, PhoneCall } from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export const Route = createFileRoute("/product/$slug")({
  component: ProductDetail,
});

function SectionReveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { ref, className: revealClass } = useScrollReveal();
  return (
    <div ref={ref} className={`${revealClass} ${className}`}>
      {children}
    </div>
  );
}

function ProductDetail() {
  const { slug } = Route.useParams();
  const [product, setProduct] = useState<any>(null);
  const [images, setImages] = useState<any[]>([]);
  const [mainImage, setMainImage] = useState("");
  const [contact, setContact] = useState<any>(null);
  const [related, setRelated] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const { data: prodData } = await supabase
        .from("products")
        .select("*, categories(name)")
        .eq("slug", slug)
        .single();
      
      if (!prodData) return;
      setProduct(prodData);
      setMainImage(prodData.image_url);

      const [imgRes, contactRes, relatedRes] = await Promise.all([
        supabase.from("product_images").select("image_url").eq("product_id", prodData.id),
        supabase.from("contact_settings").select("*").eq("id", 1).single(),
        supabase.from("products").select("*").eq("category_id", prodData.category_id).neq("id", prodData.id).limit(5)
      ]);

      if (imgRes.data) setImages([prodData.image_url, ...imgRes.data.map(i => i.image_url)]);
      if (contactRes.data) setContact(contactRes.data);
      if (relatedRes.data) setRelated(relatedRes.data);
    };
    fetchData();
  }, [slug]);

  if (!product) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  const waNumber = contact?.whatsapp || contact?.phone || "";
  const waMessage = encodeURIComponent(`Hi, I'm interested in ${product.name} (Part No: ${product.part_no || '-'}). Could you provide more details?`);
  const waLink = `https://wa.me/${waNumber.replace(/[^0-9]/g, '')}?text=${waMessage}`;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <div className="container mx-auto px-6 pt-32 pb-16">
        <SectionReveal className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Image Gallery */}
          <div className="flex flex-col gap-4">
            <div className="bg-surface rounded-2xl overflow-hidden border border-border">
              <img src={mainImage} alt={product.name} className="w-full h-full object-contain aspect-square" />
            </div>
            <div className="grid grid-cols-5 gap-2">
              {images.map((img, i) => (
                <button key={i} onClick={() => setMainImage(img)} className={`rounded-lg overflow-hidden border-2 ${mainImage === img ? 'border-primary' : 'border-border'}`}>
                  <img src={img} alt="thumb" className="w-full h-28 object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col gap-6">
            <div>
              <span className="text-primary font-bold text-sm tracking-[0.2em] uppercase">{product.categories?.name}</span>
              <h1 className="font-display text-5xl font-bold mt-2 uppercase tracking-wide">{product.name}</h1>
              <p className="text-muted-foreground mt-4 text-lg">Part No: <span className="font-mono text-foreground font-bold tracking-wider">{product.part_no || '-'}</span></p>
            </div>

            <div className="bg-surface p-6 rounded-xl border border-border">
              <div className="flex justify-between items-center mb-4">
                <span className="text-muted-foreground uppercase text-xs font-bold tracking-widest">Availability Status:</span>
                <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold tracking-widest ${product.stock > 0 ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'}`}>
                  {product.stock > 0 ? `IN STOCK (${product.stock})` : 'OUT OF STOCK'}
                </span>
              </div>
              <p className="text-muted-foreground leading-relaxed">{product.description}</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/contact" 
                className="flex-1 bg-primary text-primary-foreground font-bold py-4 rounded-lg hover:brightness-110 transition flex items-center justify-center gap-2 uppercase tracking-wider"
              >
                <MessageSquare className="w-5 h-5" />
                GET QUOTE
              </Link>
              <a 
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-[#25D366] text-white font-bold py-4 rounded-lg hover:brightness-110 transition flex items-center justify-center gap-2 uppercase tracking-wider"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.067 2.877 1.215 3.076.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.937 3.659 1.435 5.628 1.438h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                WHATSAPP SALES
              </a>
            </div>
          </div>
        </SectionReveal>

        {related.length > 0 && (
          <SectionReveal className="mt-16">
            <h2 className="font-display text-3xl font-bold uppercase tracking-wide mb-8">PRODUCT RELEVANCE</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {related.map((p) => (
                <Link key={p.id} to="/product/$slug" params={{ slug: p.slug }} className="group bg-surface border border-border rounded-xl p-4 hover:border-primary transition">
                  <img src={p.image_url} alt={p.name} className="w-full h-[280px] object-cover rounded-lg mb-4" />
                  <h3 className="font-display text-sm font-semibold group-hover:text-primary transition">{p.name}</h3>
                </Link>
              ))}
            </div>
          </SectionReveal>
        )}
      </div>
      <SiteFooter />
    </div>
  );
}
