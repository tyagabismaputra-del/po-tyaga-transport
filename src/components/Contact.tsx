import { useState, type FormEvent } from "react";
import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Users,
} from "lucide-react";
import { COMPANY, FLEET, waLink } from "../data/content";
import SectionHeading from "./SectionHeading";

const INFO_CARDS = [
  { icon: MapPin, title: "Alamat Garasi", value: COMPANY.address },
  { icon: Phone, title: "Telepon / WhatsApp", value: COMPANY.phoneDisplay },
  { icon: Mail, title: "Email", value: COMPANY.email },
  { icon: Clock3, title: "Jam Operasional", value: COMPANY.hours },
];

const inputClass =
  "w-full rounded-xl border border-navy-100 bg-white px-4 py-3 text-sm font-medium text-navy-900 outline-none transition placeholder:text-navy-300 focus:border-navy-500 focus:ring-2 focus:ring-navy-500/20";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "Wisata",
    date: "",
    destination: "",
    passengers: "",
    message: "",
  });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const update = (key: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.destination.trim()) {
      setError("Mohon isi nama dan tujuan perjalanan terlebih dahulu.");
      return;
    }
    setError("");
    const tanggal = form.date
      ? new Date(`${form.date}T00:00:00`).toLocaleDateString("id-ID", {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        })
      : "Belum ditentukan";
    const message =
      `Halo PO Tyaga Transport!\n\n` +
      `Saya *${form.name.trim()}* ingin memesan bus pariwisata:\n` +
      `• Jenis layanan: ${form.service}\n` +
      `• Tujuan: ${form.destination.trim()}\n` +
      `• Tanggal: ${tanggal}\n` +
      `• Jumlah penumpang: ${form.passengers || "-"} orang\n` +
      `• No. HP saya: ${form.phone || "-"}\n` +
      (form.message.trim() ? `• Catatan: ${form.message.trim()}\n` : "") +
      `\nMohon info ketersediaan dan tarifnya. Terima kasih!`;
    window.open(waLink(message), "_blank", "noopener");
    setSent(true);
  };

  return (
    <section id="kontak" className="scroll-mt-24 bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Kontak & Pemesanan"
          title="Siap Berangkat? Hubungi Kami Sekarang"
          description="Isi formulir di samping — pesan Anda akan terkirim langsung ke WhatsApp kami. Atau hubungi langsung melalui tombol di bawah."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-5 lg:gap-12">
          {/* Info kontak */}
          <div className="reveal lg:col-span-2">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {INFO_CARDS.map((card) => (
                <div
                  key={card.title}
                  className="flex items-start gap-4 rounded-2xl border border-navy-100 bg-navy-50/50 p-5 transition hover:border-navy-200 hover:bg-navy-50"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-navy-800 text-white">
                    <card.icon className="size-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-navy-500">
                      {card.title}
                    </p>
                    <p className="mt-1 font-semibold text-navy-900">{card.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href={waLink("Halo PO Tyaga Transport, saya ingin memesan bus pariwisata.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex items-center justify-center gap-2.5 rounded-2xl bg-[#25D366] px-6 py-4 text-base font-bold text-white shadow-xl shadow-[#25D366]/25 transition hover:brightness-95"
            >
              <MessageCircle className="size-6" />
              Pesan Sekarang via WhatsApp
            </a>
            <p className="mt-3 text-center text-sm text-navy-400">
              Biasanya dibalas dalam &lt; 5 menit pada jam operasional.
            </p>
          </div>

          {/* Formulir pemesanan */}
          <form
            onSubmit={handleSubmit}
            className="reveal rounded-3xl border border-navy-100 bg-navy-50/40 p-6 sm:p-8 lg:col-span-3"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-sm font-bold text-navy-800">Nama Anda *</span>
                <input
                  value={form.name}
                  onChange={update("name")}
                  placeholder="Nama lengkap / instansi"
                  className={inputClass}
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-bold text-navy-800">No. HP / WhatsApp</span>
                <input
                  value={form.phone}
                  onChange={update("phone")}
                  placeholder="cth. 0812xxxx"
                  className={inputClass}
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-bold text-navy-800">Jenis Layanan</span>
                <select value={form.service} onChange={update("service")} className={inputClass}>
                  <option>Wisata</option>
                  <option>Study Tour</option>
                  <option>Ziarah</option>
                  <option>Perjalanan Rombongan</option>
                  <option>Lainnya</option>
                </select>
              </label>
              <label className="block">
                <span className="mb-1.5 flex items-center gap-1.5 text-sm font-bold text-navy-800">
                  <CalendarDays className="size-4" /> Tanggal Berangkat
                </span>
                <input type="date" value={form.date} onChange={update("date")} className={inputClass} />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-bold text-navy-800">Tujuan *</span>
                <input
                  value={form.destination}
                  onChange={update("destination")}
                  placeholder="cth. Yogyakarta — Malang"
                  className={inputClass}
                />
              </label>
              <label className="block">
                <span className="mb-1.5 flex items-center gap-1.5 text-sm font-bold text-navy-800">
                  <Users className="size-4" /> Jumlah Penumpang
                </span>
                <input
                  type="number"
                  min={1}
                  value={form.passengers}
                  onChange={update("passengers")}
                  placeholder="cth. 45"
                  className={inputClass}
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-1.5 block text-sm font-bold text-navy-800">
                  Armada yang Diinginkan
                </span>
                <select defaultValue="" className={inputClass}>
                  <option value="">Tidak menentukan — minta rekomendasi</option>
                  {FLEET.map((unit) => (
                    <option key={unit.id} value={unit.name}>
                      {unit.name} — {unit.capacity} kursi
                    </option>
                  ))}
                </select>
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-1.5 block text-sm font-bold text-navy-800">Pesan Tambahan</span>
                <textarea
                  rows={3}
                  value={form.message}
                  onChange={update("message")}
                  placeholder="Ceritakan kebutuhan Anda: titik penjemputan, durasi, paket penginapan, dll."
                  className={`${inputClass} resize-none`}
                />
              </label>
            </div>

            {error && (
              <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                {error}
              </p>
            )}
            {sent && !error && (
              <p className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
                <CheckCircle2 className="size-5 shrink-0" />
                Formulir siap terkirim! WhatsApp telah dibuka — tekan kirim untuk mengirim ke kami.
              </p>
            )}

            <button
              type="submit"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-navy-800 px-6 py-4 text-base font-bold text-white shadow-lg shadow-navy-800/25 transition hover:bg-navy-700"
            >
              <Send className="size-5" />
              Kirim Permintaan via WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
