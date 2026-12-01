"use client";

import {
  BadgeCheck,
  Building2,
  CalendarCheck,
  FileBadge2,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import type { DrugLicenseInfo } from "@/lib/data/license";
import type { MedicineItem } from "@/lib/data/medicines";
import type { PharmacistProfile } from "@/lib/data/pharmacists";
import { CountUp } from "./ui/CountUp";

interface HeroSectionProps {
  medicines: MedicineItem[];
  pharmacists: PharmacistProfile[];
  license: DrugLicenseInfo;
}

export function HeroSection({
  medicines,
  pharmacists,
  license,
}: HeroSectionProps) {
  const inStockCount = medicines.filter(
    (m) => m.stockStatus === "In Stock"
  ).length;
  const onDutyCount = pharmacists.filter(
    (p) => p.availabilityStatus === "On Duty Now"
  ).length;

  return (
    <section
      id="top"
      className="border-b border-slate-200/80 bg-gradient-to-b from-[#f0f7f6] to-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Hospital Overview */}
          <div className="lg:col-span-7 animate-fade-slide-up">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-teal-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-teal-800 shadow-sm">
              <Building2 className="h-3.5 w-3.5 text-teal-700" />
              <span>{license.hospitalLegalName}</span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
              Jigayasa Hospital Pharmacy Inventory &amp; Pharmacist Directory
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              View live medicine availability, company/manufacturer names,
              dosage forms, counter locations, and licensed pharmacist profiles
              with duty schedules. Medicine prices are intentionally omitted for
              clear clinical reference.
            </p>

            {/* Clean Quick Stats */}
            <div className="mt-7 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-transform duration-300 hover:-translate-y-0.5">
                <p className="text-2xl font-extrabold text-teal-800">
                  <CountUp end={medicines.length} />
                </p>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  Total Medicines
                </p>
              </div>
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 shadow-sm transition-transform duration-300 hover:-translate-y-0.5">
                <p className="text-2xl font-extrabold text-emerald-700">
                  <CountUp end={inStockCount} />
                </p>
                <p className="mt-1 text-xs font-medium text-emerald-800">
                  In Stock Now
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-transform duration-300 hover:-translate-y-0.5">
                <p className="text-2xl font-extrabold text-slate-900">
                  <CountUp end={pharmacists.length} />
                </p>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  Pharmacists ({onDutyCount} On Duty)
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-transform duration-300 hover:-translate-y-0.5">
                <p className="text-2xl font-extrabold text-teal-800">24×7</p>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  Emergency Counter
                </p>
              </div>
            </div>

            {/* Clean Section Links */}
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#medicine"
                className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-teal-800"
              >
                View Medicine Inventory
              </a>
              <a
                href="#pharmacist"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-all hover:border-teal-400 hover:text-teal-800"
              >
                Meet Pharmacists
              </a>
            </div>
          </div>

          {/* Right: Drug License Details Card */}
          <div className="lg:col-span-5 animate-fade-slide-up">
            <div className="rounded-2xl border border-teal-900/15 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                    <FileBadge2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-slate-900">
                      Drug License &amp; Pharmacy Registration
                    </h2>
                    <p className="text-xs text-slate-500">
                      {license.pharmacyUnitName}
                    </p>
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-600/20">
                  <BadgeCheck className="h-3.5 w-3.5" />
                  Active
                </span>
              </div>

              <dl className="mt-4 space-y-2.5 text-xs">
                <div className="rounded-xl bg-slate-50 p-3">
                  <dt className="font-semibold text-slate-500">
                    Retail Drug License (Form 20)
                  </dt>
                  <dd className="mt-0.5 font-mono font-semibold text-slate-900">
                    {license.retailLicenseForm20}
                  </dd>
                </div>

                <div className="rounded-xl bg-slate-50 p-3">
                  <dt className="font-semibold text-slate-500">
                    Biologicals &amp; Schedule C/C1 (Form 21)
                  </dt>
                  <dd className="mt-0.5 font-mono font-semibold text-slate-900">
                    {license.retailLicenseForm21}
                  </dd>
                </div>

                <div className="grid gap-2.5 sm:grid-cols-2">
                  <div className="rounded-xl bg-slate-50 p-3">
                    <dt className="font-semibold text-slate-500">
                      Hospital Bulk Store
                    </dt>
                    <dd className="mt-0.5 font-mono text-[11px] font-semibold text-slate-900">
                      {license.hospitalStoreLicense}
                    </dd>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3">
                    <dt className="font-semibold text-slate-500">
                      Schedule H1 &amp; X Permit
                    </dt>
                    <dd className="mt-0.5 font-mono text-[11px] font-semibold text-slate-900">
                      {license.narcoticScheduleXPermit}
                    </dd>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-slate-600">
                  <span className="flex items-center gap-1.5">
                    <CalendarCheck className="h-3.5 w-3.5 text-teal-700" />
                    Valid: <strong className="text-slate-900">{license.validFrom} – {license.validUpto}</strong>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                    Reg: <strong className="font-mono text-slate-900">{license.chiefPharmacistRegNo}</strong>
                  </span>
                </div>

                <div className="flex items-start gap-1.5 border-t border-slate-100 pt-2.5 text-[11px] text-slate-500">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-700" />
                  <span>
                    {license.licensingAuthority} • {license.premisesAddress}
                  </span>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
