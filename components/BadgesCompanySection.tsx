"use client";

import { useMemo } from "react";
import {
  AlertTriangle,
  Award,
  BadgeCheck,
  Building2,
  CheckCircle2,
  FileBadge2,
  ShieldAlert,
  ShieldCheck,
  Snowflake,
  XCircle,
} from "lucide-react";
import type { DrugLicenseInfo } from "@/lib/data/license";
import type { MedicineItem } from "@/lib/data/medicines";
import { Reveal } from "./ui/Reveal";

interface BadgesCompanySectionProps {
  medicines: MedicineItem[];
  license: DrugLicenseInfo;
}

const CLINICAL_BADGES = [
  {
    label: "In Stock",
    desc: "Readily available at designated hospital pharmacy counter",
    style: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
    Icon: CheckCircle2,
  },
  {
    label: "Low Stock",
    desc: "Limited stock available; replenishment request active",
    style: "bg-amber-50 text-amber-700 ring-amber-600/25",
    Icon: AlertTriangle,
  },
  {
    label: "Out of Stock",
    desc: "Temporarily unavailable; restocking ETA listed",
    style: "bg-rose-50 text-rose-700 ring-rose-600/20",
    Icon: XCircle,
  },
  {
    label: "2–8°C Cold Chain",
    desc: "Temperature-controlled storage for insulin & biologics",
    style: "bg-cyan-50 text-cyan-700 ring-cyan-200",
    Icon: Snowflake,
  },
  {
    label: "Rx Required",
    desc: "Dispensed strictly against valid hospital prescription",
    style: "bg-slate-900 text-white ring-slate-900",
    Icon: ShieldCheck,
  },
  {
    label: "Zero-Price Policy",
    desc: "Commercial pricing hidden; clinical availability focus",
    style: "bg-teal-50 text-teal-800 ring-teal-700/20",
    Icon: ShieldAlert,
  },
];

export function BadgesCompanySection({
  medicines,
  license,
}: BadgesCompanySectionProps) {
  const companies = useMemo(() => {
    const map = new Map<
      string,
      { name: string; count: number; categories: Set<string> }
    >();

    for (const med of medicines) {
      const existing = map.get(med.manufacturer);
      if (existing) {
        existing.count += 1;
        existing.categories.add(med.category);
      } else {
        map.set(med.manufacturer, {
          name: med.manufacturer,
          count: 1,
          categories: new Set([med.category]),
        });
      }
    }

    return Array.from(map.values()).sort((a, b) => b.count - a.count);
  }, [medicines]);

  return (
    <section
      id="badges-company"
      className="scroll-mt-24 border-t border-slate-200/80 bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <Reveal>
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-teal-800 ring-1 ring-teal-700/15">
              <Award className="h-3.5 w-3.5 text-teal-700" />
              <span>Badges &amp; Partner Companies</span>
            </div>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Pharmacy Badges, Partner Companies &amp; Drug License
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              Clinical status badges used across Jigayasa Hospital&apos;s
              medicine directory, approved pharmaceutical companies, and
              official drug license records.
            </p>
          </div>
        </Reveal>

        {/* Clinical Badges Grid */}
        <Reveal delay={60}>
          <div className="mt-8">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
              Hospital Pharmacy &amp; Medicine Badges
            </h3>
            <div className="mt-3.5 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {CLINICAL_BADGES.map((badge) => {
                const Icon = badge.Icon;
                return (
                  <div
                    key={badge.label}
                    className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-slate-50/60 p-4 transition-colors hover:border-teal-300 hover:bg-white"
                  >
                    <span
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ring-1 ${badge.style}`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {badge.label}
                    </span>
                    <p className="text-xs leading-relaxed text-slate-600">
                      {badge.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Pharmaceutical Companies / Manufacturers Directory */}
        <Reveal delay={100}>
          <div className="mt-12">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                Pharmaceutical Companies in Inventory ({companies.length}{" "}
                Companies)
              </h3>
              <span className="text-xs font-medium text-slate-500">
                Auto-synced from medicine catalog
              </span>
            </div>

            <div className="mt-4 grid gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {companies.map((comp) => (
                <div
                  key={comp.name}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-300 hover:shadow"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                        <Building2 className="h-4 w-4" />
                      </div>
                      <h4 className="text-sm font-bold text-slate-900">
                        {comp.name}
                      </h4>
                    </div>
                    <span className="shrink-0 rounded-full bg-teal-700/10 px-2 py-0.5 font-mono text-[11px] font-bold text-teal-800">
                      {comp.count} {comp.count === 1 ? "item" : "items"}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1">
                    {Array.from(comp.categories).map((cat) => (
                      <span
                        key={cat}
                        className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Official Drug License & Compliance Banner */}
        <Reveal delay={130}>
          <div className="mt-12 rounded-2xl border border-teal-200 bg-gradient-to-br from-teal-50/70 via-white to-emerald-50/60 p-6 shadow-sm sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-teal-900/10 pb-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-700 text-white">
                  <FileBadge2 className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900 sm:text-xl">
                    Official Drug License &amp; Pharmacy Compliance Details
                  </h3>
                  <p className="text-xs text-slate-600 sm:text-sm">
                    {license.hospitalLegalName} — {license.pharmacyUnitName}
                  </p>
                </div>
              </div>
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-emerald-100 px-3.5 py-1.5 text-xs font-bold text-emerald-800">
                <BadgeCheck className="h-4 w-4 text-emerald-700" />
                {license.complianceStatus}
              </span>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-xl border border-slate-200/80 bg-white p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Retail Drug License (Form 20)
                </p>
                <p className="mt-1 font-mono text-sm font-bold text-slate-900">
                  {license.retailLicenseForm20}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-white p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Schedule C &amp; C1 License (Form 21)
                </p>
                <p className="mt-1 font-mono text-sm font-bold text-slate-900">
                  {license.retailLicenseForm21}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-white p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Hospital Store License (Form 20B / 21B)
                </p>
                <p className="mt-1 font-mono text-sm font-bold text-slate-900">
                  {license.hospitalStoreLicense}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-white p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Schedule H1 &amp; X Permit
                </p>
                <p className="mt-1 font-mono text-sm font-bold text-slate-900">
                  {license.narcoticScheduleXPermit}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-white p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  License Validity &amp; Authority
                </p>
                <p className="mt-1 text-sm font-bold text-slate-900">
                  {license.validFrom} – {license.validUpto}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  {license.licensingAuthority}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-white p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Pharmacist In-Charge
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-slate-900">
                  <ShieldCheck className="h-4 w-4 text-teal-700" />
                  {license.chiefPharmacistInCharge}
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
                  <Building2 className="h-3.5 w-3.5 text-slate-400" />
                  Reg No: {license.chiefPharmacistRegNo}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
