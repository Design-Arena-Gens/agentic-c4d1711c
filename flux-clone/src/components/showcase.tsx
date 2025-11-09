import Image from "next/image";

const gallery = [
  {
    title: "Spatial analytics",
    description: "3D city explorer for mobility teams with adaptive layers.",
    image: "/gallery-1.svg",
  },
  {
    title: "Creator commerce",
    description: "Checkout flow with automated localization and tax rules.",
    image: "/gallery-2.svg",
  },
  {
    title: "Medtech ops",
    description: "Patient monitoring system with real-time compliance alerts.",
    image: "/gallery-3.svg",
  },
];

export function Showcase() {
  return (
    <section className="mx-auto mt-24 max-w-6xl px-6" id="showcase">
      <div className="mb-10 flex flex-col gap-4 text-left">
        <span className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-950/60 px-3 py-1 text-[11px] uppercase tracking-[0.3em] text-slate-400">
          Rendered in Flux
        </span>
        <h2 className="text-4xl font-semibold text-white">Ship experiences that feel alive on every surface.</h2>
        <p className="max-w-2xl text-sm text-slate-300/90">
          Flux’s rendering engine pairs micro-interactions with responsive typography, ensuring your prototypes feel just like the final product across mobile, desktop, and spatial devices.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {gallery.map((item) => (
          <div key={item.title} className="group relative overflow-hidden rounded-[32px] border border-slate-800/70 bg-slate-950/70">
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-sky-500/10 via-fuchsia-500/10 to-emerald-400/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(min-width: 1024px) 33vw, 100vw"
              />
            </div>
            <div className="space-y-2 px-6 pb-6 pt-5">
              <h3 className="text-lg font-medium text-white">{item.title}</h3>
              <p className="text-sm text-slate-300/85">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
