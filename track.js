const result = document.getElementById("result");

document.getElementById("form").addEventListener("submit", async function (event) {
  event.preventDefault();
  const code = document.getElementById("codeInput").value.trim();
  result.textContent = "Checking...";
  try {
    const row = await store.track(code);
    result.textContent = "";
    if (!row) {
      result.append(make("p", "No application has this code. Check the letters and try again.", "missing"));
      return;
    }
    const style = row.status === "Confirmed" ? "ready" : row.status === "Waiting" ? "waiting" : "missing";
    result.append(make("p", row.status, style));
    result.append(make("p", serviceName(row.service) + ", " + niceTime(row.slot)));
    if (row.reason) result.append(make("p", "Reason: " + row.reason));
  } catch (error) {
    result.textContent = "Could not check: " + error.message;
  }
});
