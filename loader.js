// The online database library is only needed when config.js has a Supabase address.
// In demo mode we skip it, so the page never waits for a slow download on a phone.
if (typeof SUPABASE !== "undefined" && SUPABASE.url !== "" && SUPABASE.key !== "") {
  document.write('<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"><\/script>');
}
