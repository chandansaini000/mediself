"use client";

import { useEffect, useState } from "react";
import {
  BadgeCheck,
  Building2,
  FileBadge,
  GraduationCap,
  Hash,
  ShieldCheck,
  UserCheck,
  X,
} from "lucide-react";
import type { PharmacistProfile } from "@/lib/data/pharmacists";
import { Reveal } from "./ui/Reveal";

interface PharmacistProfilesSectionProps {
  pharmacists: PharmacistProfile[];
}

export function PharmacistProfilesSection({
  pharmacists,
}: PharmacistProfilesSectionProps) {
  const [selectedPharmacist, setSelectedPharmacist] =
    useState<PharmacistProfile | null>(null);

  useEffect(() => {
    if (!selectedPharmacist) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedPharmacist(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedPharmacist]);

  return (
    <section
      id="pharmacist"
      className="scroll-mt-24 border-t border-slate-200/80 bg-slate-50/70 py-14 sm:py-16 lg:py-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-teal-800 ring-1 ring-teal-700/15">
                <UserCheck className="h-3.5 w-3.5 text-teal-700" />
                <span>Registered Pharmacy Team ({pharmacists.length})</span>
              </div>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Our Registered Pharmacists
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600">
                Verified pharmacy team at Jigayasa Hospital. Click any
                pharmacist profile card to view their complete registration
                details in a pop-up.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Clean Profile Cards */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pharmacists.map((pharm, idx) => (
            <Reveal key={pharm.id} delay={idx * 50}>
              <article
                role="button"
                tabIndex={0}
                onClick={() => setSelectedPharmacist(pharm)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedPharmacist(pharm);
                  }
                }}
                className="group flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-400 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                {/* Top Avatar Banner */}
                <div className="relative flex items-center justify-between border-b border-slate-100 bg-gradient-to-r from-[#f0f7f6] to-white px-5 py-5">
                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${pharm.avatarColor} text-xl font-extrabold tracking-wide text-white shadow-sm transition-transform duration-300 group-hover:scale-105`}
                  >
                    {pharm.initials}
                  </div>
                  <div className="flex flex-col items-end gap-1.5">
                    <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-[11px] font-bold text-slate-500 ring-1 ring-slate-200">
                      S.No. #{String(pharm.sNo).padStart(2, "0")}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-600/20">
                      <BadgeCheck className="h-3.5 w-3.5" />
                      {pharm.designation}
                    </span>
                  </div>
                </div>

                {/* Details Below */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 transition-colors group-hover:text-teal-700">
                      {pharm.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-bold text-teal-700">
                      {pharm.designation}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Department: {pharm.department}
                    </p>

                    <div className="mt-3.5 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                        <GraduationCap className="h-3.5 w-3.5 text-teal-600" />
                        {pharm.qualification}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 border-t border-slate-100 pt-3 text-[11px] font-bold text-teal-700 opacity-85 transition-opacity group-hover:opacity-100">
                    Click to view registration details →
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Pharmacist Detail Pop-Up Modal */}
      {selectedPharmacist && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm"
          onClick={() => setSelectedPharmacist(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-pop relative w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
          >
            {/* Modal Header */}
            <div className="relative flex items-center gap-4 bg-gradient-to-r from-teal-800 via-teal-700 to-emerald-700 p-6 text-white">
              <div
                className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/30 bg-gradient-to-br ${selectedPharmacist.avatarColor} text-xl font-extrabold text-white shadow-md`}
              >
                {selectedPharmacist.initials}
              </div>

              <div className="min-w-0 flex-1 pr-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold">
                    S.No. #{String(selectedPharmacist.sNo).padStart(2, "0")}
                  </span>
                  <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-100">
                    {selectedPharmacist.designation}
                  </span>
                </div>
                <h3 className="mt-2 text-2xl font-extrabold tracking-tight">
                  {selectedPharmacist.name}
                </h3>
                <p className="text-xs font-medium text-teal-100 sm:text-sm">
                  {selectedPharmacist.department} Department • Jigayasa Hospital
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedPharmacist(null)}
                aria-label="Close pharmacist details"
                className="absolute right-4 top-4 rounded-full bg-white/15 p-2 text-white transition-colors hover:bg-white/25"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Body — Real Official Fields Only */}
            <div className="space-y-4 p-6">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-slate-50 p-3.5">
                  <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase text-slate-400">
                    <Hash className="h-3.5 w-3.5 text-teal-600" />
                    Serial Number
                  </p>
                  <p className="mt-1 font-mono text-sm font-bold text-slate-900">
                    #{String(selectedPharmacist.sNo).padStart(2, "0")}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-3.5">
                  <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase text-slate-400">
                    <ShieldCheck className="h-3.5 w-3.5 text-teal-600" />
                    Designation
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-900">
                    {selectedPharmacist.designation}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-3.5">
                  <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase text-slate-400">
                    <Building2 className="h-3.5 w-3.5 text-teal-600" />
                    Department
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-900">
                    {selectedPharmacist.department}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-3.5">
                  <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase text-slate-400">
                    <GraduationCap className="h-3.5 w-3.5 text-teal-600" />
                    Qualification
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-900">
                    {selectedPharmacist.qualification}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-4">
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-teal-700">
                  <FileBadge className="h-3.5 w-3.5" />
                  Official Registration Number (REG.No.)
                </p>
                <p className="mt-1 font-mono text-base font-extrabold text-teal-900">
                  {selectedPharmacist.registrationNo}
                </p>
              </div>

              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={() => setSelectedPharmacist(null)}
                  className="rounded-xl bg-teal-700 px-5 py-2 text-xs font-bold text-white transition-colors hover:bg-teal-800"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
