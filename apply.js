const form = document.getElementById("form");
const message = document.getElementById("message");
const select = document.getElementById("service");

SERVICES.forEach(function (s) { select.add(new Option(s.name, s.id)); });
const chosen = new URLSearchParams(location.search).get("service");
if (SERVICES.some(function (s) { return s.id === chosen; })) select.value = chosen;

form.addEventListener("submit", async function (event) {
  event.preventDefault(); // stop the page from reloading
  const slot = document.getElementById("slot").value;
  const file = document.getElementById("file").files[0];
  const send = document.getElementById("send");

  if (new Date(slot) < new Date()) {
    message.textContent = "Please pick a time in the future.";
    message.className = "missing";
    return;
  }
  if (file.size > 5 * 1024 * 1024) {
    message.textContent = "The file must be smaller than 5 MB.";
    message.className = "missing";
    return;
  }

  send.disabled = true; // stops double sending
  message.textContent = "Sending...";
  message.className = "";
  try {
    const code = await store.apply(select.value, slot, file);
    message.textContent = "Sent. Write down your tracking code:";
    message.className = "ready";
    document.getElementById("code").textContent = code;
    form.hidden = true;
  } catch (error) {
    message.textContent = "Not sent: " + error.message;
    message.className = "missing";
    send.disabled = false;
  }
});
