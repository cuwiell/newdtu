import engine from "@/assets/cat-engine.jpg";
import hydraulic from "@/assets/cat-hydraulic.jpg";
import undercarriage from "@/assets/cat-undercarriage.jpg";
import filter from "@/assets/cat-filter.jpg";
import electrical from "@/assets/cat-electrical.jpg";
import oil from "@/assets/cat-oil.jpg";

export type Category = {
  slug: string;
  name: string;
  desc: string;
  img: string;
  count: string;
};

export const categories: Category[] = [
  { slug: "engine-parts", name: "ENGINE PARTS", desc: "Komponen mesin original & aftermarket untuk berbagai brand alat berat.", img: engine, count: "120+ Produk" },
  { slug: "hydraulic-parts", name: "HYDRAULIC PARTS", desc: "Pump, valve, cylinder & hose untuk sistem hidrolik alat berat.", img: hydraulic, count: "150+ Produk" },
  { slug: "undercarriage", name: "UNDERCARRIAGE", desc: "Track roller, idler, sprocket dan track shoe presisi.", img: undercarriage, count: "100+ Produk" },
  { slug: "filter", name: "FILTER", desc: "Air, oil, fuel & hydraulic filter dari brand terpercaya.", img: filter, count: "80+ Produk" },
  { slug: "electrical-parts", name: "ELECTRICAL PARTS", desc: "Alternator, starter motor, sensor dan komponen kelistrikan.", img: electrical, count: "90+ Produk" },
  { slug: "oil-grease", name: "OIL & GREASE", desc: "Pelumas mesin, transmisi & gemuk industri grade alat berat.", img: oil, count: "60+ Produk" },
];

export type Product = {
  slug: string;
  name: string;
  category: string; // slug
  brand: string;
  partNumber: string;
  price: string;
  img: string;
  desc: string;
};

export const products: Product[] = [
  { slug: "hydraulic-pump-pc200-8", name: "Hydraulic Pump Assy Komatsu PC200-8", category: "hydraulic-parts", brand: "KOMATSU", partNumber: "708-2L-00500", price: "Hubungi Kami", img: hydraulic, desc: "Hydraulic main pump assy original untuk excavator Komatsu PC200-8. Performa optimal, daya tahan tinggi." },
  { slug: "water-pump-cat-c13", name: "Water Pump Assy Caterpillar C13", category: "engine-parts", brand: "CAT", partNumber: "352-2117", price: "Hubungi Kami", img: engine, desc: "Water pump assembly untuk engine Caterpillar C13. Sirkulasi pendingin maksimal." },
  { slug: "track-roller-zx200", name: "Track Roller Hitachi ZX200-5G", category: "undercarriage", brand: "HITACHI", partNumber: "9233688", price: "Hubungi Kami", img: undercarriage, desc: "Track roller heavy duty untuk Hitachi ZX200-5G. Tahan beban tinggi & medan berat." },
  { slug: "hydraulic-filter-p550588", name: "Hydraulic Oil Filter Donaldson P550588", category: "filter", brand: "DONALDSON", partNumber: "P550588", price: "Hubungi Kami", img: filter, desc: "Filter oli hidrolik high-efficiency Donaldson untuk berbagai aplikasi alat berat." },
  { slug: "alternator-pc300-7", name: "Alternator 24V 60A Komatsu PC300-7", category: "electrical-parts", brand: "KOMATSU", partNumber: "600-825-3251", price: "Hubungi Kami", img: electrical, desc: "Alternator 24V 60A untuk Komatsu PC300-7. Output stabil, kompatibel original spec." },
  { slug: "engine-oil-15w40", name: "Engine Oil SAE 15W-40 CI-4 Drum", category: "oil-grease", brand: "SHELL", partNumber: "RIMULA-R4X", price: "Hubungi Kami", img: oil, desc: "Pelumas mesin diesel premium SAE 15W-40 CI-4 untuk performa & proteksi maksimal." },
  { slug: "hydraulic-cylinder-pc200", name: "Hydraulic Cylinder Bucket PC200-8", category: "hydraulic-parts", brand: "KOMATSU", partNumber: "707-01-XZ890", price: "Hubungi Kami", img: hydraulic, desc: "Bucket cylinder PC200-8 dengan seal kit lengkap." },
  { slug: "fuel-filter-cat", name: "Fuel Filter Caterpillar 1R-0750", category: "filter", brand: "CAT", partNumber: "1R-0750", price: "Hubungi Kami", img: filter, desc: "Fuel filter advanced efficiency untuk engine Caterpillar." },
];
