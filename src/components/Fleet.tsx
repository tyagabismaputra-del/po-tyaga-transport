import { useEffect, useMemo, useState } from "react";
import { MessageCircle, Armchair, Tag, X } from "lucide-react";
import {
  FLEET,
  FLEET_CATEGORIES,
  waLink,
  type FleetCategory,
  type FleetUnit,
} from "../data/content";
import { cn } from "../utils/cn";
import SectionHeading from "./SectionHeading";

export default function Fleet() {
  const [category, setCategory] = useState<FleetCategory>("Semua");
  const [selected, setSelected] = useState<FleetUnit | null>(null);

  const filtered = useMemo(
    () => (category === "Semua" ? FLEET : FLEET.filter((f) => f.category === category)),
    [category],
  );

  // Tutup modal dengan tombol Escape
  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selected]);

  return (
    <section id="armada" className="scroll-mt-24 bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Armada Kami"
          title="Pilih Bus Sesuai Jumlah Rombongan Anda"
          description="Dari Hiace 14 kursi hingga Big Bus 59 kursi — semua armada terawat, ber-AC, dan dilengkapi fasilitas penunjang perjalanan."
        />

        {/* Filter kategori */}
        <div className="reveal mt-10 flex flex-wrap justify-center gap-2">
          {FLEET_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={cn(
                "rounded-full px-5 py-2.5 text-sm font-bold transition",
                category === cat
                  ? "bg-navy-800 text-white shadow-lg shadow-navy-800/25"
                  : "border border-navy-200 bg-white text-navy-700 hover:border-navy-400 hover:text-navy-900",
              )}
              aria-pressed={category === cat}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Galeri armada */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((unit) => (
            <article
              key={unit.id}
              onClick={() => setSelected(unit)}
              className="group cursor-pointer overflow-hidden rounded-3xl border border-navy-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-navy-900/15"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={unit.image}
                  alt={unit.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
                <span className="absolute left-4 top-4 rounded-full bg-navy-900/85 px-3 py-1 text-xs font-bold text-white backdrop-blur">
                  {unit.category}
                </span>
                <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-navy-900 shadow">
                  <Armchair className="size-4 text-navy-600" />
                  {unit.capacity} kursi
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-extrabold text-navy-900">{unit.name}</h3>
                <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-navy-500">
                  {unit.description}
                </p>
                <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-navy-700">
                  <Tag className="size-4" />
                  {unit.priceNote}
                </p>
                <span className="mt-4 block border-t border-navy-50 pt-4 text-sm font-bold text-navy-600 transition group-hover:text-navy-900">
                  Lihat Detail →
                </span>
              </div>
            </article>
          ))}
        </div>

        <p className="reveal mt-10 text-center text-sm text-navy-400">
          Tarif di atas merupakan estimasi awal dan dapat berubah mengikuti jarak, durasi, dan
          musim liburan. Hubungi kami untuk penawaran terbaik.
        </p>
      </div>

      {/* Modal detail armada */}
      {selected && (
        <div
          className="fixed inset-0 z-[60] grid place-items-end bg-navy-950/70 p-0 backdrop-blur-sm sm:place-items-center sm:p-6"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Detail ${selected.name}`}
        >
          <div
            className="animate-fade-up relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Tutup detail armada"
              className="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full bg-navy-950/60 text-white backdrop-blur transition hover:bg-navy-950"
            >
              <X className="size-5" />
            </button>
            <img src={selected.image} alt={selected.name} className="h-64 w-full object-cover sm:h-80" />
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-navy-800 px-3 py-1 text-xs font-bold text-white">
                  {selected.category}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-50 px-3 py-1 text-xs font-bold text-navy-800">
                  <Armchair className="size-4" /> {selected.capacity} kursi
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-50 px-3 py-1 text-xs font-bold text-navy-800">
                  <Tag className="size-4" /> {selected.priceNote}
                </span>
              </div>
              <h3 className="mt-4 text-2xl font-extrabold text-navy-900">{selected.name}</h3>
              <p className="mt-2 leading-relaxed text-navy-500">{selected.description}</p>
              <h4 className="mt-6 font-bold text-navy-900">Fasilitas</h4>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {selected.facilities.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm font-medium text-navy-700">
                    <span className="size-1.5 rounded-full bg-navy-500" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={waLink(
                  `Halo PO Tyaga Transport, saya ingin memesan *${selected.name}* (${selected.capacity} kursi). Mohon info ketersediaan dan tarifnya.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#25D366]/30 transition hover:brightness-95"
              >
                <MessageCircle className="size-5" />
                Pesan {selected.name} via WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
