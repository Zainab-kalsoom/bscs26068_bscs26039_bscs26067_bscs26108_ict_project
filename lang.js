// Language for every page (English or Urdu). Urdu is written right to left.
// The choice is remembered on this device, so every page opens in the same language.
let urdu = false;
try { urdu = localStorage.getItem("lang") === "ur"; } catch (e) { /* private window: stay in English */ }

// Every fixed word on the pages. Each entry is [English, Urdu].
const UI = {
  notice: ["Student prototype, not affiliated with NADRA.", "طلبہ کا نمونہ، نادرا سے وابستہ نہیں۔"],
  navCheck: ["Check", "چیک"], navApply: ["Apply", "درخواست"], navTrack: ["Track", "ٹریک"],
  navReport: ["Report", "رپورٹ"], navStaff: ["Staff", "اسٹاف"],
  privacyLink: ["Privacy: use sample files only", "رازداری: صرف نمونہ فائلیں استعمال کریں"],
  mode: ["Demo mode: data stays in this browser only.", "ڈیمو موڈ: ڈیٹا صرف اسی براؤزر میں رہتا ہے۔"],

  // Apply page
  applyTitle: ["Apply and pick a time", "درخواست دیں اور وقت چنیں"],
  lblService: ["Service", "سروس"],
  lblSlot: ["Date and time of visit", "دورے کی تاریخ اور وقت"],
  lblFile: ["Sample document (image or PDF)", "نمونہ دستاویز (تصویر یا PDF)"],
  warnSample: ["Upload a made-up sample only. Never a real CNIC.", "صرف خود بنایا ہوا نمونہ اپ لوڈ کریں۔ اصل شناختی کارڈ ہرگز نہیں۔"],
  btnSend: ["Send", "بھیجیں"],
  msgFuture: ["Please pick a time in the future.", "براہ کرم آنے والا وقت منتخب کریں۔"],
  msgBig: ["The file must be smaller than 5 MB.", "فائل 5 MB سے چھوٹی ہونی چاہیے۔"],
  msgSending: ["Sending...", "بھیجا جا رہا ہے..."],
  msgSent: ["Sent. Write down your tracking code:", "بھیج دیا گیا۔ اپنا ٹریکنگ کوڈ لکھ لیں:"],
  msgNotSent: ["Not sent: ", "نہیں بھیجا جا سکا: "],

  // Track page
  trackTitle: ["Check your result", "اپنا نتیجہ دیکھیں"],
  lblCode: ["Tracking code", "ٹریکنگ کوڈ"],
  btnCheck: ["Check", "دیکھیں"],
  msgChecking: ["Checking...", "چیک کیا جا رہا ہے..."],
  msgNoApp: ["No application has this code. Check the letters and try again.", "اس کوڈ کی کوئی درخواست نہیں ملی۔ حروف دیکھ کر دوبارہ کوشش کریں۔"],
  msgCouldNot: ["Could not check: ", "چیک نہیں ہو سکا: "],
  lblReason: ["Reason: ", "وجہ: "],
  Waiting: ["Waiting", "انتظار میں"],
  Confirmed: ["Confirmed", "تصدیق شدہ"],
  "Fix this first": ["Fix this first", "پہلے اسے ٹھیک کریں"],

  // Report page
  reportTitle: ["I was turned away", "مجھے واپس بھیج دیا گیا"],
  reportIntro: ["Tell us why your visit did not finish your work. We do not ask your name.", "بتائیں کہ آپ کا کام کیوں مکمل نہیں ہوا۔ ہم آپ کا نام نہیں پوچھتے۔"],
  lblWhy: ["Why were you sent back?", "آپ کو واپس کیوں بھیجا گیا؟"],
  optChoose: ["Choose one", "ایک منتخب کریں"],
  "Missing document": ["Missing document", "دستاویز کم تھی"],
  "Wrong or old document": ["Wrong or old document", "غلط یا پرانی دستاویز"],
  "System down": ["System down", "سسٹم بند تھا"],
  "Staff unavailable": ["Staff unavailable", "عملہ موجود نہیں تھا"],
  Other: ["Other", "کوئی اور وجہ"],
  lblHours: ["Hours spent waiting (0 to 12)", "انتظار کے گھنٹے (0 سے 12)"],
  btnReport: ["Send report", "رپورٹ بھیجیں"],
  msgThanks: ["Thank you. Your report is saved.", "شکریہ۔ آپ کی رپورٹ محفوظ ہو گئی۔"],
  warnComplaint: ["This is not a complaint to NADRA. For a real complaint call 1777 from a mobile.", "یہ نادرا کو شکایت نہیں ہے۔ اصل شکایت کے لیے موبائل سے 1777 پر کال کریں۔"],

  // Privacy page
  pvTitle: ["Privacy", "رازداری"],
  pvIntro: ["This is a class prototype. Use made-up samples only, never a real CNIC or personal document.", "یہ کلاس کا نمونہ ہے۔ صرف خود بنائے ہوئے نمونے استعمال کریں، اصل شناختی کارڈ یا ذاتی دستاویز ہرگز نہیں۔"],
  pvH1: ["What is saved", "کیا محفوظ ہوتا ہے"],
  pvP1: ["The service chosen, the visit time, one sample file, a tracking code and the staff decision.", "منتخب سروس، دورے کا وقت، ایک نمونہ فائل، ٹریکنگ کوڈ اور عملے کا فیصلہ۔"],
  pvP2: ["If you report a wasted visit: the service, the reason and the hours waited. No name.", "اگر آپ ضائع دورے کی رپورٹ دیں: سروس، وجہ اور انتظار کے گھنٹے۔ نام نہیں۔"],
  pvH2: ["Why", "کیوں"],
  pvP3: ["So demo staff can check the file before a visit, the citizen can see the result, and the team can see why visits are repeated.", "تاکہ نمونہ عملہ دورے سے پہلے فائل دیکھ سکے، شہری نتیجہ دیکھ سکے، اور ٹیم یہ جان سکے کہ دورے کیوں دہرائے جاتے ہیں۔"],
  pvH3: ["Who can see it", "کون دیکھ سکتا ہے"],
  pvP4: ["Demo staff can see applications and files. Anyone who has a tracking code can see that application's service, time and result, not the file.", "نمونہ عملہ درخواستیں اور فائلیں دیکھ سکتا ہے۔ جس کے پاس ٹریکنگ کوڈ ہو وہ اس درخواست کی سروس، وقت اور نتیجہ دیکھ سکتا ہے، فائل نہیں۔"],
  pvH4: ["Deletion", "حذف کرنا"],
  pvP5: ["The team will delete all prototype data after the course presentation is graded.", "کورس کی پریزنٹیشن کی گریڈنگ کے بعد ٹیم نمونے کا تمام ڈیٹا حذف کر دے گی۔"],

  // Staff page
  stTitle: ["Staff desk", "اسٹاف ڈیسک"],
  lblEmail: ["Email", "ای میل"], lblPassword: ["Password", "پاس ورڈ"],
  btnLogin: ["Log in", "لاگ ان"], btnLogout: ["Log out", "لاگ آؤٹ"],
  demoLogin: ["Demo mode: leave both boxes empty and press Log in.", "ڈیمو موڈ: دونوں خانے خالی چھوڑیں اور لاگ ان دبائیں۔"],
  stNoticeH: ["Centre notice", "مرکز کی اطلاع"],
  lblStatus: ["Status today", "آج کی صورتحال"],
  "Open as normal": ["Open as normal", "معمول کے مطابق کھلا ہے"],
  "Closed today": ["Closed today", "آج مرکز بند ہے"],
  "Long waiting time": ["Long waiting time", "انتظار بہت زیادہ ہے"],
  lblStatusMsg: ["Short message (optional)", "مختصر پیغام (اختیاری)"],
  btnPost: ["Post notice", "اطلاع لگائیں"],
  stSaved: ["Saved. Citizens see it on the Check and Apply pages for 24 hours.", "محفوظ ہو گیا۔ شہری اسے 24 گھنٹے تک چیک اور درخواست کے صفحات پر دیکھیں گے۔"],
  stAppsH: ["Applications", "درخواستیں"],
  btnRefresh: ["Refresh", "تازہ کریں"],
  stNoApps: ["No applications yet.", "ابھی کوئی درخواست نہیں۔"],
  btnViewFile: ["View sample file", "نمونہ فائل دیکھیں"],
  lnkOpenFile: ["Open file in a new tab", "فائل نئے ٹیب میں کھولیں"],
  phReason: ["Reason, if something must be fixed", "وجہ، اگر کچھ ٹھیک کرنا ہو"],
  btnConfirm: ["Confirm", "تصدیق کریں"],
  errNeedReason: ["Type a reason first.", "پہلے وجہ لکھیں۔"],
  stVisitH: ["Record a visit", "دورہ درج کریں"],
  lblHappened: ["What happened?", "کیا ہوا؟"],
  oFinished: ["Finished in one visit", "ایک ہی دورے میں کام مکمل ہوا"],
  lblWait: ["Hours spent waiting", "انتظار کے گھنٹے"],
  btnSaveVisit: ["Save visit", "دورہ محفوظ کریں"],
  stDashH: ["Waste dashboard", "ضیاع کا ڈیش بورڈ"],
  stSim: [function (a, b) { return "Simulated data: " + a + " made-up visits plus " + b + " recorded in this prototype."; },
          function (a, b) { return "فرضی ڈیٹا: " + a + " بنائے ہوئے دورے اور " + b + " اس نمونے میں درج کیے گئے۔"; }],
  stOne: [function (p) { return "Finished in one visit: " + p + "%"; },
          function (p) { return "ایک ہی دورے میں مکمل: " + p + "%"; }],
  stCost: [function (n) { return "Estimated cost of wasted visits: Rs " + n; },
           function (n) { return "ضائع دوروں کا تخمینہ لاگت: " + n + " روپے"; }],
  stReportsH: ["What citizens report", "شہری کیا رپورٹ کرتے ہیں"],
  stReports: [function (n) { return "Citizen reports: " + n + ". Self-reported, not verified."; },
              function (n) { return "شہریوں کی رپورٹس: " + n + "۔ خود بتائی گئی، تصدیق شدہ نہیں۔"; }]
};

// Messages that come from store.js
const ERRORS = {
  "Cannot reach the database. Check your internet and refresh.": "ڈیٹا بیس تک رسائی نہیں ہو سکی۔ انٹرنیٹ دیکھیں اور صفحہ دوبارہ کھولیں۔",
  "Demo mode accepts files up to 1 MB.": "ڈیمو موڈ میں 1 MB تک کی فائل قبول ہوتی ہے۔"
};

// t("key") gives the words in the chosen language. Some entries take numbers.
function t(key) {
  const entry = UI[key];
  if (!entry) return key;                       // a word we have no translation for stays as it is
  const value = entry[urdu ? 1 : 0];
  return typeof value === "function" ? value.apply(null, Array.prototype.slice.call(arguments, 1)) : value;
}
function errorText(message) {
  return urdu && ERRORS[message] ? ERRORS[message] : message;
}

// Writes the chosen language into every element marked data-t
function translatePage() {
  document.documentElement.lang = urdu ? "ur" : "en";
  document.body.dir = urdu ? "rtl" : "ltr";
  document.querySelectorAll("[data-t]").forEach(function (el) { el.textContent = t(el.dataset.t); });
  document.querySelectorAll("[data-t-ph]").forEach(function (el) { el.placeholder = t(el.dataset.tPh); });
  const button = document.getElementById("language");
  if (button) button.textContent = urdu ? "English" : "اردو";
}

const languageButton = document.getElementById("language");
if (languageButton) {
  languageButton.addEventListener("click", function () {
    urdu = !urdu;
    try { localStorage.setItem("lang", urdu ? "ur" : "en"); } catch (e) { /* not saved */ }
    translatePage();
    document.dispatchEvent(new Event("langchange")); // each page redraws its own changing parts
  });
}
translatePage();
