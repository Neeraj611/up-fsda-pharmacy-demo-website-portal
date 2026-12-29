import {
  CsvParseResult,
  DrugSchedule,
  Medicine,
  StockStatus,
} from "@/types/pharmacy";

function parseCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === "," && !inQuotes) {
      result.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
}

function normalizeHeader(header: string): string {
  return header
    .replace(/^\uFEFF/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

function parseStatus(raw: string): StockStatus {
  const normalized = raw.trim().toLowerCase();
  if (
    normalized.includes("out") ||
    normalized === "0" ||
    normalized.includes("unavailable") ||
    normalized.includes("no stock")
  ) {
    return "out_of_stock";
  }
  if (
    normalized.includes("low") ||
    normalized.includes("limited") ||
    normalized.includes("few")
  ) {
    return "low_stock";
  }
  return "in_stock";
}

function parseSchedule(raw: string): DrugSchedule {
  const normalized = raw.trim().toUpperCase();
  if (normalized === "H1" || normalized.includes("H1")) return "H1";
  if (normalized === "H" || normalized.includes("SCH H")) return "H";
  return "OTC";
}

function parsePrice(raw: string | undefined, fallback = 0): number {
  if (!raw) return fallback;
  const cleaned = raw.replace(/[₹,\s]/g, "");
  const num = Number.parseFloat(cleaned);
  return Number.isFinite(num) && num >= 0 ? Math.round(num * 100) / 100 : fallback;
}

function findColumnIndex(headers: string[], candidates: string[]): number {
  for (const candidate of candidates) {
    const idx = headers.findIndex((h) => h === candidate || h.includes(candidate));
    if (idx !== -1) return idx;
  }
  return -1;
}

export function parseMedicineCsv(csvText: string): CsvParseResult {
  const cleanText = csvText.replace(/^\uFEFF/, "").trim();
  const rawLines = cleanText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  if (rawLines.length < 2) {
    return {
      medicines: [],
      warnings: ["CSV must contain a header row and at least one medicine row."],
      skippedRows: 0,
    };
  }

  const headers = parseCsvLine(rawLines[0]).map(normalizeHeader);
  const warnings: string[] = [];

  const idxBrand = findColumnIndex(headers, ["brandname", "medicine", "name", "brand"]);
  const idxGeneric = findColumnIndex(headers, ["genericname", "generic", "salt", "composition"]);
  const idxMfg = findColumnIndex(headers, ["manufacturer", "mfg", "company", "marketer"]);
  const idxCat = findColumnIndex(headers, ["category", "class", "therapeutic"]);
  const idxForm = findColumnIndex(headers, ["dosageform", "form", "type"]);
  const idxPack = findColumnIndex(headers, ["packsize", "pack", "unit"]);
  const idxStatus = findColumnIndex(headers, ["status", "availability", "stock"]);
  const idxPtr = findColumnIndex(headers, ["ptr", "pricetoretailer", "wholesale"]);
  const idxPtc = findColumnIndex(headers, ["ptc", "pricetoconsumer", "billingprice"]);
  const idxMrp = findColumnIndex(headers, ["mrp", "price", "maxretailprice"]);
  const idxSchedule = findColumnIndex(headers, ["schedule", "sch"]);

  if (idxBrand === -1) {
    return {
      medicines: [],
      warnings: [
        'Missing required column "Brand Name" (or "Medicine Name"). Please check the CSV template.',
      ],
      skippedRows: rawLines.length - 1,
    };
  }

  const medicines: Medicine[] = [];
  let skippedRows = 0;

  for (let i = 1; i < rawLines.length; i++) {
    const cols = parseCsvLine(rawLines[i]);
    const brandName = (cols[idxBrand] ?? "").trim();

    if (!brandName) {
      skippedRows++;
      continue;
    }

    const mrp = parsePrice(idxMrp !== -1 ? cols[idxMrp] : undefined, 0);
    const ptr =
      idxPtr !== -1 && cols[idxPtr]
        ? parsePrice(cols[idxPtr], Math.round(mrp * 0.72 * 100) / 100)
        : Math.round(mrp * 0.72 * 100) / 100;
    const ptc =
      idxPtc !== -1 && cols[idxPtc]
        ? parsePrice(cols[idxPtc], mrp)
        : Math.round(mrp * 0.92 * 100) / 100;

    medicines.push({
      id: `csv-${i}-${brandName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      brandName,
      genericName: (idxGeneric !== -1 ? cols[idxGeneric] : "") || "Not specified",
      manufacturer: (idxMfg !== -1 ? cols[idxMfg] : "") || "Standard Pharma",
      category: (idxCat !== -1 ? cols[idxCat] : "") || "General Medicine",
      dosageForm: (idxForm !== -1 ? cols[idxForm] : "") || "Tablet",
      packSize: (idxPack !== -1 ? cols[idxPack] : "") || "1 Pack",
      stockStatus: idxStatus !== -1 ? parseStatus(cols[idxStatus] ?? "") : "in_stock",
      ptr,
      ptc: ptc > mrp && mrp > 0 ? mrp : ptc,
      mrp,
      schedule: idxSchedule !== -1 ? parseSchedule(cols[idxSchedule] ?? "") : "OTC",
    });
  }

  if (skippedRows > 0) {
    warnings.push(`Skipped ${skippedRows} empty or incomplete row(s).`);
  }

  if (idxPtr === -1 || idxPtc === -1) {
    warnings.push(
      "PTR/PTC columns were not found for some rows; estimated values were generated from MRP."
    );
  }

  return { medicines, warnings, skippedRows };
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatTimestamp(isoString: string, language: "en" | "hi"): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString;

  const locale = language === "hi" ? "hi-IN" : "en-IN";
  return new Intl.DateTimeFormat(locale, {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  }).format(date);
}
