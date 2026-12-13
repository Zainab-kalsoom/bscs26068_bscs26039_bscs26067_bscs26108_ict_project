const message = document.getElementById("message");
const loginForm = document.getElementById("loginForm");
const desk = document.getElementById("desk");
const visitService = document.getElementById("visitService");

SERVICES.forEach(function (s) { visitService.add(new Option(s.name, s.id)); });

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
    message.textContent = error.message;
    message.className = "missing";
  }
}

async function openDesk() {
  loginForm.hidden = true;
  desk.hidden = false;
  await showApplications();
  await showDashboard();
}

async function showApplications() {
  const rows = await store.applications();
  const box = document.getElementById("applications");
  box.textContent = rows.length ? "" : "No applications yet.";
  rows.forEach(function (row) { box.append(card(row)); });
}

function card(row) {
  const el = make("div", "", "card");
  el.append(make("strong", row.code + ": " + serviceName(row.service)));
  el.append(make("p", niceTime(row.slot) + " | " + row.status + (row.reason ? " (" + row.reason + ")" : "")));

  const view = make("button", "View sample file", "plain");
  view.addEventListener("click", function () {
    safely(async function () {
      const url = await store.fileLink(row.file_path);
      if (ONLINE) {
        // The link works for 60 seconds
        const link = make("a", "Open file in a new tab", "button");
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
  reason.placeholder = "Reason, if something must be fixed";

  const confirm = make("button", "Confirm");
  confirm.addEventListener("click", function () {
    safely(async function () {
      await store.decide(row.id, "Confirmed", null);
      await showApplications();
    });
  });

  const fix = make("button", "Fix this first", "danger");
  fix.addEventListener("click", function () {
    safely(async function () {
      if (!reason.value.trim()) throw new Error("Type a reason first.");
      await store.decide(row.id, "Fix this first", reason.value.trim());
      await showApplications();
    });
  });

  el.append(view, reason, confirm, fix);
  return el;
}

async function showDashboard() {
  const real = await store.visits();
  const all = SIMULATED.concat(real);
  const repeats = all.filter(function (v) { return v.reason; });
  const hourly = CONFIG.monthlyWage / CONFIG.workHours;
  const wasted = repeats.reduce(function (sum, v) {
    return sum + CONFIG.travelCost + Number(v.wait_hours) * hourly;
  }, 0);

  document.getElementById("simNote").textContent =
    "Simulated data: " + SIMULATED.length + " made-up visits plus " + real.length + " recorded in this prototype.";

  const stats = document.getElementById("stats");
  stats.textContent = "";
  stats.append(make("p", "Finished in one visit: " + Math.round(100 * (all.length - repeats.length) / all.length) + "%"));
  stats.append(make("p", "Estimated cost of wasted visits: Rs " + Math.round(wasted).toLocaleString("en-US")));

  const counts = REASONS.map(function (r) {
    return repeats.filter(function (v) { return v.reason === r; }).length;
  });
  const biggest = Math.max.apply(null, counts) || 1;
  const chart = document.getElementById("chart");
  chart.textContent = "";
  REASONS.forEach(function (r, i) {
    chart.append(make("div", r + ": " + counts[i]));
    const bar = make("div", "", "bar");
    bar.style.width = (100 * counts[i] / biggest) + "%"; // longest bar = 100%
    chart.append(bar);
  });
}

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
if (!ONLINE) message.textContent = "Demo mode: leave both boxes empty and press Log in.";
safely(async function () {
  if (await store.isLoggedIn()) await openDesk();
});
