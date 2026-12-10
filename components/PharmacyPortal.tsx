"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import type { DrugLicenseInfo } from "@/lib/data/license";
import type { MedicineItem } from "@/lib/data/medicines";
import type { PharmacistProfile } from "@/lib/data/pharmacists";
import { DrugLicensesSection } from "./DrugLicensesSection";
import { Footer } from "./Footer";
import { HeroSection } from "./HeroSection";
import { InventorySection } from "./InventorySection";
import { MedicineDetailsSection } from "./MedicineDetailsSection";
import { Navbar } from "./Navbar";
import { PharmacistProfilesSection } from "./PharmacistProfilesSection";

interface PharmacyPortalProps {
  medicines: MedicineItem[];
  pharmacists: PharmacistProfile[];
  license: DrugLicenseInfo;
}

export function PharmacyPortal({
  medicines,
  pharmacists,
  license,
}: PharmacyPortalProps) {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 480);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <HeroSection
          medicines={medicines}
          pharmacists={pharmacists}
          license={license}
        />

        <InventorySection medicines={medicines} />

        <MedicineDetailsSection medicines={medicines} />

        <PharmacistProfilesSection pharmacists={pharmacists} />

        <DrugLicensesSection license={license} />
      </main>

      <Footer />

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Scroll back to top"
        className={`fixed bottom-6 right-6 z-40 flex h-10 w-10 items-center justify-center rounded-full bg-teal-700 text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-teal-800 ${
          showBackToTop
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </div>
  );
}
