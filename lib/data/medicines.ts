import rawMedicines from "./medicines.json";
import rawPurchasePrices from "./medicine-purchase-prices.json";

export type MedicineCategory =
  | "General Medicine"
  | "Surgicals & Consumables"
  | "Vitamins & Nutrition"
  | "Cardiac & Critical Care"
  | "Antibiotics & Anti-Infectives"
  | "Dermatology & Eye/Ear"
  | "Gastrointestinal"
  | "Respiratory & Allergy"
  | "Pain & Fever"
  | "Diabetes & Endocrine"
  | "Neuro & Psychiatry"
  | "IV Fluids & Emergency";

export type DosageForm =
  | "Tablet"
  | "Capsule"
  | "Tablet / Capsule"
  | "Syrup & Liquid"
  | "Injection"
  | "IV Infusion"
  | "Drops"
  | "Inhaler / Spray"
  | "Ointment & Gel"
  | "Powder / Sachet"
  | "Surgical / Device";

export type StockStatus = "In Stock" | "Low Stock" | "Out of Stock";

export type PharmacyCounter = "IPD" | "OPD";

export type StorageType =
  | "Room Temp (15–25°C)"
  | "Cool & Dry (<25°C)"
  | "Cold Chain (2–8°C)";

export interface MedicineItem {
  id: string;
  name: string;
  genericName: string;
  category: MedicineCategory;
  dosageForm: DosageForm;
  strength: string;
  manufacturer: string;
  stockStatus: StockStatus;
  availableUnits: number;
  ipdUnits: number;
  opdUnits: number;
  maxCapacity: number;
  unitLabel: string;
  packing: string;
  counterLocation: string;
  counters: PharmacyCounter[];
  batchNumber: string;
  expiryDate: string;
  rxRequired: boolean;
  storage: StorageType;
  indication: string;
  saleRate: number;
  priceMin: number;
  priceMax: number;
  purchasePriceMin?: number;
  purchasePriceMax?: number;
  gstRate: number;
  hsnCode: string;
}

export const MEDICINE_CATEGORIES: MedicineCategory[] = [
  "General Medicine",
  "Antibiotics & Anti-Infectives",
  "Cardiac & Critical Care",
  "Diabetes & Endocrine",
  "Pain & Fever",
  "Gastrointestinal",
  "Respiratory & Allergy",
  "Vitamins & Nutrition",
  "Dermatology & Eye/Ear",
  "Neuro & Psychiatry",
  "IV Fluids & Emergency",
  "Surgicals & Consumables",
];

type RawMedicineRecord = Omit<
  MedicineItem,
  | "maxCapacity"
  | "unitLabel"
  | "counterLocation"
  | "indication"
  | "purchasePriceMin"
  | "purchasePriceMax"
>;

const purchasePrices = rawPurchasePrices as Record<
  string,
  { min: number; max: number }
>;

function formatCounterLocation(counters: PharmacyCounter[]): string {
  if (counters.includes("IPD") && counters.includes("OPD")) {
    return "IPD & OPD Pharmacy";
  }
  if (counters.includes("IPD")) {
    return "Jigyasa IPD Pharmacy";
  }
  return "Jigyasa OPD Pharmacy";
}

/**
 * Real Inventory Dataset for Jigayasa Hospital Pharmacy (IPD + OPD Closing Stock).
 * Imported from GS_Ph_Stock_Related_Rpt_(1).xlsx with unit Sale Rates (₹) and GST metadata.
 */
export const MEDICINES_DATA: MedicineItem[] = (
  rawMedicines as RawMedicineRecord[]
).map((item) => ({
  ...item,
  purchasePriceMin: purchasePrices[item.id]?.min,
  purchasePriceMax: purchasePrices[item.id]?.max,
  maxCapacity:
    item.availableUnits > 0
      ? Math.max(50, Math.ceil(item.availableUnits / 50) * 50)
      : 100,
  unitLabel: "Units",
  counterLocation: formatCounterLocation(item.counters),
  indication: `${item.genericName} • ${item.category} (HSN ${item.hsnCode})`,
}));
