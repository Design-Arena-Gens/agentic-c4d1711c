const featureGroups = [
  {
    title: "Atomic systems",
    description:
      "Flux Studio codifies your design language on day one. Variants, states, and responsive constraints stay in lockstep with production components.",
    bullets: [
      "Adaptive components with semantic token binding",
      "Bidirectional sync with GitHub, Storybook, and Figma",
      "Motion recipes that export to CSS, iOS, and Lottie",
    ],
  },
  {
    title: "Multiplayer workflows",
    description:
      "Turn brainstorms into specs without switching tools. Comment, branch, and merge with visual diffs and AI summaries.",
    bullets: [
      "Presence cursors with suggested actions",
      "Design branches with automatic conflict resolution",
      "Meeting mode that generates shareable agendas",
    ],
  },
  {
    title: "AI co-designer",
    description:
      "Explain the outcome you need; Flux plans the flow, composes layouts, and writes copy that respects your voice.",
    bullets: [
      "Voice-to-canvas for ideation sessions",
      "Style transfer across brands and platforms",
      "Research agent that surfaces relevant insights",
    ],
  },
];

export function FeatureGrid() {
  return (
    <section className="mx-auto mt-24 max-w-6xl px-6" id="product-depth">
      <div className="mb-12 flex flex-col gap-6 text-left lg:flex-row lg:items-end">
        <div className="flex-1 space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-950/60 px-3 py-1 text-[11px] uppercase tracking-[0.3em] text-slate-400">
            Systems thinking
          </span>
          <h2 className="text-4xl font-semibold text-white">
            Not just prompts — a complete operating system for product teams.
          </h2>
          <p className="max-w-xl text-sm text-slate-300/90">
            Flux Studio pairs generative intelligence with guardrails that scale. Every artifact is linked, documented, and ready for production without a rewrite.
          </p>
        </div>
        <div className="flex-1 rounded-3xl border border-slate-800/80 bg-slate-950/60 p-6 text-sm text-slate-300/80">
          <p>
            “Flux took our weekly design-to-dev handoff from hours to minutes. The AI understands our design system better than most humans on the team.”
          </p>
          <div className="mt-5 flex items-center gap-3 text-xs text-slate-400">
            <span className="size-9 rounded-full bg-gradient-to-br from-sky-400 via-indigo-400 to-fuchsia-300" />
            <span>
              Lila Ramos — Head of Product Design, NovaOS
            </span>
          </div>
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {featureGroups.map((feature) => (
          <div
            key={feature.title}
            className="group relative overflow-hidden rounded-[28px] border border-slate-800/60 bg-slate-950/60 p-8 transition-transform duration-300 ease-out hover:-translate-y-1 hover:border-slate-700/80"
          >
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-slate-900/0 via-slate-900/40 to-slate-900/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <h3 className="text-2xl font-semibold text-white">{feature.title}</h3>
            <p className="mt-3 text-sm text-slate-300/90">{feature.description}</p>
            <ul className="mt-6 grid gap-3 text-sm text-slate-300/80">
              {feature.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2">
                  <span className="mt-1 size-2 rounded-full bg-gradient-to-r from-sky-400 via-fuchsia-400 to-emerald-300" />
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

