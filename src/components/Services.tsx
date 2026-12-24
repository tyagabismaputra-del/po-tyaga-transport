import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SERVICES, waLink } from "../data/content";
import SectionHeading from "./SectionHeading";

export default function Services() {
  return (
    <section id="layanan" className="scroll-mt-24 bg-navy-50/60 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Layanan Kami"
          title="Layanan Sesuai Kebutuhan Perjalanan Anda"
          description="Empat layanan utama yang dirancang untuk berbagai keperluan — dari liburan keluarga hingga perjalanan resmi instansi."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <article
              key={service.title}
              className="reveal group flex flex-col overflow-hidden rounded-3xl border border-navy-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-navy-900/15"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={service.image}
                  alt={`Layanan ${service.title}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 to-transparent" />
                <span className="absolute bottom-3 left-4 grid size-11 place-items-center rounded-xl bg-white text-navy-800 shadow-lg">
                  <service.icon className="size-6" />
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-extrabold text-navy-900">{service.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-500">
                  {service.description}
                </p>
                <ul className="mt-4 space-y-2">
                  {service.points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-[13px] font-medium text-navy-700">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-navy-500" />
                      {point}
                    </li>
                  ))}
                </ul>
                <a
                  href={waLink(
                    `Halo PO Tyaga Transport, saya tertarik dengan layanan *${service.title}*. Mohon info lebih lanjut.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 border-t border-navy-50 pt-4 text-sm font-bold text-navy-700 transition group-hover:text-navy-900"
                >
                  Pesan Layanan Ini
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
