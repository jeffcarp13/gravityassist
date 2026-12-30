// Counts that this page was opened: which page, and the ?from= tag of the link that brought the visitor.
// No cookies, no visit code, nothing kept in the browser. privacy.html says what we count: change it first.
try {
  if (location.hostname === "gravityassist.studio" && !window.leaving) {
    const tag = new URLSearchParams(location.search).get("from") || "";
    fetch("https://maxperday.gravityassist.studio/api/visit", {
      method: "POST", keepalive: true, credentials: "omit", mode: "no-cors",
      body: JSON.stringify({ n: "site_view", p: document.currentScript.dataset.count, s: /^[a-z0-9-]{1,40}$/i.test(tag) ? tag : "" }),
    }).catch(() => {});
  }
} catch {}
