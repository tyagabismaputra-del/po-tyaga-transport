import { BusFront, AtSign, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { COMPANY, NAV_LINKS, SERVICES, waLink } from "../data/content";

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-navy-200">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <a href="#beranda" className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-xl bg-white text-navy-800">
                <BusFront className="size-6" />
              </span>
              <span className="leading-tight">
                <span className="block text-lg font-extrabold tracking-tight text-white">
                  PO TYAGA
                </span>
                <span className="block text-[11px] font-bold tracking-[0.28em] text-navy-300">
                  TRANSPORT
                </span>
              </span>
            </a>
            <p className="mt-4 text-sm leading-relaxed">
              {COMPANY.tagline}. Penyedia jasa bus pariwisata terpercaya untuk wisata,
              study tour, ziarah, dan perjalanan rombongan.
            </p>
            <a
              href={waLink("Halo PO Tyaga Transport, saya ingin memesan bus pariwisata.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white transition hover:brightness-95"
            >
              <MessageCircle className="size-4" />
              Chat WhatsApp
            </a>
          </div>

          {/* Navigasi */}
          <nav aria-label="Navigasi footer">
            <h3 className="font-bold text-white">Menu</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} className="transition hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Layanan */}
          <div>
            <h3 className="font-bold text-white">Layanan</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.title}>
                  <a href="#layanan" className="transition hover:text-white">
                    {service.title}
                  </a>
                </li>
              ))}
              <li>
                <a href="#armada" className="transition hover:text-white">
                  Sewa Armada Bus
                </a>
              </li>
            </ul>
          </div>

          {/* Kontak */}
          <div>
            <h3 className="font-bold text-white">Hubungi Kami</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex gap-3">
                <MapPin className="size-5 shrink-0 text-accent-400" />
                <span>{COMPANY.address}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="size-5 shrink-0 text-accent-400" />
                <a href={`tel:+${COMPANY.whatsapp}`} className="transition hover:text-white">
                  {COMPANY.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="size-5 shrink-0 text-accent-400" />
                <a href={`mailto:${COMPANY.email}`} className="transition hover:text-white">
                  {COMPANY.email}
                </a>
              </li>
              <li className="flex gap-3">
                <AtSign className="size-5 shrink-0 text-accent-400" />
                <span>{COMPANY.instagram}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-sm sm:flex-row">
          <p>
            © {new Date().getFullYear()} {COMPANY.name}. Seluruh hak cipta dilindungi.
          </p>
          <p className="text-navy-300">{COMPANY.tagline}.</p>
        </div>
      </div>
    </footer>
  );
}
