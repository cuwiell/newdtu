import { MessageCircle, Phone, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export function FloatingActions() {
  const [contact, setContact] = useState<any>({});

  useEffect(() => {
    supabase.from("contact_settings").select("*").eq("id", 1).single().then(({ data }) => {
      if (data) setContact(data);
    });
  }, []);

  const items = [
    { icon: MessageCircle, label: "WhatsApp", color: "bg-green-500", href: `https://wa.me/${contact.whatsapp}` },
    { icon: Phone, label: "Phone", color: "bg-primary text-primary-foreground", href: `tel:${contact.phone}` },
    { icon: Mail, label: "Email", color: "bg-primary text-primary-foreground", href: `mailto:${contact.email}` },
  ];
  return (
    <div className="fixed right-0 top-1/3 z-40 flex flex-col gap-px">
      {items.map((it, i) => (
        <a key={i} href={it.href} target="_blank" rel="noopener noreferrer" className={`${it.color} px-3 py-3 flex flex-col items-center gap-1 text-[10px] font-semibold w-16 rounded-l hover:brightness-110 transition`}>
          <it.icon className="w-5 h-5" />
          {it.label}
        </a>
      ))}
    </div>
  );
}
