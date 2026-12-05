export interface IndividualDrugLicense {
  formTitle: string;
  ruleReference: string;
  licenceNo: string;
  fileNo: string;
  issueDate: string;
  validityDate: string;
  scope: string;
  categoriesCovered: string;
  signingAuthority: string;
}

export interface DrugLicenseInfo {
  pharmacyEntityName: string;
  constitutionAndAuthorisedPerson: string;
  siteId: string;
  premisesAddress: string;
  licensingAuthority: string;
  statePortal: string;
  pharmacistInChargeName: string;
  pharmacistInChargeMemberId: string;
  pharmacistInChargeQualification: string;
  pharmacistInChargeRegNo: string;
  complianceStatus: string;
  licenses: IndividualDrugLicense[];
}

export const DRUG_LICENSE_DETAILS: DrugLicenseInfo = {
  pharmacyEntityName: "PHARMACY OF JIGYASA HOSPITAL",
  constitutionAndAuthorisedPerson: "Partnership (Chandra Pal Singh)",
  siteId: "UP0014862",
  premisesAddress:
    "Rampur Road Near Gandhi Nagar, Moradabad, District-Moradabad, Uttar Pradesh - 244001",
  licensingAuthority:
    "Food Safety And Drug Administration (FSDA), Moradabad Division, Govt. of Uttar Pradesh",
  statePortal: "www.statedrugs.gov.in",
  pharmacistInChargeName: "Mr. Amit Saxena",
  pharmacistInChargeMemberId: "20256980528",
  pharmacistInChargeQualification: "Registered Pharmacist (D.Pharma)",
  pharmacistInChargeRegNo: "REG/210622/0024059",
  complianceStatus: "Active & Verified • FSDA Govt. of UP",
  licenses: [
    {
      formTitle: "Form 20",
      ruleReference: "See Rule 61(1)",
      licenceNo: "RLF20UP2025001709",
      fileNo: "UP/RL/F19/2025/00480",
      issueDate: "30-Jan-2025",
      validityDate: "29-Jan-2030",
      scope: "Retail Pharmacy (General Allopathic Drugs)",
      categoriesCovered:
        "All Drugs other than those specified in Schedules C, C(1) and X",
      signingAuthority: "Manu Shankar (Licensing Authority)",
    },
    {
      formTitle: "Form 21",
      ruleReference: "See Rule 61(2)",
      licenceNo: "RLF21UP2025001703",
      fileNo: "UP/RL/F19/2025/00480",
      issueDate: "30-Jan-2025",
      validityDate: "29-Jan-2030",
      scope: "Retail Pharmacy (Schedule C & C1 Biologicals)",
      categoriesCovered:
        "Schedule C (All Drugs) & Schedule C(1) (All Drugs) excluding Schedule X",
      signingAuthority: "Manu Shankar (Licensing Authority)",
    },
    {
      formTitle: "Form 20F",
      ruleReference: "See Rule 61(3)",
      licenceNo: "RLF20F2025UP000170",
      fileNo: "UP/RL/F19/2025/37213",
      issueDate: "07-Dec-2025",
      validityDate: "06-Dec-2030",
      scope: "Schedule X / Narcotics & Psychotropic Drugs",
      categoriesCovered: "Schedule X — All Drugs",
      signingAuthority: "Arvind Kumar Gupta (Licensing Authority)",
    },
  ],
};
