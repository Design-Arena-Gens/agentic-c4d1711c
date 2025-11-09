const tiers = [
  {
    name: "Studio",
    price: "$48",
    cadence: "per creator / month",
    description: "Everything a high-velocity design team needs to ideate and ship AI-assisted product work.",
    highlights: [
      "Unlimited AI generations & variant histories",
      "Component library sync for Figma & Git",
      "Live collaboration with motion capture",
      "Automated documentation & release notes",
    ],
    cta: "Start 30-day trial",
  },
  {
    name: "Scale",
    price: "Talk to us",
    cadence: "tailored",
    description: "For orgs that need governance, security reviews, and deep platform integrations.",
    highlights: [
      "Private foundation model fine-tuning",
      "SAML SSO, SCIM, and audit events",
      "Custom data residency & on-prem agents",
      "Dedicated workspace success architect",
    ],
    cta: "Book demo",
  },
];

export function Pricing() {
  return (
    <section className="mx-auto mt-24 max-w-5xl px-6 text-center" id="pricing">
      <span className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-950/60 px-3 py-1 text-[11px] uppercase tracking-[0.3em] text-slate-400">
        Flexible plans
      </span>
      <h2 className="mt-6 text-4xl font-semibold text-white">Predictable pricing for AI-native teams.</h2>
      <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-300/90">
        Transparent usage, enterprise-grade compliance, and access to new Flux agents as soon as they ship.
      </p>
      <div className="mt-12 grid gap-6 text-left md:grid-cols-2">
        {tiers.map((tier) => (
          <div key={tier.name} className="group relative overflow-hidden rounded-[32px] border border-slate-800/70 bg-slate-950/70 p-8">
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-sky-400/20 via-fuchsia-400/20 to-amber-300/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <div className="flex items-center justify-between text-sm text-slate-300/90">
              <span className="font-semibold uppercase tracking-[0.4em] text-slate-400">{tier.name}</span>
              <span className="rounded-full border border-slate-800 bg-slate-900/70 px-3 py-1 text-[11px] uppercase tracking-[0.3em] text-slate-400">
                Flux
              </span>
            </div>
            <div className="mt-6 text-4xl font-semibold text-white">{tier.price}</div>
            <div className="text-sm text-slate-400">{tier.cadence}</div>
            <p className="mt-6 text-sm text-slate-300/90">{tier.description}</p>
            <ul className="mt-6 grid gap-3 text-sm text-slate-300">
              {tier.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1 size-2 rounded-full bg-gradient-to-r from-sky-400 via-indigo-400 to-fuchsia-300" />
                  {item}
                </li>
              ))}
            </ul>
            <button className="mt-8 w-full rounded-full bg-gradient-to-r from-sky-400 via-indigo-400 to-emerald-300 px-6 py-3 text-sm font-semibold text-slate-900 shadow-[0_15px_60px_rgba(56,189,248,0.25)]">
              {tier.cta}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

