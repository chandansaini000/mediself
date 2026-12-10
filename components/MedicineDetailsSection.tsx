"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Building2,
  ChevronLeft,
  ChevronRight,
  IndianRupee,
  Pill,
  Search,
  X,
} from "lucide-react";
import type { MedicineItem } from "@/lib/data/medicines";

interface MedicineDetailsSectionProps {
  medicines: MedicineItem[];
}

const PAGE_SIZE = 12;

function formatPrice(amount: number): string {
  return `₹${amount.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function formatPriceRange(
  min: number | undefined,
  max: number | undefined
): string {
  if (min === undefined || max === undefined) {
    return "Not available in the stock report";
  }
  if (min === max) return formatPrice(min);
  return `${formatPrice(min)} – ${formatPrice(max)}`;
}

export function MedicineDetailsSection({
  medicines,
}: MedicineDetailsSectionProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [activeMedicine, setActiveMedicine] = useState<MedicineItem | null>(
    null
  );

  const filteredMedicines = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return medicines
      .filter(
        (medicine) =>
          medicine.name.toLowerCase().includes(query) ||
          medicine.manufacturer.toLowerCase().includes(query)
      )
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [medicines, searchQuery]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredMedicines.length / PAGE_SIZE)
  );
  const safePage = Math.min(currentPage, totalPages);
  const visibleMedicines = filteredMedicines.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  useEffect(() => {
    if (!activeMedicine) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveMedicine(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeMedicine]);

  return (
    <section
      id="medicine-details"
      className="scroll-mt-24 border-y border-slate-200/80 bg-white py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-teal-800 ring-1 ring-teal-700/15">
              <Pill className="h-3.5 w-3.5 text-teal-600" />
              Medicine Directory
            </div>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Medicine Details
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              Search the medicine name or company, then open an item to view
              its category, badges, and prices.
            </p>
          </div>

          <label className="relative block w-full sm:max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => {
                setSearchQuery(event.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search medicine or company..."
              aria-label="Search medicines by name or company"
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15"
            />
          </label>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-500">
          <p>
            Showing{" "}
            <span className="font-bold text-slate-900">
              {filteredMedicines.length === 0
                ? 0
                : (safePage - 1) * PAGE_SIZE + 1}
              –
              {Math.min(safePage * PAGE_SIZE, filteredMedicines.length)}
            </span>{" "}
            of{" "}
            <span className="font-bold text-slate-900">
              {filteredMedicines.length}
            </span>{" "}
            medicines
          </p>
          <p className="font-mono text-xs text-teal-800">
            Page {safePage} of {totalPages}
          </p>
        </div>

        {visibleMedicines.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-dashed border-slate-300 px-6 py-14 text-center">
            <p className="text-base font-bold text-slate-900">
              No matching medicines found
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Try a different medicine or company name.
            </p>
          </div>
        ) : (
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {visibleMedicines.map((medicine) => (
              <article
                key={medicine.id}
                className="flex min-w-0 items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-teal-300 hover:shadow-md"
              >
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-bold text-slate-900">
                    {medicine.name}
                  </h3>
                  <p className="mt-1 flex min-w-0 items-center gap-1.5 text-xs text-slate-600">
                    <Building2 className="h-3.5 w-3.5 shrink-0 text-teal-700" />
                    <span className="truncate">{medicine.manufacturer}</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveMedicine(medicine)}
                  className="shrink-0 rounded-lg bg-teal-50 px-3 py-2 text-xs font-bold text-teal-800 transition hover:bg-teal-700 hover:text-white"
                >
                  Details
                </button>
              </article>
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className="mt-6 flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
              disabled={safePage === 1}
              aria-label="Previous medicine page"
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              Previous
            </button>
            <span className="px-2 text-xs font-semibold text-slate-600">
              {safePage} / {totalPages}
            </span>
            <button
              type="button"
              onClick={() =>
                setCurrentPage((page) => Math.min(totalPages, page + 1))
              }
              disabled={safePage === totalPages}
              aria-label="Next medicine page"
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
            >
              Next
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>

      {activeMedicine && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
          onClick={() => setActiveMedicine(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="medicine-detail-title"
            onClick={(event) => event.stopPropagation()}
            className="animate-modal-pop relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
          >
            <div className="bg-teal-800 px-6 py-5 text-white">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-teal-100">
                    Medicine Details
                  </p>
                  <h3
                    id="medicine-detail-title"
                    className="mt-2 text-xl font-bold"
                  >
                    {activeMedicine.name}
                  </h3>
                  <p className="mt-1 text-sm text-teal-100">
                    {activeMedicine.manufacturer}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveMedicine(null)}
                  aria-label="Close medicine details"
                  className="rounded-full bg-white/15 p-2 text-white hover:bg-white/25"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="space-y-5 p-6">
              <section>
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Category &amp; Badges
                </h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-800">
                    {activeMedicine.category}
                  </span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
                    {activeMedicine.stockStatus}
                  </span>
                  <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
                    {activeMedicine.rxRequired ? "Rx Required" : "OTC"}
                  </span>
                </div>
              </section>

<<<<<<< HEAD
              <div className="grid gap-3 sm:grid-cols-2">
=======
              <div className="grid">
>>>>>>> 8b84a043ce0f0c2c0d8fe8c7982b65a0fc282b8d
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    <IndianRupee className="h-3.5 w-3.5" />
                    Purchase Price
                  </p>
                  <p className="mt-2 text-lg font-extrabold text-slate-900">
                    {formatPriceRange(
                      activeMedicine.purchasePriceMin,
                      activeMedicine.purchasePriceMax
                    )}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500">
                    Per unit; range reflects batches in the report
                  </p>
                </div>
<<<<<<< HEAD
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                  <p className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                    <IndianRupee className="h-3.5 w-3.5" />
                    Selling Price
                  </p>
                  <p className="mt-2 text-lg font-extrabold text-teal-900">
                    {formatPriceRange(
                      activeMedicine.priceMin,
                      activeMedicine.priceMax
                    )}
                  </p>
                  <p className="mt-1 text-[11px] text-emerald-800">
                    Per unit; GST {activeMedicine.gstRate}%
                  </p>
                </div>
=======
>>>>>>> 8b84a043ce0f0c2c0d8fe8c7982b65a0fc282b8d
              </div>

              <button
                type="button"
                onClick={() => setActiveMedicine(null)}
                className="w-full rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-teal-800"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
