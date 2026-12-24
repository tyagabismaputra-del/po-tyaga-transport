import { useEffect, useRef, useState } from "react";
import { BadgeCheck, CheckCircle2 } from "lucide-react";
import { COMPANY, STATS, WHY_US } from "../data/content";
import SectionHeading from "./SectionHeading";

/** Angka statistik yang menghitung naik saat terlihat di layar */
function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const duration = 1600;
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(Math.round(value * eased));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref}>
      {display.toLocaleString("id-ID")}
      {suffix}
    </span>
  );
}

const HIGHLIGHTS = [
  "Armada selalu dalam kondisi prima & terawat",
  "Sopir berlisensi, berpengalaman, dan ramah",
  "Tarif transparan — tidak ada biaya tersembunyi",
  "Siap melayani rute dalam & luar kota",
];

export default function About() {
  return (
    <section id="tentang" className="scroll-mt-24 bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Kolase foto */}
          <div className="reveal relative mx-auto w-full max-w-lg lg:max-w-none">
            <div className="overflow-hidden rounded-[2rem] shadow-2xl shadow-navy-900/15">
              <img
                src="https://images.pexels.com/photos/41679367/pexels-photo-41679367.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200"
                alt="Bus pariwisata modern PO Tyaga di jalan raya"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-6 -right-2 w-44 overflow-hidden rounded-2xl border-4 border-white shadow-xl sm:-right-6 sm:w-56">
              <img
                src="https://images.pexels.com/photos/2696083/pexels-photo-2696083.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600"
                alt="Armada bus PO Tyaga terparkir rapi"
                className="aspect-square w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -left-2 top-6 flex items-center gap-3 rounded-2xl bg-navy-900 px-4 py-3 text-white shadow-xl sm:-left-6">
              <BadgeCheck className="size-8 text-accent-400" />
              <div className="leading-tight">
                <p className="text-lg font-extrabold">Sejak {COMPANY.yearEstablished}</p>
                <p className="text-xs text-navy-200">Melayani dengan hati</p>
              </div>
            </div>
          </div>

          {/* Teks */}
          <div className="reveal">
            <SectionHeading
              align="left"
              eyebrow="Tentang Kami"
              title="PO Tyaga Transport, Mitra Perjalanan Anda"
            />
            <p className="mt-5 leading-relaxed text-navy-500">
              Didirikan pada tahun {COMPANY.yearEstablished}, {COMPANY.name} tumbuh dari
              sebuah armada kecil menjadi salah satu perusahaan jasa bus pariwisata yang
              dipercaya sekolah, perusahaan, masjid, komunitas, dan keluarga di berbagai
              daerah.
            </p>
            <p className="mt-4 leading-relaxed text-navy-500">
              Kami percaya perjalanan yang menyenangkan dimulai dari kenyamanan di jalan.
              Karena itu setiap unit kami dilengkapi AC dingin, kursi empuk, dan fasilitas
              pendukung — dikendarai sopir profesional yang mengutamakan keselamatan di
              atas segalanya.
            </p>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-navy-800">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-navy-600" />
                  {item}
                </li>
              ))}
            </ul>

            <a
              href="#kontak"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-navy-800 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-navy-800/25 transition hover:bg-navy-700"
            >
              Konsultasikan Perjalanan Anda
            </a>
          </div>
        </div>

        {/* Statistik */}
        <div className="reveal mt-24 grid grid-cols-2 gap-4 rounded-3xl bg-navy-900 px-6 py-10 sm:px-10 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-extrabold text-white sm:text-4xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-1 text-sm font-medium text-navy-200">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Keunggulan */}
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_US.map((item) => (
            <article
              key={item.title}
              className="reveal group rounded-3xl border border-navy-100 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-navy-200 hover:shadow-xl hover:shadow-navy-900/10"
            >
              <span className="grid size-12 place-items-center rounded-2xl bg-navy-50 text-navy-700 transition group-hover:bg-navy-800 group-hover:text-white">
                <item.icon className="size-6" />
              </span>
              <h3 className="mt-4 font-bold text-navy-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-500">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
