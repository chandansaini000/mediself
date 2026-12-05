"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileSpreadsheet,
  LayoutGrid,
  MapPin,
  PackageCheck,
  Pill,
  ShieldAlert,
  Snowflake,
  TableProperties,
  Thermometer,
  X,
  XCircle,
} from "lucide-react";
import type { MedicineItem, StockStatus } from "@/lib/data/medicines";
import { Reveal } from "./ui/Reveal";

interface InventorySectionProps {
  medicines: MedicineItem[];
}

const PAGE_SIZE = 20;

const STOCK_BADGE_MAP: Record<
  StockStatus,
  {
    bg: string;
    text: string;
    ring: string;
    dot: string;
    bar: string;
    Icon: typeof CheckCircle2;
  }
> = {
  "In Stock": {
    bg: "bg-emerald-50",
    text: "text-emerald-700",
    ring: "ring-emerald-600/20",
    dot: "bg-emerald-500",
    bar: "bg-emerald-500",
    Icon: CheckCircle2,
  },
  "Low Stock": {
    bg: "bg-amber-50",
    text: "text-amber-700",
    ring: "ring-amber-600/25",
    dot: "bg-amber-500",
    bar: "bg-amber-500",
    Icon: AlertTriangle,
  },
  "Out of Stock": {
    bg: "bg-rose-50",
    text: "text-rose-700",
    ring: "ring-rose-600/20",
    dot: "bg-rose-500",
    bar: "bg-rose-400",
    Icon: XCircle,
  },
};

export function InventorySection({ medicines }: InventorySectionProps) {
  const [viewMode, setViewMode] = useState<"table" | "grid">("table");
  const [currentPage, setCurrentPage] = useState(1);
  const [activeMedicine, setActiveMedicine] = useState<MedicineItem | null>(
    null
  );

  const totalPages = Math.max(1, Math.ceil(medicines.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const paginatedMedicines = medicines.slice(startIndex, startIndex + PAGE_SIZE);

  const goToPage = (page: number) => {
    const next = Math.max(1, Math.min(page, totalPages));
    setCurrentPage(next);
    const el = document.getElementById("medicine");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="medicine" className="scroll-mt-24 py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-teal-800 ring-1 ring-teal-700/15">
                <PackageCheck className="h-3.5 w-3.5 text-teal-600" />
                <span>Medicine Inventory ({medicines.length} Items)</span>
              </div>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Hospital Medicine Stock &amp; Company Directory
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600">
                Showing {PAGE_SIZE} medicines per page with category badges,
                company/manufacturer names, stock status, and storage details.
                Click any row or card for batch details.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/80 px-3.5 py-2 text-xs font-semibold text-emerald-800">
                <ShieldAlert className="h-4 w-4 text-emerald-600" />
                <span>No Price Policy • Clinical Info Only</span>
              </div>

              <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
                <button
                  type="button"
                  onClick={() => setViewMode("table")}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                    viewMode === "table"
                      ? "bg-teal-700 text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <TableProperties className="h-3.5 w-3.5" />
                  <span>Table</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                    viewMode === "grid"
                      ? "bg-teal-700 text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  <span>Cards</span>
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Range & Page Status */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-500">
          <p>
            Showing{" "}
            <span className="font-bold text-slate-900">
              {startIndex + 1}–{startIndex + paginatedMedicines.length}
            </span>{" "}
            of <span className="font-bold text-slate-900">{medicines.length}</span>{" "}
            medicines (20 per page)
          </p>
          <p className="font-mono text-xs text-teal-800">
            Page {safePage} of {totalPages}
          </p>
        </div>

        {/* Table View (Default) or Cards View — Paginated 20-20 */}
        {viewMode === "table" ? (
          <div
            key={`table-page-${safePage}`}
            className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm animate-fade-slide-up"
          >
            <div className="overflow-x-auto">
              <table className="w-full min-w-[880px] text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-4 py-3.5 text-center">#</th>
                    <th className="px-4 py-3.5">Medicine &amp; Salt</th>
                    <th className="px-4 py-3.5">Company Name</th>
                    <th className="px-4 py-3.5">Category &amp; Badges</th>
                    <th className="px-4 py-3.5">Form &amp; Strength</th>
                    <th className="px-4 py-3.5">Stock Status &amp; Qty</th>
                    <th className="px-5 py-3.5">Counter &amp; Expiry</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {paginatedMedicines.map((med, idx) => {
                    const badge = STOCK_BADGE_MAP[med.stockStatus];
                    return (
                      <tr
                        key={med.id}
                        onClick={() => setActiveMedicine(med)}
                        className="cursor-pointer transition-colors hover:bg-teal-50/40"
                      >
                        <td className="px-4 py-3.5 text-center font-mono text-xs text-slate-400">
                          {startIndex + idx + 1}
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="font-bold text-slate-900">
                            {med.name}
                          </span>
                          <p className="mt-0.5 text-xs text-slate-500">
                            {med.genericName}
                          </p>
                        </td>
                        <td className="px-4 py-3.5 text-xs font-semibold text-slate-700">
                          {med.manufacturer}
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-bold text-teal-800">
                              {med.category}
                            </span>
                            <span
                              className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                                med.rxRequired
                                  ? "bg-slate-900 text-white"
                                  : "bg-slate-100 text-slate-600"
                              }`}
                            >
                              {med.rxRequired ? "Rx" : "OTC"}
                            </span>
                            {med.storage === "Cold Chain (2–8°C)" && (
                              <span className="inline-flex items-center gap-0.5 rounded-full bg-cyan-50 px-2 py-0.5 text-[10px] font-bold text-cyan-700">
                                <Snowflake className="h-3 w-3" />
                                2–8°C
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3.5 text-xs text-slate-700">
                          <span className="font-semibold">{med.dosageForm}</span>
                          <span className="block text-[11px] text-slate-500">
                            {med.strength}
                          </span>
                        </td>
                        <td className="px-4 py-3.5">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold ring-1 ${badge.bg} ${badge.text} ${badge.ring}`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${badge.dot}`}
                            />
                            {med.stockStatus}
                          </span>
                          <p className="mt-1 font-mono text-[11px] text-slate-600">
                            {med.availableUnits} {med.unitLabel}
                          </p>
                        </td>
                        <td className="px-5 py-3.5 text-xs text-slate-600">
                          <span className="block">{med.counterLocation}</span>
                          <span className="font-mono text-[11px] text-slate-400">
                            Exp: {med.expiryDate}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div
            key={`grid-page-${safePage}`}
            className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 animate-fade-slide-up"
          >
            {paginatedMedicines.map((med) => {
              const badge = STOCK_BADGE_MAP[med.stockStatus];
              const StatusIcon = badge.Icon;
              const pct = Math.min(
                100,
                Math.round((med.availableUnits / med.maxCapacity) * 100)
              );

              return (
                <article
                  key={med.id}
                  onClick={() => setActiveMedicine(med)}
                  className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-300 hover:shadow-md"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-bold text-teal-800 ring-1 ring-teal-700/10">
                        {med.category}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {med.storage === "Cold Chain (2–8°C)" && (
                          <span
                            title="Cold Chain 2–8°C"
                            className="inline-flex items-center gap-1 rounded-full bg-cyan-50 px-2 py-0.5 text-[10px] font-bold text-cyan-700 ring-1 ring-cyan-200"
                          >
                            <Snowflake className="h-3 w-3" />
                            2–8°C
                          </span>
                        )}
                        <span
                          className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${
                            med.rxRequired
                              ? "bg-slate-900 text-white"
                              : "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {med.rxRequired ? "Rx" : "OTC"}
                        </span>
                      </div>
                    </div>

                    <div className="mt-3.5">
                      <h3 className="text-base font-bold text-slate-900 transition-colors group-hover:text-teal-700">
                        {med.name}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs text-slate-500">
                        {med.genericName}
                      </p>
                    </div>

                    <div className="mt-3 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                        <Building2 className="h-3.5 w-3.5 shrink-0 text-teal-600" />
                        <span className="truncate">{med.manufacturer}</span>
                      </div>
                      <div className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                        <Pill className="h-3 w-3 text-teal-600" />
                        {med.dosageForm} • {med.strength}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 border-t border-slate-100 pt-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ring-1 ${badge.bg} ${badge.text} ${badge.ring}`}
                      >
                        <StatusIcon className="h-3 w-3" />
                        {med.stockStatus}
                      </span>
                      <span className="font-mono text-xs font-semibold text-slate-700">
                        {med.availableUnits > 0
                          ? `${med.availableUnits} ${med.unitLabel}`
                          : "Restocking"}
                      </span>
                    </div>

                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${badge.bar}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>

                    <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-500">
                      <span className="flex items-center gap-1 truncate pr-2">
                        <MapPin className="h-3 w-3 shrink-0 text-teal-600" />
                        <span className="truncate">{med.counterLocation}</span>
                      </span>
                      <span className="shrink-0 font-mono text-[10px] text-slate-400">
                        {med.expiryDate}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Pagination Controls (20-20 per page) */}
        <div className="mt-6 flex flex-col items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 sm:flex-row">
          <p className="text-xs font-medium text-slate-600">
            Showing {startIndex + 1}–{startIndex + paginatedMedicines.length} of{" "}
            {medicines.length} medicines ({PAGE_SIZE} per page)
          </p>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => goToPage(safePage - 1)}
              disabled={safePage === 1}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span>Prev</span>
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map(
              (pageNum) => (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => goToPage(pageNum)}
                  className={`h-8 min-w-[2rem] rounded-xl px-2.5 text-xs font-bold transition-all ${
                    pageNum === safePage
                      ? "bg-teal-700 text-white shadow-sm"
                      : "border border-slate-200 bg-white text-slate-700 hover:bg-teal-50 hover:text-teal-800"
                  }`}
                >
                  {pageNum}
                </button>
              )
            )}

            <button
              type="button"
              onClick={() => goToPage(safePage + 1)}
              disabled={safePage === totalPages}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <span>Next</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Excel Bulk Sync Note */}
        <Reveal delay={80}>
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-teal-200/80 bg-teal-50/50 p-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-700 text-white">
                <FileSpreadsheet className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Bulk Excel Sheet Integration Ready (Dummy Sample Data)
                </h3>
                <p className="mt-0.5 text-xs text-slate-600">
                  Currently paginated 20-20 across {medicines.length} sample
                  medicines with company names and stock badges. Ready to update
                  directly from your Excel sheet without showing any prices.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Medicine Detail Modal */}
      {activeMedicine && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
          onClick={() => setActiveMedicine(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-pop relative w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
          >
            <div className="bg-teal-800 px-6 py-5 text-white">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold">
                      {activeMedicine.id}
                    </span>
                    <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-100">
                      {activeMedicine.category}
                    </span>
                    <span className="rounded-full bg-slate-900/40 px-2.5 py-0.5 font-mono text-[11px] font-bold">
                      {activeMedicine.rxRequired ? "Rx Required" : "OTC"}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-2xl font-bold">
                    {activeMedicine.name}
                  </h3>
                  <p className="mt-1 text-xs text-teal-100 sm:text-sm">
                    {activeMedicine.genericName}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveMedicine(null)}
                  aria-label="Close details"
                  className="rounded-full bg-white/15 p-2 text-white hover:bg-white/25"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="space-y-4 p-6">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-slate-50 p-3.5">
                  <p className="text-[11px] font-bold uppercase text-slate-400">
                    Company / Manufacturer
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-900">
                    {activeMedicine.manufacturer}
                  </p>
                </div>
                <div className="rounded-xl bg-slate-50 p-3.5">
                  <p className="text-[11px] font-bold uppercase text-slate-400">
                    Form &amp; Strength
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-900">
                    {activeMedicine.dosageForm} • {activeMedicine.strength}
                  </p>
                </div>
                <div className="rounded-xl bg-slate-50 p-3.5">
                  <p className="text-[11px] font-bold uppercase text-slate-400">
                    Stock Availability
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-900">
                    {activeMedicine.stockStatus} (
                    {activeMedicine.availableUnits} {activeMedicine.unitLabel})
                  </p>
                </div>
                <div className="rounded-xl bg-slate-50 p-3.5">
                  <p className="text-[11px] font-bold uppercase text-slate-400">
                    Storage &amp; Location
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-slate-900">
                    <Thermometer className="h-4 w-4 shrink-0 text-cyan-600" />
                    {activeMedicine.storage}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 p-4">
                <p className="text-[11px] font-bold uppercase text-slate-400">
                  Clinical Use &amp; Counter
                </p>
                <p className="mt-1 text-sm text-slate-700">
                  {activeMedicine.indication}
                </p>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
                  <span>{activeMedicine.counterLocation}</span>
                  <span className="font-mono">
                    Batch {activeMedicine.batchNumber} • Exp{" "}
                    {activeMedicine.expiryDate}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-xl bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
                <span>Medicine pricing is hidden per Jigayasa Hospital policy.</span>
                <button
                  type="button"
                  onClick={() => setActiveMedicine(null)}
                  className="ml-3 shrink-0 rounded-lg bg-teal-700 px-3.5 py-1.5 font-bold text-white hover:bg-teal-800"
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
