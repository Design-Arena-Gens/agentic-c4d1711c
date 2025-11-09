"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

type CanvasBlock = {
  id: string;
  title: string;
  description: string;
  accent: string;
  layout: string;
};

const blockLibrary: CanvasBlock[] = [
  {
    id: "hero",
    title: "Hero spotlight",
    description: "Split layout with magnetic headline and supporting media.",
    accent: "from-sky-400 via-cyan-400 to-emerald-300",
    layout: "12-col responsive grid",
  },
  {
    id: "pricing",
    title: "Pricing lattice",
    description: "Adaptive comparison tables with motion-ready hover states.",
    accent: "from-fuchsia-400 via-purple-400 to-indigo-400",
    layout: "Auto layout rows",
  },
  {
    id: "sidebar",
    title: "Command sidebar",
    description: "Context-aware navigation with command palette search.",
    accent: "from-amber-300 via-rose-400 to-orange-400",
    layout: "Stack & grid hybrid",
  },
  {
    id: "metrics",
    title: "Metrics halo",
    description: "Surface KPIs with ambient gradient chips and spark lines.",
    accent: "from-emerald-300 via-teal-300 to-sky-400",
    layout: "Card cluster",
  },
  {
    id: "story",
    title: "Story carousel",
    description: "Narrative-driven horizontal scroll with auto captions.",
    accent: "from-lime-300 via-sky-300 to-violet-400",
    layout: "Scrollable rail",
  },
];

const prompts = [
  "A craft coffee subscription landing page",
  "An AI knowledge base for product teams",
  "Portfolio hub for motion designers",
  "Control room for renewable energy",
];

export function DesignCanvas() {
  const [promptIndex, setPromptIndex] = useState(0);
  const [blocks, setBlocks] = useState(() => blockLibrary.slice(0, 3));

  const handleGenerate = () => {
    setBlocks((prev) => {
      const shuffled = [...blockLibrary].sort(() => Math.random() - 0.5);
      return shuffled.slice(0, 4);
    });
    setPromptIndex((prev) => (prev + 1) % prompts.length);
  };

  useEffect(() => {
    const timer = setInterval(handleGenerate, 5200);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative mx-auto mt-10 w-full max-w-6xl rounded-[32px] border border-slate-800/80 bg-slate-900/40 p-10 backdrop-blur" id="workflows">
      <div className="absolute inset-0 -z-10 rounded-[32px] bg-gradient-to-tr from-slate-900 via-slate-900/40 to-slate-900/0" />
      <div className="flex flex-col gap-10 lg:flex-row">
        <div className="flex-1 space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-800/70 bg-slate-950/70 px-3 py-1 text-[11px] uppercase tracking-[0.3em] text-slate-400">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            Prompt to production
          </span>
          <h2 className="text-4xl font-semibold text-white">
            A multiplayer canvas that composes systems, not screens.
          </h2>
          <p className="max-w-md text-sm leading-6 text-slate-300/90">
            Drop a prompt and receive responsive layouts, design tokens, motion states, and documentation. Flux Studio keeps every variant in sync across breakpoints, code exports, and your component library.
          </p>
          <div className="rounded-2xl border border-slate-800/70 bg-slate-950/60 p-5 shadow-inner">
            <div className="text-[11px] uppercase tracking-[0.35em] text-slate-500">
              Example prompt
            </div>
            <div className="mt-3 flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-sm text-slate-200">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-5 text-sky-400">
                <path d="M4 4h16v8l-8 8-8-8V4z" />
              </svg>
              “{prompts[promptIndex]}”
            </div>
            <button
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-400 via-indigo-400 to-fuchsia-400 px-5 py-2 text-sm font-semibold text-slate-900 shadow-[0_10px_40px_rgba(56,189,248,0.25)]"
              onClick={handleGenerate}
            >
              Regenerate layout
              <span className="text-lg">↻</span>
            </button>
          </div>
          <ul className="grid gap-3 text-sm text-slate-300/90">
            <li className="flex items-start gap-3">
              <span className="mt-1 size-2 rounded-full bg-sky-400" />
              Variants deploy as React, Vue, and native Swift with a single click.
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 size-2 rounded-full bg-fuchsia-400" />
              Built-in accessibility checks flag contrast issues before you export.
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 size-2 rounded-full bg-emerald-400" />
              Attach live data sources to prototypes without leaving the canvas.
            </li>
          </ul>
        </div>
        <div className="relative flex-1">
          <div className="absolute inset-0 -z-10 rounded-[32px] bg-gradient-to-br from-sky-500/20 via-indigo-500/10 to-transparent blur-3xl" />
          <div className="grid gap-4 rounded-[32px] border border-slate-800/70 bg-slate-950/80 p-6 shadow-[0_40px_120px_rgba(32,211,238,0.15)]">
            <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.3em] text-slate-500">
              <span>Canvas preview</span>
              <span>Live</span>
            </div>
            <div className="relative overflow-hidden rounded-[28px] border border-slate-800/70 bg-slate-900/80 p-6">
              <div className="absolute -top-20 left-1/2 h-40 w-[500px] -translate-x-1/2 rounded-full bg-gradient-to-r from-sky-400 via-fuchsia-400 to-amber-300 opacity-20 blur-3xl" />
              <div className="grid gap-3">
                {blocks.map((block, index) => (
                  <motion.div
                    key={block.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.03, duration: 0.45, ease: "easeOut" }}
                    className="relative overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-950/70 p-5"
                  >
                    <div className={`absolute inset-y-0 left-0 w-1 bg-gradient-to-b ${block.accent}`} />
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="text-base font-semibold text-white">{block.title}</p>
                      <span className="rounded-full border border-slate-800 bg-slate-900/80 px-3 py-1 text-[11px] uppercase tracking-[0.3em] text-slate-400">
                        {block.layout}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-slate-300/90">{block.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2 text-[11px] text-slate-400">
                      <span className="rounded-full border border-slate-800 bg-slate-900/70 px-3 py-1">
                        Auto constraints
                      </span>
                      <span className="rounded-full border border-slate-800 bg-slate-900/70 px-3 py-1">
                        Tokenised
                      </span>
                      <span className="rounded-full border border-slate-800 bg-slate-900/70 px-3 py-1">
                        Ready for dev handoff
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="grid gap-4 rounded-2xl border border-slate-800/80 bg-slate-950/80 p-5">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.35em] text-slate-500">
                <span>Automations</span>
                <span>AI</span>
              </div>
              <div className="grid gap-2 text-sm text-slate-300/90">
                <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-3">
                  <span>Sync tokens to GitHub</span>
                  <span className="text-emerald-400">Live</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-3">
                  <span>Generate motion specs</span>
                  <span className="text-sky-400">Queued</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-3">
                  <span>Accessibility review</span>
                  <span className="text-fuchsia-400">Passed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
