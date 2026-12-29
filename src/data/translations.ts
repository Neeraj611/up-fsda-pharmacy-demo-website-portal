import { Language, StockStatus } from "@/types/pharmacy";

export interface Translations {
  // Navbar
  navStock: string;
  navServices: string;
  navCompliance: string;
  navVisit: string;
  navOpenUntil: string;
  navOpen24x7: string;
  navWhatsappCta: string;
  wordmarkSub: string;
  // Hero
  heroEyebrow: string;
  heroHeadline: string;
  heroSubcopy: (city: string) => string;
  heroSearchPlaceholder: string;
  heroSearchBtn: string;
  heroPrimaryCta: string;
  heroSecondaryCtaPrefix: string;
  heroPharmacistLabel: string;
  heroPharmacistVerified: string;
  // Promise Strip
  promises: { title: string; description: string }[];
  // Directory
  directoryEyebrow: string;
  directoryTitle: string;
  directorySubtitleRetail: string;
  directorySubtitleHospital: string;
  stockLastUpdated: string;
  searchPlaceholder: string;
  clearSearch: string;
  filterAll: string;
  filterInStock: string;
  filterLowStock: string;
  categoryAll: string;
  categoryFeverPain: string;
  categoryAntibiotics: string;
  categoryCardiac: string;
  categoryDiabetes: string;
  categoryCriticalCare: string;
  showingCount: (shown: number, total: number) => string;
  showingRange: (start: number, end: number, total: number) => string;
  pageOfLabel: (page: number, totalPages: number) => string;
  prevPage: string;
  nextPage: string;
  colMedicineSalt: string;
  colFormCategory: string;
  colManufacturer: string;
  colAvailability: string;
  colPtr: string;
  colPtc: string;
  colMrp: string;
  colInquire: string;
  askOnWhatsapp: string;
  ptrPtcInfoTitle: string;
  ptrExplanation: string;
  ptcExplanation: string;
  mrpExplanation: string;
  statusLabels: Record<StockStatus, string>;
  noResultsTitle: string;
  noResultsBody: string;
  resetFilters: string;
  schedulePrefix: string;
  retailMode: string;
  hospitalMode: string;
  retailShort: string;
  hospitalShort: string;
  retailModeDesc: string;
  hospitalModeDesc: string;
  // Compliance Ledger
  complianceEyebrow: string;
  complianceTitle: string;
  complianceSubtitle: string;
  drugLicenseHeading: string;
  licenseForm20B: string;
  licenseForm21B: string;
  licenseHolderLabel: string;
  validUptoLabel: string;
  premisesAddressLabel: string;
  circularLabel: string;
  pharmacistHeading: string;
  uppcRegLabel: string;
  activeStatus: string;
  inactiveStatus: string;
  // Standee & Visit
  qrEyebrow: string;
  qrTitle: string;
  qrSubtitle: string;
  printStandeeBtn: string;
  downloadPngBtn: string;
  downloadedPngBtn: string;
  copyUrlBtn: string;
  copiedUrlBtn: string;
  standeeCallout: string;
  standeeSubCallout: string;
  portalUrlLabel: string;
  standeeModalTitle: string;
  standeeSizeA5: string;
  standeeSizeA4: string;
  printNowBtn: string;
  closeBtn: string;
  standeeFooterNote: string;
  scanCaption: string;
  visitEyebrow: string;
  visitTitle: string;
  visitAddressLabel: string;
  visitHoursLabel: string;
  visitHoursValue: string;
  visitPhoneLabel: string;
  visitWhatsappLabel: string;
  visitLandmark: string;
  getDirectionsBtn: string;
  // Testimonials
  reviewsEyebrow: string;
  reviewsTitle: string;
  reviews: { name: string; locality: string; text: string }[];
  // Footer
  footerStoreInfo: string;
  footerQuickLinks: string;
  footerLegal: string;
  footerBio: string;
  complianceFooterNotice: string;
  complianceFooterSub: string;
  // Customize Demo Drawer
  demoBtn: string;
  demoBtnShort: string;
  demoTitle: string;
  demoSubtitle: string;
  personalizerHeading: string;
  pharmacyNameLabel: string;
  cityLabel: string;
  phoneLabel: string;
  licenseNoLabel: string;
  pharmacistNameLabel: string;
  modeHeading: string;
  languageHeading: string;
  csvHeading: string;
  csvDropTitle: string;
  csvDropSubtitle: string;
  loadSampleCsvBtn: string;
  downloadTemplateBtn: string;
  resetDemoBtn: string;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    navStock: "Live Stock",
    navServices: "Services",
    navCompliance: "UP FSDA Compliance",
    navVisit: "Visit Store",
    navOpenUntil: "Open until 10:30 PM",
    navOpen24x7: "Open 24×7",
    navWhatsappCta: "Stock Inquiry",
    wordmarkSub: "EST. 2014 • LUCKNOW",
    heroEyebrow: "UP FSDA COMPLIANT • FORM 20B & 21B LICENSED",
    heroHeadline:
      "Trusted Neighborhood Pharmacy. Complete Price Transparency.",
    heroSubcopy: (city) =>
      `Authentic batch-verified medicines, cold-chain storage, and live weekly-updated stock for families in ${city}.`,
    heroSearchPlaceholder:
      "Quick-search medicine, generic salt, or manufacturer...",
    heroSearchBtn: "Check Stock",
    heroPrimaryCta: "Stock Inquiry on WhatsApp",
    heroSecondaryCtaPrefix: "Call Pharmacy",
    heroPharmacistLabel: "On-Duty Pharmacist",
    heroPharmacistVerified: "Verified UPPC",
    promises: [
      {
        title: "100% Batch-Verified Stock",
        description:
          "Procured directly from authorized distributors with verifiable batch numbers and strict expiry audits.",
      },
      {
        title: "2°C–8°C Cold Chain",
        description:
          "Dedicated temperature-monitored storage protecting insulin, vaccines, and critical care injections.",
      },
      {
        title: "Salt & Generic Guidance",
        description:
          "Unbiased B.Pharm consultation at our counter on dosage timing, salt composition, and approved alternatives.",
      },
      {
        title: "WhatsApp Stock Inquiry",
        description:
          "Confirm current stock and printed MRP on WhatsApp before stepping out. Inquiry only — no online ordering.",
      },
    ],
    directoryEyebrow: "LIVE MEDICINE REGISTRY",
    directoryTitle: "Live Stock & Price Transparency",
    directorySubtitleRetail:
      "Lookup brand or generic salt availability and printed Maximum Retail Price (MRP) before visiting our counter.",
    directorySubtitleHospital:
      "Hospital transparency schedule disclosing Manufacturer, Generic Salt, PTR, PTC, and printed MRP per UP FSDA directive.",
    stockLastUpdated: "Last Updated",
    searchPlaceholder: "Search brand, generic salt, or manufacturer...",
    clearSearch: "Clear search",
    filterAll: "All",
    filterInStock: "In Stock",
    filterLowStock: "Low Stock",
    categoryAll: "All",
    categoryFeverPain: "Fever & Pain",
    categoryAntibiotics: "Antibiotics",
    categoryCardiac: "Cardiac",
    categoryDiabetes: "Diabetes",
    categoryCriticalCare: "Critical Care",
    showingCount: (shown, total) => `${shown} of ${total} items`,
    showingRange: (start, end, total) => `Showing ${start}–${end} of ${total}`,
    pageOfLabel: (page, totalPages) => `Page ${page} of ${totalPages}`,
    prevPage: "Previous",
    nextPage: "Next",
    colMedicineSalt: "Medicine & Generic Salt",
    colFormCategory: "Form / Category",
    colManufacturer: "Manufacturer",
    colAvailability: "Availability",
    colPtr: "PTR (₹)",
    colPtc: "PTC (₹)",
    colMrp: "MRP (₹)",
    colInquire: "Inquiry",
    askOnWhatsapp: "Ask on WhatsApp",
    ptrPtcInfoTitle: "Understanding PTR, PTC & MRP",
    ptrExplanation:
      "PTR (Price to Retailer): Net wholesale purchase price paid by the pharmacy/hospital to the distributor (excl. GST).",
    ptcExplanation:
      "PTC (Price to Consumer): Actual billed price charged to the patient at our counter, never exceeding MRP.",
    mrpExplanation:
      "MRP (Maximum Retail Price): Statutorily printed upper ceiling price inclusive of all taxes.",
    statusLabels: {
      in_stock: "In Stock",
      low_stock: "Low Stock",
      out_of_stock: "Out of Stock",
    },
    noResultsTitle: "No matching medicines found",
    noResultsBody:
      "Adjust your search query or reset filters to browse the full catalog.",
    resetFilters: "Reset Filters",
    schedulePrefix: "Sch.",
    retailMode: "Retail Medical Store",
    hospitalMode: "Hospital Pharmacy",
    retailShort: "Retail",
    hospitalShort: "Hospital",
    retailModeDesc: "Brand, Generic Salt, Form, Availability, MRP & WhatsApp check.",
    hospitalModeDesc: "Adds Manufacturer, PTR (₹), and PTC (₹) alongside MRP (₹).",
    complianceEyebrow: "OFFICIAL VERIFICATION LEDGER",
    complianceTitle: "UP FSDA Compliance & Licensing",
    complianceSubtitle:
      "Publicly disclosed drug license records and appointed pharmacist credentials in accordance with Circular FSDA/OC/2026-27/3208.",
    drugLicenseHeading: "Drug License Credentials",
    licenseForm20B: "Form 20B License",
    licenseForm21B: "Form 21B License (Sch. C & C1)",
    licenseHolderLabel: "License Holder",
    validUptoLabel: "Valid Upto",
    premisesAddressLabel: "Licensed Premises Address",
    circularLabel: "Circular",
    pharmacistHeading: "Appointed Registered Pharmacist",
    uppcRegLabel: "UP Pharmacy Council Reg. No.",
    activeStatus: "Active & Verified",
    inactiveStatus: "Off Duty",
    qrEyebrow: "BILLING COUNTER STANDEE",
    qrTitle: "Countertop QR Verification",
    qrSubtitle:
      "Display this printed standee at your billing desk so walk-in patients can scan to verify your Drug License, Pharmacist ID, and current prices.",
    printStandeeBtn: "Print A5 Standee",
    downloadPngBtn: "Download PNG",
    downloadedPngBtn: "Saved PNG",
    copyUrlBtn: "Copy Link",
    copiedUrlBtn: "Copied",
    standeeCallout: "Scan for License & Prices",
    standeeSubCallout: "UP FSDA Verified Portal • No app needed",
    portalUrlLabel: "Verified Domain URL",
    standeeModalTitle: "Print-Ready Counter QR Standee",
    standeeSizeA5: "A5 Counter Standee",
    standeeSizeA4: "A4 Wall Poster",
    printNowBtn: "Print Standee",
    closeBtn: "Close",
    standeeFooterNote:
      "Public Transparency Portal • Not an E-Pharmacy • Circular FSDA/OC/2026-27/3208",
    scanCaption:
      "Scan to Verify Drug License, Pharmacist & Medicine Prices (UP FSDA Compliant)",
    visitEyebrow: "VISIT OUR STORE",
    visitTitle: "Find Us in Hazratganj",
    visitAddressLabel: "Store Address",
    visitHoursLabel: "Opening Hours",
    visitHoursValue: "Mon – Sun: 8:00 AM – 10:30 PM",
    visitPhoneLabel: "Phone",
    visitWhatsappLabel: "WhatsApp",
    visitLandmark: "400m from Hazratganj Metro Station • Counter Parking",
    getDirectionsBtn: "Get Google Maps Directions",
    reviewsEyebrow: "NEIGHBORHOOD TRUST",
    reviewsTitle: "Words From Local Families",
    reviews: [
      {
        name: "Dr. Anurag Mishra",
        locality: "Hazratganj",
        text: "One of the few stores where insulin and critical injections are kept under proper monitored cold-chain storage. Transparent licensing gives real peace of mind.",
      },
      {
        name: "Sunita Agarwal",
        locality: "Gomti Nagar",
        text: "R. K. Verma ji patiently explains every dosage timing for my father's prescriptions. Checking stock on WhatsApp before driving over saves so much effort.",
      },
      {
        name: "Rajeev Srivastava",
        locality: "Aliganj",
        text: "Genuine batch-verified strips and clean GST billing on every visit. Having live MRP and PTR/PTC details published openly sets a high bar for local pharmacies.",
      },
    ],
    footerStoreInfo: "Store Information",
    footerQuickLinks: "Quick Links",
    footerLegal: "Legal & Compliance",
    footerBio:
      "A UP FSDA-compliant neighborhood pharmacy serving Hazratganj, Lucknow since 2014 with authentic batch-verified medicines and transparent pricing.",
    complianceFooterNotice:
      "Public Transparency Portal under UP FSDA Guidelines (Circular FSDA/OC/2026-27/3208). Not an e-pharmacy; no online medicine sales.",
    complianceFooterSub:
      "Strictly for patient price awareness, stock inquiry, and regulatory verification. No cart, checkout, or online medicine ordering.",
    demoBtn: "Customize Demo",
    demoBtnShort: "Demo",
    demoTitle: "Sales Demo Customizer",
    demoSubtitle:
      "Personalize this portal live during your client pitch or test weekly CSV stock updates.",
    personalizerHeading: "Live Store Personalizer",
    pharmacyNameLabel: "Pharmacy Name",
    cityLabel: "City / Locality",
    phoneLabel: "Phone Number",
    licenseNoLabel: "Drug License No. (20B)",
    pharmacistNameLabel: "Pharmacist Name",
    modeHeading: "Display Mode",
    languageHeading: "Language",
    csvHeading: "Weekly Stock CSV Uploader",
    csvDropTitle: "Drop a .csv stock sheet here",
    csvDropSubtitle: "Or click to browse from Excel export",
    loadSampleCsvBtn: "Load Sample Weekly Update",
    downloadTemplateBtn: "CSV Template",
    resetDemoBtn: "Reset Defaults",
  },
  hi: {
    navStock: "लाइव स्टॉक",
    navServices: "सेवाएँ",
    navCompliance: "UP FSDA अनुपालन",
    navVisit: "स्टोर पधारें",
    navOpenUntil: "रात 10:30 तक खुला",
    navOpen24x7: "24×7 खुला है",
    navWhatsappCta: "स्टॉक पूछताछ",
    wordmarkSub: "स्थापित 2014 • लखनऊ",
    heroEyebrow: "UP FSDA अनुपालन • प्रपत्र 20B एवं 21B लाइसेंस प्राप्त",
    heroHeadline: "विश्वसनीय पड़ोसी फ़ार्मेसी। पूर्ण मूल्य पारदर्शिता।",
    heroSubcopy: (city) =>
      `${city} के परिवारों के लिए असली बैच-सत्यापित दवाइयाँ, कोल्ड-चेन स्टोरेज और लाइव साप्ताहिक अपडेटेड स्टॉक।`,
    heroSearchPlaceholder: "दवा, जेनेरिक सॉल्ट या निर्माता तुरंत खोजें...",
    heroSearchBtn: "स्टॉक देखें",
    heroPrimaryCta: "WhatsApp स्टॉक पूछताछ",
    heroSecondaryCtaPrefix: "फ़ार्मेसी कॉल करें",
    heroPharmacistLabel: "ड्यूटी फ़ार्मासिस्ट",
    heroPharmacistVerified: "UPPC सत्यापित",
    promises: [
      {
        title: "100% बैच-सत्यापित स्टॉक",
        description:
          "अधिकृत वितरकों से सीधी खरीद, सत्यापित बैच नंबर एवं सख्त एक्सपायरी जाँच के साथ।",
      },
      {
        title: "2°C–8°C कोल्ड चेन",
        description:
          "इंसुलिन, टीकों और क्रिटिकल इंजेक्शन के लिए समर्पित तापमान-नियंत्रित संरक्षण।",
      },
      {
        title: "सॉल्ट व जेनेरिक मार्गदर्शन",
        description:
          "काउंटर पर योग्य B.Pharm फ़ार्मासिस्ट से खुराक समय और मान्य विकल्पों पर परामर्श।",
      },
      {
        title: "WhatsApp पर स्टॉक पूछताछ",
        description:
          "आने से पहले WhatsApp पर उपलब्धता और मुद्रित MRP की पुष्टि करें। कोई ऐप आवश्यक नहीं।",
      },
    ],
    directoryEyebrow: "लाइव दवा रजिस्टर",
    directoryTitle: "लाइव स्टॉक एवं मूल्य पारदर्शिता",
    directorySubtitleRetail:
      "काउंटर पर आने से पहले ब्रांड या जेनेरिक सॉल्ट की उपलब्धता और मुद्रित MRP जाँचें।",
    directorySubtitleHospital:
      "UP FSDA निर्देशानुसार निर्माता, जेनेरिक सॉल्ट, PTR, PTC एवं MRP सहित अस्पताल पारदर्शिता सूची।",
    stockLastUpdated: "अंतिम अपडेट",
    searchPlaceholder: "ब्रांड, जेनेरिक सॉल्ट या निर्माता खोजें...",
    clearSearch: "खोज हटाएँ",
    filterAll: "सभी",
    filterInStock: "उपलब्ध",
    filterLowStock: "कम स्टॉक",
    categoryAll: "सभी",
    categoryFeverPain: "बुखार व दर्द",
    categoryAntibiotics: "एंटीबायोटिक",
    categoryCardiac: "हृदय रोग",
    categoryDiabetes: "मधुमेह",
    categoryCriticalCare: "क्रिटिकल केयर",
    showingCount: (shown, total) => `${total} में से ${shown}`,
    showingRange: (start, end, total) => `${start}–${end} / ${total}`,
    pageOfLabel: (page, totalPages) => `पृष्ठ ${page} / ${totalPages}`,
    prevPage: "पिछला",
    nextPage: "अगला",
    colMedicineSalt: "दवा एवं जेनेरिक सॉल्ट",
    colFormCategory: "प्रकार / श्रेणी",
    colManufacturer: "निर्माता",
    colAvailability: "उपलब्धता",
    colPtr: "PTR (₹)",
    colPtc: "PTC (₹)",
    colMrp: "MRP (₹)",
    colInquire: "पूछताछ",
    askOnWhatsapp: "WhatsApp पर पूछें",
    ptrPtcInfoTitle: "PTR, PTC एवं MRP का अर्थ",
    ptrExplanation:
      "PTR (Price to Retailer): वितरक से फ़ार्मेसी/अस्पताल द्वारा खरीद का थोक मूल्य (GST अतिरिक्त)।",
    ptcExplanation:
      "PTC (Price to Consumer): काउंटर पर रोगी से लिया जाने वाला वास्तविक मूल्य, जो MRP से अधिक नहीं होगा।",
    mrpExplanation:
      "MRP (अधिकतम खुदरा मूल्य): सभी करों सहित पैक पर मुद्रित वैधानिक अधिकतम मूल्य।",
    statusLabels: {
      in_stock: "उपलब्ध",
      low_stock: "कम स्टॉक",
      out_of_stock: "स्टॉक समाप्त",
    },
    noResultsTitle: "कोई मिलती-जुलती दवा नहीं मिली",
    noResultsBody: "खोज शब्द बदलें या पूरी सूची देखने के लिए फ़िल्टर रीसेट करें।",
    resetFilters: "फ़िल्टर रीसेट करें",
    schedulePrefix: "अनु.",
    retailMode: "रिटेल मेडिकल स्टोर",
    hospitalMode: "अस्पताल फ़ार्मेसी",
    retailShort: "रिटेल",
    hospitalShort: "अस्पताल",
    retailModeDesc: "ब्रांड, सॉल्ट, प्रकार, उपलब्धता, MRP व WhatsApp पूछताछ।",
    hospitalModeDesc: "निर्माता, PTR (₹) एवं PTC (₹) के साथ MRP (₹) प्रदर्शित।",
    complianceEyebrow: "आधिकारिक सत्यापन लेज़र",
    complianceTitle: "UP FSDA अनुपालन एवं लाइसेंसिंग",
    complianceSubtitle:
      "परिपत्र FSDA/OC/2026-27/3208 के अनुरूप सार्वजनिक रूप से प्रदर्शित ड्रग लाइसेंस रिकॉर्ड एवं नियुक्त फ़ार्मासिस्ट विवरण।",
    drugLicenseHeading: "ड्रग लाइसेंस प्रमाणपत्र",
    licenseForm20B: "प्रपत्र 20B लाइसेंस",
    licenseForm21B: "प्रपत्र 21B लाइसेंस (अनुसूची C व C1)",
    licenseHolderLabel: "लाइसेंस धारक",
    validUptoLabel: "वैधता तिथि",
    premisesAddressLabel: "लाइसेंस प्राप्त परिसर का पता",
    circularLabel: "परिपत्र",
    pharmacistHeading: "नियुक्त पंजीकृत फ़ार्मासिस्ट",
    uppcRegLabel: "UP फ़ार्मेसी काउंसिल पंजी. संख्या",
    activeStatus: "सक्रिय एवं सत्यापित",
    inactiveStatus: "ड्यूटी पर नहीं",
    qrEyebrow: "बिलिंग काउंटर स्टैंडी",
    qrTitle: "काउंटरटॉप QR सत्यापन",
    qrSubtitle:
      "बिलिंग डेस्क पर यह स्टैंडी रखें ताकि रोगी स्कैन करके ड्रग लाइसेंस, फ़ार्मासिस्ट आईडी और लाइव दरें सत्यापित कर सकें।",
    printStandeeBtn: "A5 स्टैंडी प्रिंट करें",
    downloadPngBtn: "PNG डाउनलोड",
    downloadedPngBtn: "PNG सेव हुआ",
    copyUrlBtn: "लिंक कॉपी",
    copiedUrlBtn: "कॉपी हुआ",
    standeeCallout: "लाइसेंस व मूल्य के लिए स्कैन करें",
    standeeSubCallout: "UP FSDA सत्यापित पोर्टल • कोई ऐप नहीं",
    portalUrlLabel: "सत्यापित डोमेन URL",
    standeeModalTitle: "प्रिंट के लिए तैयार काउंटर QR स्टैंडी",
    standeeSizeA5: "A5 काउंटर स्टैंडी",
    standeeSizeA4: "A4 वॉल पोस्टर",
    printNowBtn: "स्टैंडी प्रिंट करें",
    closeBtn: "बंद करें",
    standeeFooterNote:
      "सार्वजनिक पारदर्शिता पोर्टल • ई-फ़ार्मेसी नहीं • परिपत्र FSDA/OC/2026-27/3208",
    scanCaption:
      "ड्रग लाइसेंस, फ़ार्मासिस्ट एवं दवा मूल्य सत्यापित करने के लिए स्कैन करें (UP FSDA अनुपालन)",
    visitEyebrow: "हमारे स्टोर पर पधारें",
    visitTitle: "हज़रतगंज में हमें खोजें",
    visitAddressLabel: "स्टोर का पता",
    visitHoursLabel: "खुलने का समय",
    visitHoursValue: "सोम – रवि: सुबह 8:00 – रात 10:30",
    visitPhoneLabel: "फ़ोन",
    visitWhatsappLabel: "WhatsApp",
    visitLandmark: "हज़रतगंज मेट्रो स्टेशन से 400 मीटर • काउंटर पार्किंग",
    getDirectionsBtn: "गूगल मैप्स दिशा-निर्देश",
    reviewsEyebrow: "पड़ोसी भरोसा",
    reviewsTitle: "स्थानीय परिवारों के अनुभव",
    reviews: [
      {
        name: "डॉ. अनुराग मिश्रा",
        locality: "हज़रतगंज",
        text: "उन चुनिंदा स्टोर में से एक जहाँ इंसुलिन और क्रिटिकल इंजेक्शन नियंत्रित कोल्ड-चेन में रखे जाते हैं। पारदर्शी लाइसेंसिंग से बहुत भरोसा मिलता है।",
      },
      {
        name: "सुनीता अग्रवाल",
        locality: "गोमती नगर",
        text: "आर. के. वर्मा जी पिताजी की हर दवा का समय बड़े धैर्य से समझाते हैं। आने से पहले WhatsApp पर स्टॉक पूछ लेने से समय बचता है।",
      },
      {
        name: "राजीव श्रीवास्तव",
        locality: "अलीगंज",
        text: "हमेशा असली बैच-सत्यापित दवाइयाँ और साफ़ GST बिल। ऑनलाइन MRP और PTR/PTC दिखाना स्थानीय फ़ार्मेसियों के लिए बेहतरीन मानक है।",
      },
    ],
    footerStoreInfo: "स्टोर जानकारी",
    footerQuickLinks: "त्वरित लिंक",
    footerLegal: "कानूनी एवं अनुपालन",
    footerBio:
      "2014 से हज़रतगंज, लखनऊ में सेवा दे रही UP FSDA-अनुपालन पड़ोसी फ़ार्मेसी — असली बैच-सत्यापित दवाइयाँ एवं पारदर्शी मूल्य।",
    complianceFooterNotice:
      "UP FSDA दिशानिर्देशों (परिपत्र FSDA/OC/2026-27/3208) के अंतर्गत सार्वजनिक पारदर्शिता पोर्टल। यह ई-फ़ार्मेसी नहीं है; कोई ऑनलाइन दवा बिक्री नहीं।",
    complianceFooterSub:
      "केवल रोगी मूल्य जागरूकता, स्टॉक पूछताछ और नियामक सत्यापन हेतु। कोई कार्ट, चेकआउट या ऑनलाइन ऑर्डर नहीं।",
    demoBtn: "डेमो कस्टमाइज़",
    demoBtnShort: "डेमो",
    demoTitle: "सेल्स डेमो कस्टमाइज़र",
    demoSubtitle:
      "पिच के दौरान तुरंत स्टोर विवरण बदलें या साप्ताहिक CSV स्टॉक अपडेट आज़माएँ।",
    personalizerHeading: "लाइव स्टोर पर्सनलाइज़र",
    pharmacyNameLabel: "फ़ार्मेसी का नाम",
    cityLabel: "शहर / क्षेत्र",
    phoneLabel: "फ़ोन नंबर",
    licenseNoLabel: "ड्रग लाइसेंस संख्या (20B)",
    pharmacistNameLabel: "फ़ार्मासिस्ट का नाम",
    modeHeading: "डिस्प्ले मोड",
    languageHeading: "भाषा",
    csvHeading: "साप्ताहिक स्टॉक CSV अपलोडर",
    csvDropTitle: "यहाँ .csv स्टॉक फ़ाइल छोड़ें",
    csvDropSubtitle: "या Excel से एक्सपोर्ट फ़ाइल चुनें",
    loadSampleCsvBtn: "नमूना साप्ताहिक अपडेट लोड करें",
    downloadTemplateBtn: "CSV टेम्पलेट",
    resetDemoBtn: "डिफ़ॉल्ट रीसेट करें",
  },
};
