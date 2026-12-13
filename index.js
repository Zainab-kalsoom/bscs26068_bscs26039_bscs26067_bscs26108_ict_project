// Home page: the "will my visit be wasted?" check, in English or Urdu.
const select = document.getElementById("service");
const list = document.getElementById("list");
const result = document.getElementById("result");
let urdu = false;

const cost = Math.round(CONFIG.travelCost + CONFIG.hoursLost * CONFIG.monthlyWage / CONFIG.workHours);

const WORDS = {
  en: {
    notice: "Student prototype, not affiliated with NADRA.",
    title: "Check before you go", serviceLabel: "Choose your service",
    tickLabel: "Tick what you already have", applyLink: "Apply now", language: "اردو",
    ready: "You are ready to apply.",
    missing: function (n) {
      return "Do not travel yet: " + n + " item(s) missing. A repeat visit can cost about Rs " + cost + " (our estimate).";
    }
  },
  ur: {
    notice: "طلبہ کا نمونہ، نادرا سے وابستہ نہیں۔",
    title: "جانے سے پہلے چیک کریں", serviceLabel: "اپنی سروس منتخب کریں",
    tickLabel: "جو چیزیں آپ کے پاس ہیں ان پر نشان لگائیں", applyLink: "ابھی درخواست دیں", language: "English",
    ready: "آپ درخواست دینے کے لیے تیار ہیں۔",
    missing: function (n) {
      return "ابھی سفر نہ کریں: " + n + " چیزیں کم ہیں۔ دوبارہ چکر پر تقریباً " + cost + " روپے خرچ ہو سکتے ہیں (ہمارا اندازہ)۔";
    }
  }
};
function words() { return urdu ? WORDS.ur : WORDS.en; }

SERVICES.forEach(function (s) { select.add(new Option(s.name, s.id)); });

function showChecklist() {
  const service = SERVICES.find(function (s) { return s.id === select.value; });
  document.getElementById("fee").textContent = service.fee;
  list.innerHTML = "";
  service.documents.forEach(function (doc, i) {
    const label = make("label");
    const box = make("input");
    box.type = "checkbox";
    label.append(box, " " + (urdu && service.documentsUrdu[i] ? service.documentsUrdu[i] : doc));
    const item = make("li");
    item.append(label);
    list.append(item);
  });
  document.getElementById("source").textContent = CONFIG.checkedOn
    ? "Source: NADRA, checked on " + CONFIG.checkedOn
    : "Source: not yet checked by the team.";
  checkReady();
}

function checkReady() {
  const missing = list.querySelectorAll("input:not(:checked)").length;
  result.textContent = missing === 0 ? words().ready : words().missing(missing);
  result.className = missing === 0 ? "ready" : "missing";
  document.getElementById("applyLink").hidden = missing !== 0;
  document.getElementById("applyLink").href = "apply.html?service=" + select.value;
}

function showLanguage() {
  ["notice", "title", "serviceLabel", "tickLabel", "applyLink", "language"].forEach(function (id) {
    document.getElementById(id).textContent = words()[id];
  });
  document.body.dir = urdu ? "rtl" : "ltr";
  SERVICES.forEach(function (s, i) { select.options[i].text = urdu ? s.nameUrdu : s.name; });
  showChecklist();
}

document.getElementById("language").addEventListener("click", function () {
  urdu = !urdu;
  showLanguage();
});
select.addEventListener("change", showChecklist);
list.addEventListener("change", checkReady);
showChecklist();
