import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Star,
  Users,
} from "lucide-react";
import { COMPANY, waLink } from "../data/content";

const BUS_TYPES = ["Big Bus (59 kursi)", "Big Bus (47 kursi)", "Medium Bus (29 kursi)", "Medium Bus (19 kursi)", "Elf (17 kursi)", "Hiace (14 kursi)", "Masih bimbang — minta rekomendasi"];

export default function Hero() {
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [passengers, setPassengers] = useState("");
  const [busType, setBusType] = useState(BUS_TYPES[0]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const tanggal = date
      ? new Date(`${date}T00:00:00`).toLocaleDateString("id-ID", {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        })
      : "Belum ditentukan";
    const message =
      `Halo PO Tyaga Transport!\n\n` +
      `Saya ingin mengecek ketersediaan bus pariwisata:\n` +
      `• Tujuan: ${destination || "-"}\n` +
      `• Tanggal berangkat: ${tanggal}\n` +
      `• Jumlah penumpang: ${passengers || "-"} orang\n` +
      `• Tipe armada: ${busType}\n\n` +
      `Mohon info tarif dan ketersediannya. Terima kasih!`;
    window.open(waLink(message), "_blank", "noopener");
  };

  const inputClass =
    "w-full rounded-xl border border-navy-100 bg-white px-4 py-3 text-sm font-medium text-navy-900 outline-none transition placeholder:text-navy-300 focus:border-navy-500 focus:ring-2 focus:ring-navy-500/20";

  return (
    <section id="beranda" className="relative flex min-h-svh flex-col overflow-hidden bg-navy-950">
      {/* Foto latar + gradien navy */}
      <img
        src="https://images.pexels.com/photos/38656163/pexels-photo-38656163.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=2000"
        alt="Bus pariwisata PO Tyaga melaju di jalan"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/75 to-navy-900/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-transparent to-navy-950/40" />

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pb-40 pt-36 sm:px-6 sm:pb-44 lg:px-8">
        <div className="max-w-3xl animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold tracking-wide text-white backdrop-blur">
            <ShieldCheck className="size-4 text-accent-300" />
            Terpercaya sejak {COMPANY.yearEstablished} · Melayani Jawa &amp; Antarprovinsi
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-7xl">
            Teman Perjalanan
            <span className="block text-accent-400">Wisata Anda</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-navy-100 sm:text-lg">
            {COMPANY.description} Armada bersih dan nyaman, sopir berpengalaman,
            serta harga transparan — perjalanan Anda pun makin menyenangkan.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={waLink("Halo PO Tyaga Transport, saya ingin memesan bus pariwisata.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-[#25D366]/30 transition hover:brightness-95"
            >
              <MessageCircle className="size-5" />
              Pesan via WhatsApp
            </a>
            <a
              href="#armada"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20"
            >
              Lihat Armada
              <ArrowRight className="size-4" />
            </a>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-navy-100">
            <span className="flex items-center gap-2">
              <span className="flex text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </span>
              <strong className="font-bold text-white">4.9/5</strong> dari 480+ ulasan
            </span>
            <span className="hidden h-4 w-px bg-white/25 sm:block" />
            <span>
              <strong className="font-bold text-white">25+ armada</strong> siap melayani
            </span>
          </div>
        </div>
      </div>

      {/* Kartu cek ketersediaan */}
      <div className="relative mx-auto w-full max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
        <form
          onSubmit={handleSubmit}
          className="animate-fade-up rounded-3xl bg-white p-5 shadow-2xl shadow-navy-950/40 sm:p-6"
          style={{ animationDelay: "0.15s" }}
        >
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-[1.3fr_1fr_0.8fr_1.1fr_auto]">
            <label className="block">
              <span className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-navy-500">
                <MapPin className="size-3.5" /> Tujuan Perjalanan
              </span>
              <input
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="cth. Malang, Yogyakarta, Semarang…"
                className={inputClass}
              />
            </label>
            <label className="block">
              <span className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-navy-500">
                <CalendarDays className="size-3.5" /> Tanggal Berangkat
              </span>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className={inputClass}
              />
            </label>
            <label className="block">
              <span className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-navy-500">
                <Users className="size-3.5" /> Jumlah Penumpang
              </span>
              <input
                type="number"
                min={1}
                value={passengers}
                onChange={(e) => setPassengers(e.target.value)}
                placeholder="cth. 40"
                className={inputClass}
              />
            </label>
            <label className="block">
              <span className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-navy-500">
                <ChevronDown className="size-3.5" /> Tipe Armada
              </span>
              <select value={busType} onChange={(e) => setBusType(e.target.value)} className={inputClass}>
                {BUS_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </label>
            <div className="flex items-end">
              <button
                type="submit"
                className="inline-flex h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-navy-800 px-6 text-sm font-bold text-white shadow-lg shadow-navy-800/25 transition hover:bg-navy-700 xl:w-auto"
              >
                <MessageCircle className="size-4" />
                Cek Ketersediaan
              </button>
            </div>
          </div>
          <p className="mt-3 text-xs text-navy-400">
            Tanpa komitmen — permintaan Anda diteruskan langsung ke tim kami via WhatsApp dan dibalas secepatnya.
          </p>
        </form>
      </div>

{/* Indikator scroll */}
      <div className="relative mx-auto flex w-full max-w-7xl justify-center pb-6 sm:px-6 lg:px-8">
        <a
          href="#tentang"
          aria-label="Ke bagian Tentang Kami"
          className="text-white/70 transition hover:text-white"
        >
          <ChevronDown className="size-7 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
