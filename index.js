// Check page: "Will my visit be wasted?" in English or Urdu.
const serviceBox = document.getElementById("service");
const choiceBox = document.getElementById("choice");
const questionArea = document.getElementById("questionArea");
const list = document.getElementById("list");
const result = document.getElementById("result");
const applyLink = document.getElementById("applyLink");

// Cost of one repeat visit = travel + (hours lost x pay for one hour)
const cost = Math.round(CONFIG.travelCost + CONFIG.hoursLost * CONFIG.monthlyWage / CONFIG.workHours);

// All the fixed words on this page, in both languages
const WORDS = {
  en: {
    notice: "Student prototype, not affiliated with NADRA.",
    title: "Check before you go", serviceLabel: "Choose your service",
    tickLabel: "Tick what you already have", applyLink: "Apply now", language: "اردو",
    choose: "Choose one",
    answer: "Answer the question to see your list.",
    noList: "We have no checked list for this change. Ask NADRA (1777 from a mobile) before you travel.",
    ready: "You are ready to apply.",
    sourceChecked: function (d) { return "Source: NADRA, checked on " + d; },
    sourceNot: "Source: NADRA, not yet checked by the team.",
    missing: function (n) {
      return "Do not travel yet: " + n + " item(s) missing. A repeat visit can cost about Rs " + cost + " (our estimate).";
    }
  },
  ur: {
    notice: "طلبہ کا نمونہ، نادرا سے وابستہ نہیں۔",
    title: "جانے سے پہلے چیک کریں", serviceLabel: "اپنی سروس منتخب کریں",
    tickLabel: "جو چیزیں آپ کے پاس ہیں ان پر نشان لگائیں", applyLink: "ابھی درخواست دیں", language: "English",
    choose: "ایک منتخب کریں",
    answer: "فہرست دیکھنے کے لیے سوال کا جواب دیں۔",
    noList: "اس تبدیلی کے لیے ہمارے پاس تصدیق شدہ فہرست نہیں۔ سفر سے پہلے نادرا سے پوچھیں (موبائل سے 1777)۔",
    ready: "آپ درخواست دینے کے لیے تیار ہیں۔",
    sourceChecked: function (d) { return "ماخذ: نادرا، جانچ کی تاریخ " + d; },
    sourceNot: "ماخذ: نادرا، ٹیم نے ابھی جانچ نہیں کی۔",
    missing: function (n) {
      return "ابھی سفر نہ کریں: " + n + " چیزیں کم ہیں۔ دوبارہ چکر پر تقریباً " + cost + " روپے خرچ ہو سکتے ہیں (ہمارا اندازہ)۔";
    }
  }
};
function words() { return urdu ? WORDS.ur : WORDS.en; }

function currentService() {
  return SERVICES.find(function (s) { return s.id === serviceBox.value; });
}

// Fills the second dropdown with the answers to the service's question
function showQuestion() {
  const service = currentService();
  choiceBox.innerHTML = "";
  if (service.question !== "") choiceBox.add(new Option(words().choose, ""));
  service.choices.forEach(function (c, i) {
    choiceBox.add(new Option(urdu ? c.nameUrdu : c.name, i));
  });
  questionArea.hidden = service.question === "";
  document.getElementById("questionLabel").textContent = urdu ? service.questionUrdu : service.question;
  showChecklist();
}

// Shows one tick box for each document
function showChecklist() {
  const service = currentService();
  const choice = service.choices[choiceBox.value]; // undefined until answered
  const documents = choice ? choice.documents : [];

  document.getElementById("fee").textContent = urdu ? service.feeUrdu : service.fee;
  list.innerHTML = "";
  documents.forEach(function (doc, i) {
    const label = make("label");
    const box = make("input");
    box.type = "checkbox";
    label.append(box, " " + (urdu && choice.documentsUrdu[i] ? choice.documentsUrdu[i] : doc));
    const item = make("li");
    item.append(label);
    list.append(item);
  });
  document.getElementById("tickLabel").hidden = documents.length === 0;
  document.getElementById("source").textContent = CONFIG.checkedOn
    ? words().sourceChecked(CONFIG.checkedOn)
    : words().sourceNot;
  checkReady();
}

// Counts the unticked boxes and shows the result
function checkReady() {
  const choice = currentService().choices[choiceBox.value];
  const missing = list.querySelectorAll("input:not(:checked)").length;
  let text, colour;
  if (!choice) {
    text = words().answer; colour = "waiting";
  } else if (choice.documents.length === 0) {
    text = words().noList; colour = "waiting";
  } else if (missing === 0) {
    text = words().ready; colour = "ready";
  } else {
    text = words().missing(missing); colour = "missing";
  }
  result.textContent = text;
  result.className = colour;
  applyLink.hidden = colour !== "ready"; // Apply only when everything is ticked
  applyLink.href = "apply.html?service=" + serviceBox.value;
}

function showLanguage() {
  ["notice", "title", "serviceLabel", "tickLabel", "applyLink", "language"].forEach(function (id) {
    document.getElementById(id).textContent = words()[id];
  });
  document.body.dir = urdu ? "rtl" : "ltr";
  SERVICES.forEach(function (s, i) { serviceBox.options[i].text = urdu ? s.nameUrdu : s.name; });
  const answered = choiceBox.value; // keep the answer when the language changes
  showQuestion();
  choiceBox.value = answered;
  showChecklist();
  showNotice(urdu);
}

SERVICES.forEach(function (s) { serviceBox.add(new Option(s.name, s.id)); });
document.addEventListener("langchange", showLanguage); // the language button lives in lang.js
serviceBox.addEventListener("change", showQuestion);
choiceBox.addEventListener("change", showChecklist);
list.addEventListener("change", checkReady);
showLanguage(); // draws the page in the language chosen last time
