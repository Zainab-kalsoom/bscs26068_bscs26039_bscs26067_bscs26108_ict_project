const form = document.getElementById("form");
const message = document.getElementById("message");
const select = document.getElementById("service");

SERVICES.forEach(function (s) { select.add(new Option(urdu ? s.nameUrdu : s.name, s.id)); });
showNotice(urdu);
document.addEventListener("langchange", function () {
  SERVICES.forEach(function (s, i) { select.options[i].text = urdu ? s.nameUrdu : s.name; });
  showNotice(urdu);
});
const chosen = new URLSearchParams(location.search).get("service");
if (SERVICES.some(function (s) { return s.id === chosen; })) select.value = chosen;

form.addEventListener("submit", async function (event) {
  event.preventDefault(); // stop the page from reloading
  const slot = document.getElementById("slot").value;
  const file = document.getElementById("file").files[0];
  const send = document.getElementById("send");

  if (new Date(slot) < new Date()) {
    message.textContent = t("msgFuture");
    message.className = "missing";
    return;
  }
  if (file.size > 5 * 1024 * 1024) {
    message.textContent = t("msgBig");
    message.className = "missing";
    return;
  }

  send.disabled = true; // stops double sending
  message.textContent = t("msgSending");
  message.className = "";
  try {
    const code = await store.apply(select.value, slot, file);
    message.textContent = t("msgSent");
    message.className = "ready";
    document.getElementById("code").textContent = code;
    form.hidden = true;
  } catch (error) {
    message.textContent = t("msgNotSent") + errorText(error.message);
    message.className = "missing";
    send.disabled = false;
  }
});
