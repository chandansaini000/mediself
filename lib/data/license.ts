export interface DrugLicenseInfo {
  hospitalLegalName: string;
  pharmacyUnitName: string;
  retailLicenseForm20: string;
  retailLicenseForm21: string;
  hospitalStoreLicense: string;
  narcoticScheduleXPermit: string;
  licensingAuthority: string;
  validFrom: string;
  validUpto: string;
  chiefPharmacistInCharge: string;
  chiefPharmacistRegNo: string;
  premisesAddress: string;
  complianceStatus: string;
}

export const DRUG_LICENSE_DETAILS: DrugLicenseInfo = {
  hospitalLegalName: "Jigayasa Multispeciality Hospital & Research Centre",
  pharmacyUnitName: "Jigayasa Hospital Central Pharmacy & Dispensary",
  retailLicenseForm20: "DL-UP-20/2024/11842 (Form 20 — Allopathic Retail)",
  retailLicenseForm21: "DL-UP-21/2024/11843 (Form 21 — Schedule C & C1)",
  hospitalStoreLicense: "DL-UP-20B/21B/2024/09412 (IPD & ICU Bulk Store)",
  narcoticScheduleXPermit: "NDPS-HOSP-2025/0419 (Schedule H1 & X Verified)",
  licensingAuthority: "Food Safety & Drug Administration (FSDA), State Licensing Authority",
  validFrom: "01 Apr 2024",
  validUpto: "31 Mar 2029",
  chiefPharmacistInCharge: "Dr. Arvind Kumar Sharma (Pharm.D, M.Pharm)",
  chiefPharmacistRegNo: "RPh-UP-48291",
  premisesAddress: "Ground Floor OPD Block & 24×7 Emergency Wing, Jigayasa Hospital Campus",
  complianceStatus: "Active & Verified • Zero-Expiry & 2–8°C Cold Chain Compliant",
};
