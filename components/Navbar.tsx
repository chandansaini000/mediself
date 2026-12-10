"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, Phone, ShieldCheck, X } from "lucide-react";

const NAV_ITEMS = [
  { id: "medicine", label: "Medicine" },
  { id: "medicine-details", label: "Medicine Detail" },
  { id: "pharmacist", label: "Pharmacist" },
  { id: "drug-licenses", label: "Drug Licenses" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("medicine");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);

      const offsets = NAV_ITEMS.map(({ id }) => {
        const el = document.getElementById(id);
        if (!el) return { id, top: Infinity };
        return { id, top: Math.abs(el.getBoundingClientRect().top - 120) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0] && offsets[0].top < Infinity) {
        setActiveSection(offsets[0].id);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-200/90 bg-white/95 shadow-sm backdrop-blur-md"
          : "border-b border-slate-200/60 bg-white/90 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Hospital Logo + Badges */}
        <a href="#top" className="flex items-center gap-3 focus:outline-none">
          <Image
            src="/jigyasa-logo.png"
            alt="Jigyasa Super Speciality Hospital"
            width={190}
            height={52}
            priority
            className="h-10 w-auto object-contain sm:h-11"
          />
          <div className="hidden items-center gap-1.5 border-l border-slate-200 pl-3 lg:flex">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-600/20">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse-beacon" />
              24×7 Open
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-teal-800 ring-1 ring-teal-700/15">
              <ShieldCheck className="h-3 w-3 text-teal-700" />
              Licensed Pharmacy
            </span>
          </div>
        </a>

        {/* Primary Navigation */}
        <nav className="hidden items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 p-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-teal-700 text-white shadow-sm"
                    : "text-slate-600 hover:bg-white hover:text-teal-800"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <a
          href="tel:7900903333"
          aria-label="Call 7900903333"
          className="hidden h-10 items-center gap-2 rounded-xl border border-teal-200 bg-teal-50 px-3 text-sm font-bold text-teal-800 transition hover:bg-teal-100 md:inline-flex"
        >
          <Phone className="h-4 w-4" />
          <span className="hidden lg:inline">7900903333</span>
        </a>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 md:hidden">
          <a
            href="tel:7900903333"
            aria-label="Call 7900903333"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-teal-200 bg-teal-50 text-teal-800"
          >
            <Phone className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden animate-fade-slide-up">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                  activeSection === item.id
                    ? "bg-teal-700 text-white"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="tel:7900903333"
              className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-teal-800 hover:bg-teal-50"
            >
              <Phone className="h-4 w-4" />
              Call 7900903333
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
