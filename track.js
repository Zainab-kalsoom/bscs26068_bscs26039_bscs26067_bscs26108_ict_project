const result = document.getElementById("result");
let lastRow;      // the last result shown, so it can be drawn again in the other language
let lastMessage;  // or the last message

// Draws the result on the page in the language chosen now
function showResult() {
  result.textContent = "";
  if (lastMessage) {
    result.append(make("p", t(lastMessage), "missing"));
    return;
  }
  if (!lastRow) return;
  const row = lastRow;
  const style = row.status === "Confirmed" ? "ready" : row.status === "Waiting" ? "waiting" : "missing";
  result.append(make("p", t(row.status), style));
  result.append(make("p", serviceName(row.service) + ", " + niceTime(row.slot)));
  if (row.reason) result.append(make("p", t("lblReason") + row.reason));
}

document.getElementById("form").addEventListener("submit", async function (event) {
  event.preventDefault();
  const code = document.getElementById("codeInput").value.trim();
  result.textContent = t("msgChecking");
  lastRow = undefined;
  lastMessage = undefined;
  try {
    const row = await store.track(code);
    if (!row) lastMessage = "msgNoApp";
    else lastRow = row;
    showResult();
  } catch (error) {
    result.textContent = t("msgCouldNot") + errorText(error.message);
  }
});
document.addEventListener("langchange", showResult);
