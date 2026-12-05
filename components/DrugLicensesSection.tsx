"use client";

import {
  BadgeCheck,
  CalendarCheck,
  FileBadge2,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import type { DrugLicenseInfo } from "@/lib/data/license";
import { Reveal } from "./ui/Reveal";

interface DrugLicensesSectionProps {
  license: DrugLicenseInfo;
}

export function DrugLicensesSection({ license }: DrugLicensesSectionProps) {
  return (
    <section
      id="drug-licenses"
      className="scroll-mt-24 border-t border-slate-200/80 bg-white py-14 sm:py-16 lg:py-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-2xl border border-teal-200 bg-gradient-to-br from-teal-50/70 via-white to-emerald-50/60 p-6 shadow-sm sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-teal-900/10 pb-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-700 text-white">
                  <FileBadge2 className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900 sm:text-xl">
                    Official Retail Pharmacy &amp; Schedule X (Narcotics) Drug
                    Licenses
                  </h2>
                  <p className="text-xs text-slate-600 sm:text-sm">
                    {license.pharmacyEntityName} • Site ID:{" "}
                    <span className="font-mono font-bold text-slate-800">
                      {license.siteId}
                    </span>{" "}
                    • {license.constitutionAndAuthorisedPerson}
                  </p>
                </div>
              </div>
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-emerald-100 px-3.5 py-1.5 text-xs font-bold text-emerald-800">
                <BadgeCheck className="h-4 w-4 text-emerald-700" />
                {license.complianceStatus}
              </span>
            </div>

            {/* Individual License Cards: Form 20, Form 21, Form 20F */}
            <div className="mt-6 grid gap-4 lg:grid-cols-3">
              {license.licenses.map((lic) => (
                <div
                  key={lic.licenceNo}
                  className="flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-5 shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-teal-700 px-3 py-0.5 text-xs font-bold text-white">
                        {lic.formTitle}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-slate-500">
                        {lic.ruleReference}
                      </span>
                    </div>

                    <p className="mt-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Licence Number
                    </p>
                    <p className="mt-0.5 font-mono text-base font-extrabold text-slate-900">
                      {lic.licenceNo}
                    </p>

                    <p className="mt-2.5 text-xs font-bold text-teal-800">
                      {lic.scope}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {lic.categoriesCovered}
                    </p>
                  </div>

                  <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-[11px] text-slate-600">
                    <div className="flex items-center justify-between">
                      <span>File No.:</span>
                      <span className="font-mono font-semibold text-slate-800">
                        {lic.fileNo}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1">
                        <CalendarCheck className="h-3.5 w-3.5 text-emerald-600" />
                        Issue – Valid Till:
                      </span>
                      <span className="font-mono font-bold text-slate-900">
                        {lic.issueDate} – {lic.validityDate}
                      </span>
                    </div>
                    <p className="pt-0.5 text-[10px] text-slate-400">
                      Signed by: {lic.signingAuthority}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Common Authority, Address & Qualified Pharmacist In-Charge */}
            <div className="mt-5 grid gap-4 rounded-xl border border-slate-200/80 bg-white p-4 sm:grid-cols-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Pharmacist In-Charge (Form 20 &amp; 21)
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-slate-900">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-teal-700" />
                  {license.pharmacistInChargeName}
                </p>
                <p className="mt-0.5 font-mono text-xs text-slate-600">
                  {license.pharmacistInChargeQualification} • Member ID:{" "}
                  {license.pharmacistInChargeMemberId}
                </p>
                <p className="font-mono text-xs text-teal-800">
                  Reg. No.: {license.pharmacistInChargeRegNo}
                </p>
              </div>

              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Licensed Premises Address
                </p>
                <p className="mt-1 flex items-start gap-1.5 text-xs leading-relaxed text-slate-700">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-700" />
                  <span>{license.premisesAddress}</span>
                </p>
              </div>

              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Licensing Authority
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">
                  {license.licensingAuthority}
                </p>
                <p className="mt-1 font-mono text-[11px] text-teal-700">
                  Verified Portal: {license.statePortal}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
