const message = document.getElementById("message");
const loginForm = document.getElementById("loginForm");
const desk = document.getElementById("desk");
const visitService = document.getElementById("visitService");

SERVICES.forEach(function (s) { visitService.add(new Option(urdu ? s.nameUrdu : s.name, s.id)); });

// 20 made-up visits so the dashboard is not empty. They are always labelled.
const REASONS = ["Missing document", "Wrong or old document", "System down", "Staff unavailable", "Other"];
const SIMULATED = [].concat(
  Array(9).fill(""), Array(5).fill(REASONS[0]), Array(3).fill(REASONS[1]),
  Array(2).fill(REASONS[2]), [REASONS[3]]
).map(function (reason) { return { reason: reason, wait_hours: 2 }; });

// Runs a task and shows any error on the page
async function safely(task) {
  try {
    message.textContent = "";
    await task();
  } catch (error) {
    message.textContent = errorText(error.message);
    message.className = "missing";
  }
}

async function openDesk() {
  loginForm.hidden = true;
  desk.hidden = false;
  await showApplications();
  await showDashboard();
  await showStatusForm();
}

async function showApplications() {
  const rows = await store.applications();
  const box = document.getElementById("applications");
  box.textContent = rows.length ? "" : t("stNoApps");
  rows.forEach(function (row) { box.append(card(row)); });
}

function card(row) {
  const el = make("div", "", "card");
  el.append(make("strong", row.code + ": " + serviceName(row.service)));
  el.append(make("p", niceTime(row.slot) + " | " + t(row.status) + (row.reason ? " (" + row.reason + ")" : "")));

  const view = make("button", t("btnViewFile"), "plain");
  view.addEventListener("click", function () {
    safely(async function () {
      const url = await store.fileLink(row.file_path);
      if (ONLINE) {
        // The link works for 60 seconds
        const link = make("a", t("lnkOpenFile"), "button");
        link.href = url;
        link.target = "_blank";
        view.replaceWith(link);
      } else {
        const frame = make(url.startsWith("data:image") ? "img" : "iframe", "", "preview");
        frame.src = url;
        view.replaceWith(frame);
      }
    });
  });

  const reason = make("input");
  reason.type = "text";
  reason.placeholder = t("phReason");

  const confirm = make("button", t("btnConfirm"));
  confirm.addEventListener("click", function () {
    safely(async function () {
      await store.decide(row.id, "Confirmed", null);
      await showApplications();
    });
  });

  const fix = make("button", t("Fix this first"), "danger");
  fix.addEventListener("click", function () {
    safely(async function () {
      if (!reason.value.trim()) throw new Error(t("errNeedReason"));
      await store.decide(row.id, "Fix this first", reason.value.trim());
      await showApplications();
    });
  });

  el.append(view, reason, confirm, fix);
  return el;
}

// Draws one bar for each reason. The longest bar is the most common reason.
function drawBars(chart, visits) {
  const counts = REASONS.map(function (r) {
    return visits.filter(function (v) { return v.reason === r; }).length;
  });
  const biggest = Math.max.apply(null, counts) || 1;
  chart.textContent = "";
  REASONS.forEach(function (r, i) {
    chart.append(make("div", t(r) + ": " + counts[i]));
    const bar = make("div", "", "bar");
    bar.style.width = (100 * counts[i] / biggest) + "%";
    chart.append(bar);
  });
}

async function showDashboard() {
  const rows = await store.visits();
  // Keep what staff recorded apart from what citizens reported
  const real = rows.filter(function (v) { return v.source !== "citizen"; });
  const reports = rows.filter(function (v) { return v.source === "citizen"; });

  const all = SIMULATED.concat(real);
  const repeats = all.filter(function (v) { return v.reason; });
  const hourly = CONFIG.monthlyWage / CONFIG.workHours;
  const wasted = repeats.reduce(function (sum, v) {
    return sum + CONFIG.travelCost + Number(v.wait_hours) * hourly;
  }, 0);

  document.getElementById("simNote").textContent = t("stSim", SIMULATED.length, real.length);

  const stats = document.getElementById("stats");
  stats.textContent = "";
  stats.append(make("p", t("stOne", Math.round(100 * (all.length - repeats.length) / all.length))));
  stats.append(make("p", t("stCost", Math.round(wasted).toLocaleString("en-US"))));
  drawBars(document.getElementById("chart"), repeats);

  document.getElementById("reportNote").textContent = t("stReports", reports.length);
  drawBars(document.getElementById("reportChart"), reports);
}

// Fills the notice form with what is posted now
async function showStatusForm() {
  const row = await store.getStatus();
  if (!row) return;
  document.getElementById("status").value = row.status;
  document.getElementById("statusMessage").value = row.message;
}

document.getElementById("statusForm").addEventListener("submit", function (event) {
  event.preventDefault();
  const saved = document.getElementById("statusSaved");
  saved.textContent = "";
  delete saved.dataset.t;
  safely(async function () {
    await store.setStatus(document.getElementById("status").value,
                          document.getElementById("statusMessage").value.trim());
    saved.dataset.t = "stSaved"; // so it changes language with the page
    saved.textContent = t("stSaved");
  });
});

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();
  safely(async function () {
    await store.login(document.getElementById("email").value, document.getElementById("password").value);
    document.getElementById("password").value = "";
    await openDesk();
  });
});
document.getElementById("logout").addEventListener("click", async function () {
  await store.logout();
  location.reload();
});
document.getElementById("refresh").addEventListener("click", function () {
  safely(showApplications);
});
document.getElementById("visitForm").addEventListener("submit", function (event) {
  event.preventDefault();
  safely(async function () {
    await store.addVisit({
      service: visitService.value,
      reason: document.getElementById("outcome").value,
      wait_hours: Number(document.getElementById("wait").value)
    });
    await showDashboard();
  });
});

// Already logged in? Go straight to the desk.
function showLoginHint() {
  if (!ONLINE && desk.hidden && !message.className) message.textContent = t("demoLogin");
}
// When the language changes, redraw the parts that were made by this script
document.addEventListener("langchange", function () {
  SERVICES.forEach(function (s, i) { visitService.options[i].text = urdu ? s.nameUrdu : s.name; });
  if (!desk.hidden) { safely(showApplications); safely(showDashboard); }
  else if (message.textContent && !message.className) message.textContent = t("demoLogin");
});
safely(async function () {
  if (await store.isLoggedIn()) await openDesk();
}).then(showLoginHint); // the hint is shown after the page has checked the login
