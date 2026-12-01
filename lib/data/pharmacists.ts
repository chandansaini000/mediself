export type AvailabilityStatus =
  | "On Duty Now"
  | "Evening Shift"
  | "Night Shift"
  | "On Break";

export interface WeeklyShift {
  day: string;
  shift: string;
  active: boolean;
}

export interface PharmacistProfile {
  id: string;
  name: string;
  role: string;
  department: string;
  qualification: string;
  registrationNo: string;
  experienceYears: number;
  languages: string[];
  photoUrl: string;
  initials: string;
  availabilityStatus: AvailabilityStatus;
  shiftTiming: string;
  workingDays: string;
  counterDesk: string;
  extension: string;
  specialties: string[];
  bio: string;
  prescriptionsVerified: string;
  weeklySchedule: WeeklyShift[];
}

export const PHARMACISTS_DATA: PharmacistProfile[] = [
  {
    id: "PHARM-01",
    name: "Dr. Arvind Kumar Sharma",
    role: "Chief Clinical Pharmacist",
    department: "ICU & Critical Care Pharmacy",
    qualification: "Pharm.D, M.Pharm (Clinical Pharmacy)",
    registrationNo: "RPh-UP-48291",
    experienceYears: 14,
    languages: ["Hindi", "English"],
    photoUrl: "/pharmacists/arvind-sharma.jpg",
    initials: "AS",
    availabilityStatus: "On Duty Now",
    shiftTiming: "08:00 AM – 04:00 PM",
    workingDays: "Mon – Sat",
    counterDesk: "Central ICU & Main OPD Desk #1",
    extension: "Ext. 201",
    specialties: [
      "ICU Drug Interactions",
      "Antibiotic Stewardship",
      "Cold-Chain Insulin Audit",
    ],
    bio: "Leads inpatient & ICU prescription audits, drug-compatibility checks, and hospital drug license compliance at Jigayasa Hospital.",
    prescriptionsVerified: "28,400+ Verified",
    weeklySchedule: [
      { day: "Mon", shift: "8AM–4PM", active: true },
      { day: "Tue", shift: "8AM–4PM", active: true },
      { day: "Wed", shift: "8AM–4PM", active: true },
      { day: "Thu", shift: "8AM–4PM", active: true },
      { day: "Fri", shift: "8AM–4PM", active: true },
      { day: "Sat", shift: "8AM–2PM", active: true },
      { day: "Sun", shift: "On-Call", active: false },
    ],
  },
  {
    id: "PHARM-02",
    name: "Priya Nair, M.Pharm",
    role: "Senior Dispensing Pharmacist",
    department: "OPD General & Chronic Care",
    qualification: "M.Pharm (Pharmacology), B.Pharm",
    registrationNo: "RPh-UP-53108",
    experienceYears: 9,
    languages: ["Hindi", "English", "Malayalam"],
    photoUrl: "/pharmacists/priya-nair.jpg",
    initials: "PN",
    availabilityStatus: "On Duty Now",
    shiftTiming: "09:00 AM – 05:00 PM",
    workingDays: "Mon – Sat",
    counterDesk: "Ground Floor OPD Express Counter #2",
    extension: "Ext. 204",
    specialties: [
      "Diabetes & Thyroid Counseling",
      "Inhaler Technique Guidance",
      "Chronic Refill Tracking",
    ],
    bio: "Specializes in outpatient chronic care dispensing, inhaler priming demonstrations, and insulin cold-storage guidance.",
    prescriptionsVerified: "19,750+ Verified",
    weeklySchedule: [
      { day: "Mon", shift: "9AM–5PM", active: true },
      { day: "Tue", shift: "9AM–5PM", active: true },
      { day: "Wed", shift: "9AM–5PM", active: true },
      { day: "Thu", shift: "9AM–5PM", active: true },
      { day: "Fri", shift: "9AM–5PM", active: true },
      { day: "Sat", shift: "9AM–3PM", active: true },
      { day: "Sun", shift: "Off", active: false },
    ],
  },
  {
    id: "PHARM-03",
    name: "Saurabh Mishra, B.Pharm",
    role: "Pediatric & Maternal Pharmacist",
    department: "Pediatrics & Gynecology Wing",
    qualification: "B.Pharm (Hons.), Certified Pediatric Care",
    registrationNo: "RPh-UP-61042",
    experienceYears: 7,
    languages: ["Hindi", "English"],
    photoUrl: "/pharmacists/saurabh-mishra.jpg",
    initials: "SM",
    availabilityStatus: "On Duty Now",
    shiftTiming: "08:30 AM – 04:30 PM",
    workingDays: "Tue – Sun",
    counterDesk: "Pediatrics & Maternity Counter #3",
    extension: "Ext. 208",
    specialties: [
      "Weight-Based Pediatric Dosing",
      "Dry Syrup Reconstitution",
      "Prenatal Supplement Safety",
    ],
    bio: "Handles pediatric weight-based dosage verification, dry syrup reconstitution, and maternal care medicine dispensing.",
    prescriptionsVerified: "14,100+ Verified",
    weeklySchedule: [
      { day: "Mon", shift: "Off", active: false },
      { day: "Tue", shift: "8:30–4:30", active: true },
      { day: "Wed", shift: "8:30–4:30", active: true },
      { day: "Thu", shift: "8:30–4:30", active: true },
      { day: "Fri", shift: "8:30–4:30", active: true },
      { day: "Sat", shift: "8:30–4:30", active: true },
      { day: "Sun", shift: "9AM–2PM", active: true },
    ],
  },
  {
    id: "PHARM-04",
    name: "Farhan Siddiqui, M.Pharm",
    role: "Evening Shift Lead Pharmacist",
    department: "IPD Ward & Surgical Supply",
    qualification: "M.Pharm (Hospital Pharmacy)",
    registrationNo: "RPh-UP-57419",
    experienceYears: 10,
    languages: ["Hindi", "English", "Urdu"],
    photoUrl: "/pharmacists/farhan-siddiqui.jpg",
    initials: "FS",
    availabilityStatus: "Evening Shift",
    shiftTiming: "02:00 PM – 10:00 PM",
    workingDays: "Mon – Sat",
    counterDesk: "Surgical & IPD Dispensing Bay #4",
    extension: "Ext. 212",
    specialties: [
      "OT & Surgical Kit Verification",
      "IV Fluid Compatibility",
      "Evening OPD Continuity",
    ],
    bio: "Manages afternoon/evening OT surgical kit supplies, inpatient ward IV fluids, and discharge medication counseling.",
    prescriptionsVerified: "21,300+ Verified",
    weeklySchedule: [
      { day: "Mon", shift: "2PM–10PM", active: true },
      { day: "Tue", shift: "2PM–10PM", active: true },
      { day: "Wed", shift: "2PM–10PM", active: true },
      { day: "Thu", shift: "2PM–10PM", active: true },
      { day: "Fri", shift: "2PM–10PM", active: true },
      { day: "Sat", shift: "2PM–10PM", active: true },
      { day: "Sun", shift: "Off", active: false },
    ],
  },
  {
    id: "PHARM-05",
    name: "Ananya Deshmukh, B.Pharm",
    role: "Inventory & Quality Assurance Pharmacist",
    department: "Cold Chain & Batch Audit",
    qualification: "B.Pharm, Diploma in Clinical Quality",
    registrationNo: "RPh-UP-64903",
    experienceYears: 6,
    languages: ["Hindi", "English", "Marathi"],
    photoUrl: "/pharmacists/ananya-deshmukh.jpg",
    initials: "AD",
    availabilityStatus: "On Break",
    shiftTiming: "10:00 AM – 06:00 PM",
    workingDays: "Mon – Sat",
    counterDesk: "Cold Chain & Batch Control Desk",
    extension: "Ext. 215",
    specialties: [
      "Zero-Expiry Batch Auditing",
      "2–8°C Cold Chain Monitoring",
      "Bulk Inventory Reconciliation",
    ],
    bio: "Oversees daily batch expiry verification, 2–8°C refrigerator temperature logs, and bulk hospital stock reconciliation.",
    prescriptionsVerified: "11,800+ Audits",
    weeklySchedule: [
      { day: "Mon", shift: "10AM–6PM", active: true },
      { day: "Tue", shift: "10AM–6PM", active: true },
      { day: "Wed", shift: "10AM–6PM", active: true },
      { day: "Thu", shift: "10AM–6PM", active: true },
      { day: "Fri", shift: "10AM–6PM", active: true },
      { day: "Sat", shift: "10AM–4PM", active: true },
      { day: "Sun", shift: "Off", active: false },
    ],
  },
  {
    id: "PHARM-06",
    name: "Vikramjeet Singh, D.Pharm",
    role: "24×7 Emergency Night Pharmacist",
    department: "Trauma & Emergency Counter",
    qualification: "D.Pharm, ACLS Pharmacy Support",
    registrationNo: "RPh-UP-50877",
    experienceYears: 11,
    languages: ["Hindi", "English", "Punjabi"],
    photoUrl: "/pharmacists/vikramjeet-singh.jpg",
    initials: "VS",
    availabilityStatus: "Night Shift",
    shiftTiming: "08:00 PM – 08:00 AM",
    workingDays: "All Nights (Rotational)",
    counterDesk: "24×7 Emergency & Trauma Window",
    extension: "Ext. 108",
    specialties: [
      "Trauma & Cardiac Crash Kits",
      "Midnight Emergency Dispensing",
      "ICU Stat Medication Delivery",
    ],
    bio: "Provides uninterrupted overnight dispensing for trauma care, ICU emergency vasopressors, and stat inpatient orders.",
    prescriptionsVerified: "23,600+ Stat Fills",
    weeklySchedule: [
      { day: "Mon", shift: "8PM–8AM", active: true },
      { day: "Tue", shift: "8PM–8AM", active: true },
      { day: "Wed", shift: "8PM–8AM", active: true },
      { day: "Thu", shift: "Off", active: false },
      { day: "Fri", shift: "8PM–8AM", active: true },
      { day: "Sat", shift: "8PM–8AM", active: true },
      { day: "Sun", shift: "8PM–8AM", active: true },
    ],
  },
];
