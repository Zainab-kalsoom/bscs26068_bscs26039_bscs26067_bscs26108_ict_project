// The "database layer". Every page saves and reads data through this file.
// If config.js has a Supabase address and key, data is stored online.
// If not, it is stored in this browser only (DEMO MODE).

const ONLINE = SUPABASE.url !== "" && SUPABASE.key !== "";
const db = ONLINE && window.supabase
  ? window.supabase.createClient(SUPABASE.url, SUPABASE.key)
  : null;

function readLocal(key) {
  return JSON.parse(localStorage.getItem(key) || "[]");
}
function writeLocal(key, rows) {
  localStorage.setItem(key, JSON.stringify(rows));
}
function check(response) {
  if (response.error) throw new Error(response.error.message);
  return response.data;
}
function needDb() {
  if (!db) throw new Error("Cannot reach the database. Check your internet and refresh.");
}
function fileToText(file) {
  return new Promise(function (resolve) {
    const reader = new FileReader();
    reader.onload = function () { resolve(reader.result); };
    reader.readAsDataURL(file);
  });
}

const store = {
  // ---------- citizen ----------
  async apply(service, slot, file) {
    const code = crypto.randomUUID().slice(0, 8).toUpperCase();
    const row = { code: code, service: service, slot: new Date(slot).toISOString(), file_path: code };
    if (ONLINE) {
      needDb();
      check(await db.storage.from("documents").upload(code, file));
      check(await db.from("applications").insert(row));
    } else {
      if (file.size > 1024 * 1024) throw new Error("Demo mode accepts files up to 1 MB.");
      const rows = readLocal("applications");
      rows.push({ ...row, id: Date.now(), status: "Waiting", reason: null,
                  file_path: await fileToText(file) });
      writeLocal("applications", rows);
    }
    return code;
  },

  async track(code) {
    if (ONLINE) {
      needDb();
      return check(await db.rpc("track", { p_code: code }))[0];
    }
    return readLocal("applications").find(function (r) { return r.code === code.toUpperCase(); });
  },

  // ---------- staff ----------
  async isLoggedIn() {
    if (ONLINE) {
      needDb();
      return check(await db.auth.getSession()).session !== null;
    }
    return sessionStorage.getItem("demoStaff") === "yes";
  },
  async login(email, password) {
    if (ONLINE) {
      needDb();
      check(await db.auth.signInWithPassword({ email: email, password: password }));
    } else {
      sessionStorage.setItem("demoStaff", "yes");
    }
  },
  async logout() {
    if (ONLINE) await db.auth.signOut();
    sessionStorage.removeItem("demoStaff");
  },
  async applications() {
    if (ONLINE) return check(await db.from("applications").select("*").order("id", { ascending: false }));
    return readLocal("applications").reverse();
  },
  async decide(id, status, reason) {
    if (ONLINE) {
      check(await db.from("applications").update({ status: status, reason: reason }).eq("id", id));
    } else {
      const rows = readLocal("applications");
      const row = rows.find(function (r) { return r.id === id; });
      row.status = status;
      row.reason = reason;
      writeLocal("applications", rows);
    }
  },
  async fileLink(path) {
    if (ONLINE) return check(await db.storage.from("documents").createSignedUrl(path, 60)).signedUrl;
    return path; // in demo mode the file itself is stored here
  },

  // ---------- visit log ----------
  async addVisit(visit) {
    if (ONLINE) check(await db.from("visit_logs").insert(visit));
    else writeLocal("visits", readLocal("visits").concat(visit));
  },
  async visits() {
    if (ONLINE) return check(await db.from("visit_logs").select("*"));
    return readLocal("visits");
  }
};

// ---------- small helpers used by several pages ----------
function serviceName(id) {
  const s = SERVICES.find(function (x) { return x.id === id; });
  return s ? s.name : id;
}
function niceTime(value) {
  return new Date(value).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" });
}
// Makes a new element. textContent is used so typed text can never run as code.
function make(tag, text, className) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  if (className) el.className = className;
  return el;
}
function showMode() {
  const el = document.getElementById("mode");
  if (el && !ONLINE) el.textContent = "Demo mode: data stays in this browser only.";
}
showMode();
