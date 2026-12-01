"use client";

import Image from "next/image";
import {
  BadgeCheck,
  Building2,
  CalendarDays,
  Clock,
  FileBadge2,
  Globe2,
  MapPin,
  PhoneCall,
  ShieldCheck,
} from "lucide-react";
import type { DrugLicenseInfo } from "@/lib/data/license";
import type {
  AvailabilityStatus,
  PharmacistProfile,
} from "@/lib/data/pharmacists";
import { Reveal } from "./ui/Reveal";

interface PharmacistDetailSectionProps {
  pharmacists: PharmacistProfile[];
  license: DrugLicenseInfo;
}

const STATUS_BADGE: Record<AvailabilityStatus, string> = {
  "On Duty Now": "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  "Evening Shift": "bg-amber-50 text-amber-700 ring-amber-600/20",
  "Night Shift": "bg-indigo-50 text-indigo-700 ring-indigo-600/20",
  "On Break": "bg-slate-100 text-slate-700 ring-slate-400/30",
};

export function PharmacistDetailSection({
  pharmacists,
  license,
}: PharmacistDetailSectionProps) {
  return (
    <section
      id="pharmacist-detail"
      className="scroll-mt-24 border-t border-slate-200/80 bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-teal-800 ring-1 ring-teal-700/15">
              <CalendarDays className="h-3.5 w-3.5 text-teal-700" />
              <span>Complete Duty Roster &amp; Credentials</span>
            </div>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Pharmacist Detail, Weekly Availability &amp; Drug License
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              Complete 7-day shift schedule, registration numbers, languages
              spoken, counter extensions, and official hospital drug license
              records.
            </p>
          </div>
        </Reveal>

        {/* Complete Pharmacist Detail Rows */}
        <div className="mt-8 space-y-4">
          {pharmacists.map((pharm, idx) => (
            <Reveal key={pharm.id} delay={idx * 55}>
              <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-5 shadow-sm transition-all duration-200 hover:border-teal-300 hover:bg-white">
                <div className="grid items-center gap-6 lg:grid-cols-12">
                  {/* Profile Summary */}
                  <div className="flex items-center gap-4 lg:col-span-4">
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-white">
                      <Image
                        src={pharm.photoUrl}
                        alt={pharm.name}
                        fill
                        sizes="64px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="truncate text-base font-bold text-slate-900">
                          {pharm.name}
                        </h3>
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-bold ring-1 ${STATUS_BADGE[pharm.availabilityStatus]}`}
                        >
                          {pharm.availabilityStatus}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-teal-700">
                        {pharm.role} • {pharm.department}
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-slate-500">
                        Reg: {pharm.registrationNo} • {pharm.prescriptionsVerified}
                      </p>
                    </div>
                  </div>

                  {/* Desk, Timing & Languages */}
                  <div className="grid gap-2 text-xs text-slate-600 sm:grid-cols-2 lg:col-span-4">
                    <div className="flex items-center gap-2">
                      <Clock className="h-3.5 w-3.5 shrink-0 text-teal-600" />
                      <span>{pharm.shiftTiming}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <PhoneCall className="h-3.5 w-3.5 shrink-0 text-teal-600" />
                      <span className="font-mono font-bold text-slate-800">
                        {pharm.extension}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-teal-600" />
                      <span className="truncate">{pharm.counterDesk}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Globe2 className="h-3.5 w-3.5 shrink-0 text-teal-600" />
                      <span>{pharm.languages.join(", ")}</span>
                    </div>
                  </div>

                  {/* 7-Day Schedule Matrix */}
                  <div className="lg:col-span-4">
                    <div className="grid grid-cols-7 gap-1 text-center">
                      {pharm.weeklySchedule.map((slot) => (
                        <div
                          key={slot.day}
                          className={`rounded-lg px-1 py-1.5 text-[10px] ${
                            slot.active
                              ? "bg-emerald-50 font-bold text-emerald-800 ring-1 ring-emerald-500/20"
                              : "bg-slate-100 font-medium text-slate-400"
                          }`}
                        >
                          <div className="uppercase">{slot.day}</div>
                          <div className="mt-0.5 truncate text-[9px]">
                            {slot.shift}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Dedicated Drug License & Compliance Banner */}
        <Reveal delay={100}>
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
