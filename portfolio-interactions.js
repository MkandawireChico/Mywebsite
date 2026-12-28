/* Unified destination-window behaviour for the portfolio.
   The top-level page owns one centred dialog. Pages loaded inside its iframe
   navigate inside that same window instead of creating nested dialogs. */
(function () {
  if (window.self !== window.top) return;
  var dialog = document.getElementById("destination-dialog");
  if (!dialog) return;
  var frame = dialog.querySelector("iframe");
  var closeButton = dialog.querySelector(".destination-dialog-close");
  var sectionPages = {
    top: "index.html", work: "projects.html", projects: "projects.html",
    experience: "experience.html", skills: "skills.html", about: "about.html",
    education: "education.html", contact: "contact.html"
  };
  function openDestination(url) {
    var target = new URL(url, window.location.href);
    if (target.origin !== window.location.origin) return false;
    frame.src = target.href;
    if (!dialog.open) dialog.showModal();
    if (closeButton) closeButton.focus();
    return true;
  }
  function closeDestination() {
    if (dialog.open) dialog.close();
    frame.src = "about:blank";
  }
  document.addEventListener("click", function (event) {
    var link = event.target.closest("a[href]");
    if (!link || link.classList.contains("skip-link")) return;
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (link.hasAttribute("download") || (link.target && link.target !== "_self")) return;
    var rawHref = link.getAttribute("href") || "";
    if (!rawHref || /^(mailto:|tel:|https?:)/i.test(rawHref)) return;
    if (rawHref.startsWith("#")) {
      var section = rawHref.slice(1);
      if (!sectionPages[section]) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      openDestination(sectionPages[section]);
      return;
    }
    var target;
    try { target = new URL(rawHref, window.location.href); } catch (_) { return; }
    if (target.origin !== window.location.origin || !/\.html?$/i.test(target.pathname)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    openDestination(target.href);
  }, true);
  if (closeButton) closeButton.addEventListener("click", closeDestination);
  dialog.addEventListener("click", function (event) { if (event.target === dialog) closeDestination(); });
  dialog.addEventListener("close", function () { frame.src = "about:blank"; });
})();