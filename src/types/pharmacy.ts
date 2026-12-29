export type PortalMode = "retail" | "hospital";

export type Language = "en" | "hi";

export type StockStatus = "in_stock" | "low_stock" | "out_of_stock";

export type DrugSchedule = "OTC" | "H" | "H1";

export type CategoryFilter =
  | "all"
  | "fever_pain"
  | "antibiotics"
  | "cardiac"
  | "diabetes"
  | "critical_care";

export interface Medicine {
  id: string;
  brandName: string;
  genericName: string;
  manufacturer: string;
  category: string;
  dosageForm: string;
  packSize: string;
  stockStatus: StockStatus;
  ptr: number;
  ptc: number;
  mrp: number;
  schedule: DrugSchedule;
  batchNo?: string;
}

export interface PharmacyProfile {
  retailName: string;
  hospitalName: string;
  customName: string;
  city: string;
  license20B: string;
  license21B: string;
  licenseHolder: string;
  validUpto: string;
  address: string;
  mapsUrl: string;
  contactPhone: string;
  retailTimings: string;
  hospitalTimings: string;
  pharmacistName: string;
  pharmacistQualification: string;
  pharmacistRegNo: string;
  pharmacistActive: boolean;
  circularRef: string;
}

export interface CsvParseResult {
  medicines: Medicine[];
  warnings: string[];
  skippedRows: number;
}
