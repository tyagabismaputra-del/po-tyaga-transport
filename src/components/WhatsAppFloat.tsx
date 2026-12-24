import { MessageCircle } from "lucide-react";
import { waLink } from "../data/content";

/** Tombol WhatsApp mengambang di pojok bawah layar */
export default function WhatsAppFloat() {
  return (
    <a
      href={waLink("Halo PO Tyaga Transport, saya ingin memesan bus pariwisata.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat WhatsApp PO Tyaga Transport"
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#25D366] py-3 pl-3 pr-4 text-sm font-bold text-white shadow-2xl shadow-[#25D366]/40 transition hover:scale-105 hover:brightness-95"
    >
      <span className="relative grid size-9 place-items-center rounded-full bg-white/25">
        <MessageCircle className="size-5" />
        <span className="absolute inset-0 animate-ping rounded-full bg-white/20" />
      </span>
      <span className="hidden sm:inline">Pesan Bus</span>
    </a>
  );
}
