import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { STEPS, TESTIMONIALS } from "../data/content";
import { cn } from "../utils/cn";
import SectionHeading from "./SectionHeading";

export default function Process() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // Karousel testimoni berjalan otomatis setiap 5 detik
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % TESTIMONIALS.length),
      5000,
    );
    return () => clearInterval(timer);
  }, [paused]);

  const go = (dir: 1 | -1) =>
    setIndex((i) => (i + dir + TESTIMONIALS.length) % TESTIMONIALS.length);
  const current = TESTIMONIALS[index];

  return (
    <section className="relative overflow-hidden bg-navy-950 py-20 sm:py-24 lg:py-28">
      {/* Dekorasi cahaya halus */}
      <div className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-navy-600/20 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          dark
          eyebrow="Cara Memesan"
          title="Pesan Bus Pariwisata Semudah 4 Langkah"
          description="Tanpa ribet, tanpa antre. Semua cukup dari WhatsApp — tim kami yang mengurus sisanya."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <article
              key={step.step}
              className="reveal relative rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur transition hover:border-accent-400/40 hover:bg-white/10"
            >
              <span className="text-4xl font-extrabold text-navy-400">{step.step}</span>
              <h3 className="mt-3 font-bold text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-200">{step.text}</p>
            </article>
          ))}
        </div>

        {/* Testimoni */}
        <div
          className="reveal mt-16 rounded-3xl border border-white/10 bg-white p-6 shadow-2xl sm:p-10"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-navy-500">
                Kata Mereka
              </span>
              <h3 className="mt-1 text-2xl font-extrabold text-navy-900">Testimoni Pelanggan</h3>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Testimoni sebelumnya"
                className="grid size-11 place-items-center rounded-full border border-navy-200 text-navy-700 transition hover:bg-navy-800 hover:text-white"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Testimoni berikutnya"
                className="grid size-11 place-items-center rounded-full border border-navy-200 text-navy-700 transition hover:bg-navy-800 hover:text-white"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          </div>

          <div key={index} className="animate-fade-in mt-8">
            <Quote className="size-10 text-navy-200" />
            <blockquote className="mt-4 max-w-3xl text-lg leading-relaxed text-navy-800 sm:text-xl">
              “{current.quote}”
            </blockquote>
            <div className="mt-6 flex items-center gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-navy-800 text-base font-extrabold text-white">
                {current.name
                  .split(" ")
                  .map((n) => n[0])
                  .slice(0, 2)
                  .join("")}
              </span>
              <div>
                <p className="font-bold text-navy-900">{current.name}</p>
                <p className="text-sm text-navy-500">{current.role}</p>
                <span className="mt-1 flex text-amber-400">
                  {Array.from({ length: current.rating }).map((_, i) => (
                    <Star key={i} className="size-4 fill-current" />
                  ))}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-8 flex gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Lihat testimoni ${i + 1}`}
                onClick={() => setIndex(i)}
                className={cn(
                  "h-2 rounded-full transition-all",
                  i === index ? "w-8 bg-navy-800" : "w-2 bg-navy-200 hover:bg-navy-300",
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
