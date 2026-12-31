// Counts that this page was opened and that a button marked data-press was used, with the ?from= tag of the link that brought the visitor.
// No cookies, no visit code, nothing from the form, nothing kept in the browser. privacy.html says what we count: change it first.
try {
  if (location.hostname === "gravityassist.studio" && !window.leaving) {
    const tag = new URLSearchParams(location.search).get("from") || "";
    const count = (n, p) => {
      fetch("https://maxperday.gravityassist.studio/api/visit", {
        method: "POST", keepalive: true, credentials: "omit", mode: "no-cors",
        body: JSON.stringify({ n, p, s: /^[a-z0-9-]{1,40}$/i.test(tag) ? tag : "" }),
      }).catch(() => {});
    };
    count("site_view", document.currentScript.dataset.count);
    document.querySelectorAll("a[data-press]").forEach((a) => a.addEventListener("click", () => count("site_press", a.dataset.press)));
    // A form counts only when it is really sent.
    document.querySelectorAll("form[data-press]").forEach((form) => form.addEventListener("submit", (event) => { if (!event.defaultPrevented) count("site_press", form.dataset.press); }));
  }
} catch {}
