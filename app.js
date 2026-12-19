/* ==========================================================================
   Climate Roofing Pty Ltd — Interactive Controls (Concept Preview)
   ========================================================================== */

(function () {
  "use strict";

  // Mobile nav toggle
  const header = document.querySelector(".site-header");
  const menuBtn = document.querySelector(".mobile-menu-btn");
  if (header && menuBtn) {
    menuBtn.addEventListener("click", () => {
      const open = header.classList.toggle("nav-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    header.querySelectorAll(".nav a").forEach((link) => {
      link.addEventListener("click", () => {
        header.classList.remove("nav-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Services filter tabs
  const tabs = document.querySelectorAll(".tab-btn");
  const cards = document.querySelectorAll(".card[data-category]");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.getAttribute("data-filter");
      tabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      cards.forEach((card) => {
        const cat = card.getAttribute("data-category");
        card.classList.toggle("hidden", filter !== "all" && cat !== filter);
      });
    });
  });

  // Service card quick-select
  const serviceSelect = document.getElementById("quote-service");
  const notesField = document.getElementById("quote-notes");
  document.querySelectorAll("[data-select-service]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = btn.getAttribute("data-select-service");
      if (serviceSelect && value) serviceSelect.value = value;
      document.getElementById("quote")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  // Interactive Quote Scope Builder
  const scopeState = {
    property: "Residential Home",
    service: "Metal Roofing (Colorbond)",
    job: "Roof Replacement / Re-Roof"
  };

  const summaryEl = document.getElementById("scope-summary-text");
  function updateSummary() {
    if (summaryEl) {
      summaryEl.textContent = `${scopeState.property} · ${scopeState.service} · ${scopeState.job}`;
    }
  }

  document.querySelectorAll(".choice-btn[data-group]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const group = btn.getAttribute("data-group");
      const value = btn.getAttribute("data-value");
      if (!group || !value) return;

      document.querySelectorAll(`.choice-btn[data-group="${group}"]`).forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");

      scopeState[group] = value;
      updateSummary();
    });
  });

  const applyScopeBtn = document.getElementById("apply-scope-btn");
  if (applyScopeBtn) {
    applyScopeBtn.addEventListener("click", () => {
      if (serviceSelect) {
        serviceSelect.value = scopeState.service;
      }
      if (notesField) {
        notesField.value = `Property: ${scopeState.property}\nWork Type: ${scopeState.job}\nPlease arrange a roof inspection / quote.`;
      }
      document.getElementById("quote")?.scrollIntoView({ behavior: "smooth" });
    });
  }

  // Preview quote form validation
  const form = document.getElementById("quote-form");
  const successBox = document.getElementById("quote-success");
  if (form && successBox) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const name = document.getElementById("quote-name").value.trim();
      const service = serviceSelect ? serviceSelect.value : "Roofing Enquiry";
      const refCode = "CR-" + Math.floor(1000 + Math.random() * 9000);

      successBox.innerHTML =
        `<strong>Preview request captured (${refCode}).</strong> Thanks, ${escapeHtml(name)} — ` +
        `on the live website, this enquiry for <strong>${escapeHtml(service)}</strong> ` +
        `will go straight to info@climateroofing.net.au.`;
      successBox.classList.add("visible");
      form.reset();
    });
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }
})();
