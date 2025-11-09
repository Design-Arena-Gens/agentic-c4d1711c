"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";

const prompts = [
  "Design a responsive fintech dashboard",
  "Create a playful onboarding flow for kids",
  "Mock a storytelling landing page",
  "Prototype a wearable companion app",
];

export function Hero() {
  const [activePrompt, setActivePrompt] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActivePrompt((prev) => (prev + 1) % prompts.length);
    }, 3400);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative isolate overflow-hidden" id="product">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-200px] size-[600px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.35),transparent_55%)] blur-3xl" />
        <div className="absolute right-[-120px] top-[180px] size-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(192,132,252,0.4),transparent_60%)] blur-3xl" />
        <div className="absolute left-[-200px] bottom-[-120px] size-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(74,222,128,0.35),transparent_60%)] blur-3xl" />
      </div>
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-10 px-6 pb-24 pt-32 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/80 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-slate-300">
          <span className="size-2 rounded-full bg-gradient-to-r from-sky-400 to-fuchsia-400" />
          AI native workspace
        </span>
        <h1 className="bg-gradient-to-r from-white via-sky-100 to-slate-200 bg-clip-text text-5xl font-semibold tracking-tight text-transparent sm:text-6xl">
          Design, iterate, and ship at the speed of thought.
        </h1>
        <p className="max-w-2xl text-lg text-slate-300/90">
          Flux Studio fuses natural language prompts with a multiplayer canvas so your team can co-create production-ready interfaces, complete with responsive layouts, component libraries, and content systems.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row">
          <Link
            href="#waitlist"
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-sky-400 via-indigo-400 to-fuchsia-300 px-8 py-3 text-base font-semibold text-slate-900 shadow-[0_10px_60px_rgba(14,165,233,0.35)]"
          >
            Start building ↗
          </Link>
          <a
            className="inline-flex items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/60 px-8 py-3 text-base font-semibold text-slate-200"
            href="#showcase"
          >
            Watch the demo
          </a>
        </div>
        <div className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-slate-800/60 bg-slate-900/40 p-6 shadow-[0_40px_120px_rgba(14,165,233,0.18)] backdrop-blur">
          <div className="flex flex-col gap-6 text-left">
            <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.3em] text-slate-400">
              <span className="flex items-center gap-1">
                <span className="size-2 rounded-full bg-emerald-400" />
                Autocomplete
              </span>
              <span className="flex items-center gap-1">
                <span className="size-2 rounded-full bg-sky-400" />
                Layout Intelligence
              </span>
              <span className="flex items-center gap-1">
                <span className="size-2 rounded-full bg-fuchsia-400" />
                Production Figma Export
              </span>
            </div>
            <div className="relative overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-950/60 p-4">
              <motion.div
                key={activePrompt}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="grid gap-6 md:grid-cols-[1.1fr_1fr]"
              >
                <div className="space-y-4">
                  <div className="text-xs font-medium uppercase tracking-[0.25em] text-slate-400">
                    Prompt
                  </div>
                  <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 text-base text-slate-100">
                    “{prompts[activePrompt]}”
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-400">
                    <span className="flex items-center gap-1">
                      <span className="size-2 rounded-full bg-emerald-400" />
                      Layout compiled in 1.8s
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="size-2 rounded-full bg-sky-400" />
                      Responsive ready
                    </span>
                  </div>
                </div>
                <div className="grid gap-3 text-xs text-slate-200">
                  <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
                    <div className="mb-2 flex items-center justify-between text-[11px] uppercase tracking-[0.3em] text-slate-400">
                      <span>Wireframe</span>
                      <span>AI</span>
                    </div>
                    <ul className="grid gap-2 text-sm text-slate-200">
                      <li className="flex items-center justify-between rounded-lg bg-slate-950/70 px-3 py-2">
                        <span>Hero stack</span>
                        <span className="text-slate-400">3 frames</span>
                      </li>
                      <li className="flex items-center justify-between rounded-lg bg-slate-950/70 px-3 py-2">
                        <span>Dashboard grid</span>
                        <span className="text-slate-400">12 cols</span>
                      </li>
                      <li className="flex items-center justify-between rounded-lg bg-slate-950/70 px-3 py-2">
                        <span>Motion states</span>
                        <span className="text-slate-400">7 nodes</span>
                      </li>
                    </ul>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
                    <div className="mb-3 text-[11px] uppercase tracking-[0.3em] text-slate-400">
                      Team cursors
                    </div>
                    <div className="flex -space-x-2">
                      {["AM", "JP", "LS", "+4"].map((initials) => (
                        <span
                          key={initials}
                          className="grid size-9 place-items-center rounded-full border border-slate-800 bg-gradient-to-br from-sky-500 via-indigo-500 to-fuchsia-400 text-[11px] font-semibold text-slate-950 shadow-[0_0_20px_rgba(99,102,241,0.4)]"
                        >
                          {initials}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
