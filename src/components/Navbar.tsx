import { useEffect, useState } from "react";
import { BusFront, Menu, Phone, X } from "lucide-react";
import { COMPANY, NAV_LINKS, waLink } from "../data/content";
import { cn } from "../utils/cn";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("beranda");

  // Ubah tampilan navbar setelah scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Tandai menu aktif berdasarkan section yang sedang terlihat
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        solid
          ? "bg-white/95 shadow-lg shadow-navy-900/5 backdrop-blur"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <a href="#beranda" className="flex shrink-0 items-center gap-3" onClick={() => setOpen(false)}>
          <span
            className={cn(
              "grid size-11 place-items-center rounded-xl transition-colors",
              solid ? "bg-navy-800 text-white" : "bg-white text-navy-800",
            )}
          >
            <BusFront className="size-6" />
          </span>
          <span className="leading-tight">
            <span
              className={cn(
                "block text-lg font-extrabold tracking-tight transition-colors",
                solid ? "text-navy-900" : "text-white",
              )}
            >
              PO TYAGA
            </span>
            <span
              className={cn(
                "block text-[11px] font-bold tracking-[0.28em] transition-colors",
                solid ? "text-navy-500" : "text-navy-200",
              )}
            >
              TRANSPORT
            </span>
          </span>
        </a>

        {/* Menu desktop */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigasi utama">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={cn(
                "relative rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                active === link.id
                  ? solid
                    ? "bg-navy-50 text-navy-800"
                    : "bg-white/15 text-white"
                  : solid
                    ? "text-navy-700 hover:bg-navy-50 hover:text-navy-900"
                    : "text-navy-100 hover:bg-white/10 hover:text-white",
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={waLink("Halo PO Tyaga Transport, saya ingin memesan bus pariwisata.")}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-[#25D366]/30 transition hover:brightness-95 sm:inline-flex"
          >
            <Phone className="size-4" />
            Pesan Sekarang
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            className={cn(
              "grid size-11 place-items-center rounded-xl transition-colors lg:hidden",
              solid ? "text-navy-800 hover:bg-navy-50" : "text-white hover:bg-white/10",
            )}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      <div
        className={cn(
          "overflow-hidden transition-[max-height] duration-300 ease-out lg:hidden",
          open ? "max-h-[420px] border-t border-navy-100" : "max-h-0",
        )}
      >
        <nav className="space-y-1 bg-white px-4 py-4" aria-label="Navigasi mobile">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setOpen(false)}
              className={cn(
                "flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold",
                active === link.id
                  ? "bg-navy-800 text-white"
                  : "text-navy-800 hover:bg-navy-50",
              )}
            >
              {link.label}
              <span className={cn("text-xs", active === link.id ? "text-navy-200" : "text-navy-300")}>
                →
              </span>
            </a>
          ))}
          <a
            href={waLink("Halo PO Tyaga Transport, saya ingin memesan bus pariwisata.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-bold text-white"
          >
            <Phone className="size-4" />
            Pesan via WhatsApp — {COMPANY.phoneDisplay}
          </a>
        </nav>
      </div>
    </header>
  );
}
