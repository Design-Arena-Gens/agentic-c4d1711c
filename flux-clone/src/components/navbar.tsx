"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { label: "Product", href: "#product" },
  { label: "Workflows", href: "#workflows" },
  { label: "Showcase", href: "#showcase" },
  { label: "Pricing", href: "#pricing" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-4 z-20 mx-auto flex w-full max-w-6xl items-center justify-between rounded-full border border-slate-800/80 bg-slate-900/60 px-6 py-4 backdrop-blur-xl transition-all">
      <Link href="/" className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.3em]">
        <span className="relative grid place-items-center rounded-full bg-gradient-to-tr from-sky-400 via-fuchsia-500 to-amber-300 px-3 py-1 text-slate-900">
          FLX
        </span>
        <span className="hidden md:block text-slate-200">Flux Studio</span>
      </Link>
      <nav className="hidden gap-6 text-sm text-slate-300 md:flex">
        {navLinks.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="relative transition-colors hover:text-white"
          >
            {item.label}
            <span className="absolute inset-x-0 bottom-[-12px] h-px origin-center scale-x-0 bg-gradient-to-r from-sky-400 via-fuchsia-500 to-amber-300 transition-transform duration-300 ease-out hover:scale-x-100" />
          </a>
        ))}
      </nav>
      <div className="hidden items-center gap-3 md:flex">
        <button className="rounded-full bg-transparent px-4 py-2 text-sm text-slate-300 transition-colors hover:text-white">
          Sign in
        </button>
        <Link
          href="#waitlist"
          className="rounded-full bg-gradient-to-r from-indigo-400 via-sky-400 to-emerald-300 px-4 py-2 text-sm font-semibold text-slate-900 shadow-[0_0_30px_rgba(56,189,248,0.3)]"
        >
          Join waitlist
        </Link>
      </div>
      <button
        className="inline-flex items-center justify-center rounded-full border border-slate-700 p-2 text-slate-200 md:hidden"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Toggle navigation"
      >
        <span className="size-5">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-full">
            {open ? (
              <path d="M6 6l12 12M6 18L18 6" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </span>
      </button>
      {open && (
        <div className="absolute left-0 top-[72px] w-full rounded-3xl border border-slate-800/80 bg-slate-900/95 p-6 text-sm text-slate-200 shadow-2xl md:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((item) => (
              <a key={item.label} href={item.href} className="py-2" onClick={() => setOpen(false)}>
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-6 grid gap-3">
            <button className="rounded-full border border-slate-700 px-4 py-2 text-left text-slate-300">
              Sign in
            </button>
            <Link
              href="#waitlist"
              className="rounded-full bg-gradient-to-r from-indigo-400 via-sky-400 to-emerald-300 px-4 py-2 text-center font-semibold text-slate-900"
              onClick={() => setOpen(false)}
            >
              Join waitlist
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

