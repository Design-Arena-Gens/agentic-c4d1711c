export function Footer() {
  return (
    <footer className="mx-auto mt-24 w-full max-w-6xl rounded-[32px] border border-slate-800/70 bg-slate-950/70 px-6 py-12 text-sm text-slate-400" id="waitlist">
      <div className="grid gap-10 md:grid-cols-[1.1fr_1fr]">
        <div className="space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/60 px-3 py-1 text-[11px] uppercase tracking-[0.3em] text-slate-400">
            Join Flux early access
          </span>
          <h3 className="text-3xl font-semibold text-white">
            Be the first to design with an AI-native operating system.
          </h3>
          <p className="max-w-lg text-sm text-slate-300/90">
            Early partners unlock unlimited generations, private onboarding sessions, and roadmap influence. We onboard new teams every month.
          </p>
          <div className="flex flex-wrap gap-3 text-xs text-slate-400">
            <span className="rounded-full border border-slate-800 bg-slate-900/70 px-3 py-1">SOC 2 Type II</span>
            <span className="rounded-full border border-slate-800 bg-slate-900/70 px-3 py-1">GDPR ready</span>
            <span className="rounded-full border border-slate-800 bg-slate-900/70 px-3 py-1">HIPAA option</span>
          </div>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-slate-950/70 p-6">
          <form className="grid gap-4">
            <div className="grid gap-2 text-left">
              <label htmlFor="team" className="text-xs uppercase tracking-[0.3em] text-slate-400">
                Team email
              </label>
              <input
                id="team"
                type="email"
                placeholder="design@studio.com"
                className="w-full rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
              />
            </div>
            <div className="grid gap-2 text-left">
              <label htmlFor="size" className="text-xs uppercase tracking-[0.3em] text-slate-400">
                Team size
              </label>
              <select
                id="size"
                className="w-full rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-3 text-sm text-slate-100 focus:border-sky-400 focus:outline-none"
                defaultValue="1-5 designers"
              >
                <option>1-5 designers</option>
                <option>6-10 designers</option>
                <option>11-25 designers</option>
                <option>25+ designers</option>
              </select>
            </div>
            <div className="grid gap-2 text-left">
              <label htmlFor="goals" className="text-xs uppercase tracking-[0.3em] text-slate-400">
                What should Flux automate?
              </label>
              <textarea
                id="goals"
                rows={3}
                className="w-full rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                placeholder="e.g. Generate responsive dashboards, align copy with our tone, review accessibility"
              />
            </div>
            <button
              type="submit"
              className="mt-2 rounded-full bg-gradient-to-r from-sky-400 via-indigo-400 to-emerald-300 px-6 py-3 text-sm font-semibold text-slate-900 shadow-[0_15px_60px_rgba(56,189,248,0.35)]"
            >
              Request access
            </button>
          </form>
        </div>
      </div>
      <div className="mt-12 flex flex-col gap-4 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Flux Studio. Crafted for design futurists.</p>
        <div className="flex flex-wrap gap-4">
          <a href="#" className="hover:text-slate-300">Terms</a>
          <a href="#" className="hover:text-slate-300">Privacy</a>
          <a href="#" className="hover:text-slate-300">Security</a>
          <a href="#" className="hover:text-slate-300">Status</a>
        </div>
      </div>
    </footer>
  );
}

