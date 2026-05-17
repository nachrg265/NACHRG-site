// Shared router + page renderer used by all three design directions.
// Each direction provides a Pages object: { home, about, past, future, articles, article, resources, membership, contact }
// and a Layout function wrapping page content with site chrome.

(function () {
  const VALID = new Set([
    "home", "about", "past", "future",
    "articles", "article", "resources",
    "membership", "contact", "mockup",
  ]);

  function parseHash() {
    const raw = (location.hash || "#home").replace(/^#\/?/, "");
    const [page, ...rest] = raw.split("/");
    const key = VALID.has(page) ? page : "home";
    return { page: key, param: rest.join("/") };
  }

  window.NACHRG_ROUTER = {
    init(opts) {
      const { Layout, Pages, mount, afterRender } = opts;
      const root = document.querySelector(mount);

      function render() {
        const { page, param } = parseHash();
        const fn = Pages[page] || Pages.home;
        const inner = fn(param);
        root.innerHTML = Layout({ page, content: inner });
        // scroll to top on nav
        window.scrollTo({ top: 0, behavior: "instant" });
        // wire forms
        root.querySelectorAll("form[data-form]").forEach((f) => {
          f.addEventListener("submit", (e) => {
            e.preventDefault();
            const kind = f.getAttribute("data-form");
            const success = f.querySelector("[data-form-success]");
            if (success) {
              f.querySelectorAll("input, textarea, select, button").forEach((el) => (el.disabled = true));
              success.hidden = false;
              success.scrollIntoView({ block: "nearest", behavior: "smooth" });
            } else {
              alert(`Thank you — your ${kind} has been received.`);
            }
          });
        });
        if (typeof afterRender === "function") {
          try { afterRender({ page, param }); } catch (e) { console.error(e); }
        }
      }

      window.addEventListener("hashchange", render);
      render();
    },
  };
})();
