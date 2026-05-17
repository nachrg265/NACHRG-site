// Vanilla tweaks panel for the Warm direction.
// Follows the host edit-mode protocol so the toolbar "Tweaks" toggle controls it.

(function () {
  const KEY = "nachrg_warm_tweaks_v1";

  // Defaults (mutable on disk by host via __edit_mode_set_keys + EDITMODE markers)
  const DEFAULTS = /*EDITMODE-BEGIN*/{
    "hero": "indigo",
    "palette": "original",
    "font": "fraunces",
    "density": "spacious"
  }/*EDITMODE-END*/;

  // Try to read saved tweaks from localStorage as well (host edits trump these on reload via the file)
  function loadSaved() {
    try {
      const raw = localStorage.getItem(KEY);
      return raw ? { ...DEFAULTS, ...JSON.parse(raw) } : { ...DEFAULTS };
    } catch (e) { return { ...DEFAULTS }; }
  }
  function saveLocal(state) {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch(e) {}
  }

  const STATE = loadSaved();
  window.NACHRG_TWEAKS = STATE;

  // ------- Apply tweak attributes to <html> for CSS to pick up -------
  function apply() {
    const root = document.documentElement;
    root.setAttribute("data-hero", STATE.hero);
    root.setAttribute("data-palette", STATE.palette);
    root.setAttribute("data-font", STATE.font);
    root.setAttribute("data-density", STATE.density);
  }
  apply();

  // ------- Set a tweak + re-apply + persist + re-render route if hero changed -------
  function setTweak(key, value) {
    STATE[key] = value;
    apply();
    saveLocal(STATE);
    // Persist to disk via host
    try {
      window.parent.postMessage({ type: "__edit_mode_set_keys", edits: { [key]: value } }, "*");
    } catch (e) {}
    // Hero changes need a re-render of the home page (variant chosen at template time)
    if (key === "hero" && /^#?(home|)$/.test(location.hash.replace(/^#\/?/, ""))) {
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    }
  }

  // ------- UI -------
  function mount() {
    if (document.getElementById("tweaks-panel")) return;

    const panel = document.createElement("div");
    panel.id = "tweaks-panel";
    panel.className = "tw";
    panel.setAttribute("hidden", "");
    panel.innerHTML = `
      <div class="tw__head">
        <div>
          <div class="tw__eyebrow">Tweaks</div>
          <div class="tw__title">Try directions</div>
        </div>
        <button class="tw__close" aria-label="Close tweaks">×</button>
      </div>
      <div class="tw__body">
        <div class="tw__section">
          <div class="tw__label">Hero variant</div>
          <div class="tw__radio" data-key="hero">
            ${["indigo","cream","vermillion"].map(v => `
              <button class="tw__opt ${STATE.hero===v?"is-active":""}" data-value="${v}">
                <span class="tw__swatch tw__swatch--hero-${v}"></span>
                <span>${v}</span>
              </button>`).join("")}
          </div>
        </div>
        <div class="tw__section">
          <div class="tw__label">Palette</div>
          <div class="tw__radio" data-key="palette">
            ${[
              ["original", ["#2b3da8","#f0b51b","#d23a2c","#2f8a4a"]],
              ["dusk",     ["#3a2456","#e69b3c","#b73a4e","#3a7a5e"]],
              ["earth",    ["#5a3a1a","#d9a64f","#7a3a26","#4a6a3a"]],
            ].map(([v, colors]) => `
              <button class="tw__opt tw__opt--pal ${STATE.palette===v?"is-active":""}" data-value="${v}">
                <span class="tw__pal">
                  ${colors.map(c=>`<span style="background:${c}"></span>`).join("")}
                </span>
                <span>${v}</span>
              </button>`).join("")}
          </div>
        </div>
        <div class="tw__section">
          <div class="tw__label">Heading font</div>
          <div class="tw__radio tw__radio--col" data-key="font">
            ${[
              ["fraunces","Fraunces"],
              ["playfair","Playfair Display"],
              ["dm-serif","DM Serif Display"],
            ].map(([v,l]) => `
              <button class="tw__opt tw__opt--font ${STATE.font===v?"is-active":""}" data-value="${v}" style="font-family: var(--font-${v});">
                <span>${l}</span>
                <span class="tw__sample" style="font-family: var(--font-${v});">Aa</span>
              </button>`).join("")}
          </div>
        </div>
        <div class="tw__section">
          <div class="tw__label">Density</div>
          <div class="tw__radio" data-key="density">
            ${[
              ["spacious","Spacious"],
              ["compact","Compact"],
            ].map(([v,l]) => `
              <button class="tw__opt ${STATE.density===v?"is-active":""}" data-value="${v}">
                <span>${l}</span>
              </button>`).join("")}
          </div>
        </div>
        <div class="tw__foot">
          <button class="tw__reset">Reset to defaults</button>
        </div>
      </div>
    `;
    document.body.appendChild(panel);

    panel.querySelectorAll("[data-key]").forEach(group => {
      const key = group.getAttribute("data-key");
      group.addEventListener("click", (e) => {
        const opt = e.target.closest(".tw__opt");
        if (!opt) return;
        const v = opt.getAttribute("data-value");
        group.querySelectorAll(".tw__opt").forEach(b => b.classList.toggle("is-active", b === opt));
        setTweak(key, v);
      });
    });

    panel.querySelector(".tw__close").addEventListener("click", () => {
      panel.setAttribute("hidden", "");
      try { window.parent.postMessage({ type: "__edit_mode_dismissed" }, "*"); } catch (e) {}
    });
    panel.querySelector(".tw__reset").addEventListener("click", () => {
      Object.keys(DEFAULTS).forEach(k => setTweak(k, DEFAULTS[k]));
      // Refresh button states
      panel.querySelectorAll("[data-key]").forEach(group => {
        const key = group.getAttribute("data-key");
        group.querySelectorAll(".tw__opt").forEach(b => {
          b.classList.toggle("is-active", b.getAttribute("data-value") === STATE[key]);
        });
      });
    });

    // Edit-mode protocol
    window.addEventListener("message", (e) => {
      const t = e?.data?.type;
      if (t === "__activate_edit_mode") panel.removeAttribute("hidden");
      else if (t === "__deactivate_edit_mode") panel.setAttribute("hidden", "");
    });
    try { window.parent.postMessage({ type: "__edit_mode_available" }, "*"); } catch (e) {}
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
