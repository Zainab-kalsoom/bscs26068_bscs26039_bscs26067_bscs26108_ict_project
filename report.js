// Report page: a citizen says why a visit was wasted. No name is asked.
const form = document.getElementById("form");
const message = document.getElementById("message");
const serviceBox = document.getElementById("service");

SERVICES.forEach(function (s) { serviceBox.add(new Option(urdu ? s.nameUrdu : s.name, s.id)); });
document.addEventListener("langchange", function () {
  SERVICES.forEach(function (s, i) { serviceBox.options[i].text = urdu ? s.nameUrdu : s.name; });
});

form.addEventListener("submit", async function (event) {
  event.preventDefault(); // stop the page from reloading
  const send = document.getElementById("send");
  send.disabled = true;   // stops double sending
  message.textContent = t("msgSending");
  message.className = "";
  try {
    await store.addReport({
      service: serviceBox.value,
      reason: document.getElementById("reason").value,
      wait_hours: Number(document.getElementById("wait").value)
    });
    message.textContent = t("msgThanks");
    message.className = "ready";
    form.hidden = true;
  } catch (error) {
    message.textContent = t("msgNotSent") + errorText(error.message);
    message.className = "missing";
    send.disabled = false;
  }
});
