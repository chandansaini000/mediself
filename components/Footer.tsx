import Image from "next/image";
import {
  FileBadge2,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { DRUG_LICENSE_DETAILS } from "@/lib/data/license";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="space-y-2">
              <Image
                src="/jigyasa-logo.png"
                alt="Jigyasa Super Speciality Hospital"
                width={185}
                height={50}
                className="h-10 w-auto object-contain"
              />
              <p className="text-xs font-semibold text-teal-700">
                {DRUG_LICENSE_DETAILS.pharmacyEntityName}
              </p>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-500">
              Official pharmacy portal displaying live IPD &amp; OPD medicine
              stock with unit pricing, registered pharmacists, and verified FSDA
              Uttar Pradesh drug &amp; Schedule X licenses.
            </p>
          </div>

          <div className="space-y-2 text-xs text-slate-600">
            <p className="font-bold uppercase tracking-wider text-slate-900">
              Official Drug License &amp; Premises
            </p>
            <p className="flex items-center gap-2">
              <FileBadge2 className="h-4 w-4 shrink-0 text-teal-600" />
              <span className="font-mono">
                Form 20: {DRUG_LICENSE_DETAILS.licenses[0].licenceNo} • Form 21:{" "}
                {DRUG_LICENSE_DETAILS.licenses[1].licenceNo}
              </span>
            </p>
            <p className="flex items-center gap-2">
              <FileBadge2 className="h-4 w-4 shrink-0 text-teal-600" />
              <span className="font-mono">
                Form 20F (Schedule X):{" "}
                {DRUG_LICENSE_DETAILS.licenses[2].licenceNo}
              </span>
            </p>
            <p className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
              <span>{DRUG_LICENSE_DETAILS.premisesAddress}</span>
            </p>
            <p className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>
                Site ID: {DRUG_LICENSE_DETAILS.siteId} • Live Unit Pricing
                Displayed
              </span>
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
                <a href="#drug-licenses" className="hover:text-teal-700">
                  Drug Licenses
                </a>
              </li>
            </ul>
            <a
              href="tel:7900903333"
              className="inline-flex items-center gap-2 pt-2 font-bold text-teal-800 hover:text-teal-900"
            >
              <Phone className="h-4 w-4" />
              7900903333
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-slate-200 pt-5 text-xs text-slate-400 sm:flex-row">
          <p>
            {DRUG_LICENSE_DETAILS.pharmacyEntityName} •{" "}
            {DRUG_LICENSE_DETAILS.constitutionAndAuthorisedPerson}
          </p>
          <p>Verified via {DRUG_LICENSE_DETAILS.statePortal}</p>
        </div>
      </div>
    </footer>
  );
}
