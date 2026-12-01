import { Activity, FileBadge2, MapPin, Phone, ShieldCheck } from "lucide-react";
import { DRUG_LICENSE_DETAILS } from "@/lib/data/license";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-700 text-white">
                <Activity className="h-5 w-5" />
              </div>
              <div>
                <p className="text-base font-bold text-slate-900">
                  Jigayasa Hospital
                </p>
                <p className="text-xs font-medium text-teal-700">
                  Central Pharmacy &amp; Inventory Portal
                </p>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-500">
              Official pharmacy availability showcase displaying medicine stock,
              company names, badges, pharmacist profiles, and drug license
              records (sample dummy data).
            </p>
          </div>

          <div className="space-y-2 text-xs text-slate-600">
            <p className="font-bold uppercase tracking-wider text-slate-900">
              Drug License &amp; Pharmacy Helpdesk
            </p>
            <p className="flex items-center gap-2">
              <FileBadge2 className="h-4 w-4 shrink-0 text-teal-600" />
              <span>{DRUG_LICENSE_DETAILS.retailLicenseForm20}</span>
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-teal-600" />
              <span>{DRUG_LICENSE_DETAILS.premisesAddress}</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-teal-600" />
              <span>OPD Ext. 201 / 24×7 Emergency Ext. 108</span>
            </p>
            <p className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>Medicine Pricing Excluded</span>
            </p>
          </div>

          <div className="space-y-2 text-xs">
            <p className="font-bold uppercase tracking-wider text-slate-900">
              Navigation
            </p>
            <ul className="space-y-1.5 font-semibold text-slate-600">
              <li>
                <a href="#medicine" className="hover:text-teal-700">
                  Medicine
                </a>
              </li>
              <li>
                <a href="#pharmacist" className="hover:text-teal-700">
                  Pharmacist
                </a>
              </li>
              <li>
                <a href="#pharmacist-detail" className="hover:text-teal-700">
                  Pharmacist Detail &amp; Drug License
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-slate-200 pt-5 text-xs text-slate-400 sm:flex-row">
          <p>Jigayasa Hospital Pharmacy • Sample Dummy Inventory</p>
          <p>Ready for Bulk Excel Sheet Update</p>
        </div>
      </div>
    </footer>
  );
}
