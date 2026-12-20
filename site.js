// Builds the mailto link in the browser so the address is not sitting
// in the page HTML for simple scrapers. Without JavaScript the button
// falls back to the LinkedIn profile.
(function () {
  var link = document.getElementById("contact-link");
  if (!link) return;
  var user = ["vasyl", "yablonskyy"].join(".");
  var host = ["gmail", "com"].join(".");
  link.href = "mailto:" + user + "@" + host + "?subject=" + encodeURIComponent("Hello from your website");
  link.removeAttribute("target");
  link.removeAttribute("rel");
})();
