// =====================================================================
// STUDENT A'S FILE. Only Student A edits this.
// Keep the quotes, commas and brackets exactly as they are.
// =====================================================================

const CONFIG = {
  // Student A: the date you checked the NADRA pages, for example "11 Dec 2026"
  checkedOn: "",

  // Numbers used to estimate the cost of one wasted visit
  monthlyWage: 39042,   // Labour Force Survey 2024-25
  workHours: 208,       // our assumption: hours worked in a month
  travelCost: 140,      // our assumption: 20 km by motorcycle
  hoursLost: 3          // our assumption
};

// Student A: replace every "TO FILL" line with the official NADRA wording.
// Check every fee on https://www.nadra.gov.pk/feeStructure
// documentsUrdu is optional: same order as documents. Leave [] to show English.
const SERVICES = [
  {
    id: "new",
    name: "First CNIC",
    nameUrdu: "پہلا شناختی کارڈ",
    fee: "Normal: free, 15 days",
    documents: ["TO FILL: document 1", "TO FILL: document 2"],
    documentsUrdu: []
  },
  {
    id: "renewal",
    name: "CNIC renewal",
    nameUrdu: "شناختی کارڈ کی تجدید",
    fee: "Normal: Rs 400, 15 days",
    documents: ["TO FILL: document 1", "TO FILL: document 2"],
    documentsUrdu: []
  },
  {
    id: "modification",
    name: "CNIC modification",
    nameUrdu: "شناختی کارڈ میں تبدیلی",
    fee: "Normal: Rs 400, 15 days",
    documents: ["TO FILL: document 1", "TO FILL: document 2"],
    documentsUrdu: []
  }
];
