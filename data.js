// =====================================================================
// STUDENT A'S FILE. Only Student A edits this.
// Keep the quotes, commas and brackets exactly as they are.
// =====================================================================

const CONFIG = {
  // Student A: after checking every list below, type the date, e.g. "12 Dec 2026"
  checkedOn: "",

  // Numbers used to estimate the cost of one wasted visit
  monthlyWage: 39042,   // Labour Force Survey 2024-25
  workHours: 208,       // our assumption: hours worked in a month
  travelCost: 140,      // our assumption: 20 km by motorcycle
  hoursLost: 3          // our assumption
};

// Each service has a list of "choices". If the service has a "question",
// the citizen answers it and sees only the documents for that answer.
// documentsUrdu is in the same order as documents.
// Claude filled these from NADRA sources found by web search: DOUBLE-CHECK THEM.
const SERVICES = [
  {
    id: "new",
    name: "First CNIC",
    nameUrdu: "پہلا شناختی کارڈ",
    fee: "Normal: free, 15 days",
    feeUrdu: "عام: مفت، 15 دن",
    question: "Does a parent or blood relative of yours have an ID card?",
    questionUrdu: "کیا آپ کے والدین یا کسی خونی رشتہ دار کے پاس شناختی کارڈ ہے؟",
    choices: [
      {
        name: "Yes",
        nameUrdu: "ہاں",
        documents: [
          "ID card number of a parent or blood relative",
          "Verified computerised birth certificate (Union Council, Municipal Committee or Cantonment), or citizenship or naturalization certificate",
          "Biometric verification by a parent or blood relative, or an attested CNIC form"
        ],
        documentsUrdu: [
          "والدین یا خونی رشتہ دار کا شناختی کارڈ نمبر",
          "تصدیق شدہ کمپیوٹرائزڈ پیدائشی سرٹیفکیٹ (یونین کونسل، میونسپل کمیٹی یا کنٹونمنٹ)، یا شہریت کا سرٹیفکیٹ",
          "والدین یا خونی رشتہ دار کی بائیو میٹرک تصدیق، یا تصدیق شدہ شناختی کارڈ فارم"
        ]
      },
      {
        name: "No",
        nameUrdu: "نہیں",
        documents: [
          "A biometric witness who holds an ID card",
          "Undertaking B (in NADRA's format)",
          "Verified computerised birth certificate (Union Council, Municipal Committee or Cantonment), or citizenship or naturalization certificate",
          "An attested CNIC form"
        ],
        documentsUrdu: [
          "شناختی کارڈ رکھنے والا ایک بائیو میٹرک گواہ",
          "حلف نامہ بی (نادرا کے فارمیٹ میں)",
          "تصدیق شدہ کمپیوٹرائزڈ پیدائشی سرٹیفکیٹ (یونین کونسل، میونسپل کمیٹی یا کنٹونمنٹ)، یا شہریت کا سرٹیفکیٹ",
          "تصدیق شدہ شناختی کارڈ فارم"
        ]
      }
    ]
  },
  {
    id: "renewal",
    name: "CNIC renewal",
    nameUrdu: "شناختی کارڈ کی تجدید",
    fee: "Normal: Rs 400, 15 days",
    feeUrdu: "عام: 400 روپے، 15 دن",
    question: "",
    questionUrdu: "",
    choices: [
      {
        name: "",
        nameUrdu: "",
        documents: ["Your CNIC number"],
        documentsUrdu: ["آپ کا شناختی کارڈ نمبر"]
      }
    ]
  },
  {
    id: "modification",
    name: "CNIC modification",
    nameUrdu: "شناختی کارڈ میں تبدیلی",
    fee: "Normal: Rs 400, 15 days",
    feeUrdu: "عام: 400 روپے، 15 دن",
    question: "What are you changing?",
    questionUrdu: "آپ کیا تبدیل کروانا چاہتے ہیں؟",
    choices: [
      {
        name: "Adding a marriage",
        nameUrdu: "شادی کا اندراج",
        documents: [
          "Your current CNIC number",
          "Marriage certificate from the Union Council or Municipal Committee",
          "Your spouse's CNIC"
        ],
        documentsUrdu: [
          "آپ کا موجودہ شناختی کارڈ نمبر",
          "یونین کونسل یا میونسپل کمیٹی کا شادی کا سرٹیفکیٹ",
          "آپ کے شریکِ حیات کا شناختی کارڈ"
        ]
      },
      {
        name: "Address",
        nameUrdu: "پتہ",
        documents: [
          "Your current CNIC number",
          "Proof of the new address, for example a utility bill, rent deed or property papers"
        ],
        documentsUrdu: [
          "آپ کا موجودہ شناختی کارڈ نمبر",
          "نئے پتے کا ثبوت، مثلاً بجلی یا گیس کا بل، کرایہ نامہ یا جائیداد کے کاغذات"
        ]
      },
      {
        name: "Something else",
        nameUrdu: "کچھ اور",
        documents: [],          // empty on purpose: we have no checked list
        documentsUrdu: []
      }
    ]
  }
];
