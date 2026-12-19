/* ==========================================================================
   Campus Lost & Found Board — Interactive Application Logic
   Sample data lives in memory only (no backend, login, or database).
   ========================================================================== */

(() => {
  "use strict";

  const CATEGORIES = ["All", "Electronics", "ID & Books", "Personal"];

  const CATEGORY_STYLE = {
    Electronics: "electronics",
    "ID & Books": "id-books",
    Personal: "personal",
  };

  // Minimalist inline SVG artwork so cards are instantly recognizable without image uploads
  const ITEM_ICONS = {
    calculator: `
      <svg class="item-art" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="14" y="6" width="36" height="52" rx="7" fill="currentColor" fill-opacity="0.1" />
        <rect x="20" y="13" width="24" height="13" rx="3" fill="#fff" fill-opacity="0.72" />
        <path d="M22 34h4M30 34h4M38 34h4M22 41h4M30 41h4M38 41h4M22 48h4M30 48h4" stroke-width="2.8" />
        <path d="M38 48h4" stroke-width="3.2" />
      </svg>`,
    bottle: `
      <svg class="item-art" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M25 8h14v7H25z" fill="currentColor" fill-opacity="0.14" />
        <path d="M28 8a4 4 0 0 1 8 0" />
        <rect x="19" y="18" width="26" height="39" rx="7" fill="currentColor" fill-opacity="0.12" />
        <path d="M19 30h26M19 42h26" stroke-opacity="0.4" />
        <path d="M26 24v12" stroke-opacity="0.55" />
      </svg>`,
    idcard: `
      <svg class="item-art" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="7" y="15" width="50" height="34" rx="6" fill="currentColor" fill-opacity="0.1" />
        <circle cx="22" cy="29" r="5" fill="#fff" fill-opacity="0.7" />
        <path d="M14 42c1.8-4 4.8-6 8-6s6.2 2 8 6" />
        <path d="M35 26h14M35 33h11M35 40h8" stroke-width="2.6" />
      </svg>`,
    notebook: `
      <svg class="item-art" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="15" y="8" width="36" height="48" rx="5" fill="currentColor" fill-opacity="0.1" />
        <path d="M23 8v48" stroke-opacity="0.5" />
        <path d="M11 16h7M11 25h7M11 34h7M11 43h7M11 50h7" stroke-width="2.6" />
        <path d="M30 22h14M30 29h14M30 36h9" stroke-opacity="0.75" />
      </svg>`,
    earbuds: `
      <svg class="item-art" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="11" y="17" width="42" height="32" rx="14" fill="currentColor" fill-opacity="0.1" />
        <path d="M11 30h42" />
        <rect x="25" y="27" width="14" height="6" rx="3" fill="#fff" fill-opacity="0.8" />
        <circle cx="32" cy="40" r="1.8" fill="currentColor" stroke="none" />
      </svg>`,
    bag: `
      <svg class="item-art" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M22 22v-5a10 10 0 0 1 20 0v5" />
        <path d="M14 22h36l-3 33a4 4 0 0 1-4 3.6H21a4 4 0 0 1-4-3.6L14 22Z" fill="currentColor" fill-opacity="0.11" />
        <circle cx="38" cy="34" r="3" fill="#fff" fill-opacity="0.75" />
        <path d="M23 32h5" stroke-opacity="0.45" />
      </svg>`,
    charger: `
      <svg class="item-art" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="18" y="22" width="28" height="22" rx="5" fill="currentColor" fill-opacity="0.12" />
        <path d="M25 22V12M39 22V12" stroke-width="2.8" />
        <path d="M32 44v7a6 6 0 0 0 6 6h4" />
        <path d="m33 28-4 6h6l-4 6" stroke-width="2.2" />
      </svg>`,
    keys: `
      <svg class="item-art" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="24" cy="24" r="11" fill="currentColor" fill-opacity="0.11" />
        <circle cx="21" cy="21" r="2.8" fill="#fff" fill-opacity="0.8" />
        <path d="m32 32 19 19M44 44l4-4M48 48l4-4" stroke-width="2.8" />
      </svg>`,
    umbrella: `
      <svg class="item-art" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M10 31a22 22 0 0 1 44 0Z" fill="currentColor" fill-opacity="0.12" />
        <path d="M32 9v39a5 5 0 0 1-10 0" />
        <path d="M22 31a10 10 0 0 1 20 0" stroke-opacity="0.4" />
      </svg>`,
    default: `
      <svg class="item-art" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 22 32 11l20 11v21L32 54 12 43V22Z" fill="currentColor" fill-opacity="0.1" />
        <path d="m12 22 20 11 20-11M32 33v21" />
      </svg>`,
  };

  // 6 realistic campus sample items
  const INITIAL_ITEMS = [
    {
      id: "LF-201",
      name: "TI-84 Plus CE Calculator",
      category: "Electronics",
      location: "Science Hall, Room 204",
      date: "2026-12-19",
      status: "Available",
      icon: "calculator",
      note: "Black slide cover with a small yellow chemistry sticker on the back.",
      desk: "Student Union Room 102",
    },
    {
      id: "LF-202",
      name: "Hydro Flask 32 oz Bottle (Sage Green)",
      category: "Personal",
      location: "Student Union Food Court",
      date: "2026-12-19",
      status: "Available",
      icon: "bottle",
      note: "Left near booth 4. Slight dent near the bottom rim, black straw lid.",
      desk: "Student Union Room 102",
    },
    {
      id: "LF-203",
      name: "Student ID Card — Maya L. (•••• 4821)",
      category: "ID & Books",
      location: "Main Library, 2nd Floor",
      date: "2026-12-18",
      status: "Available",
      icon: "idcard",
      note: "Found beside the quiet-zone printer. ID number masked for privacy.",
      desk: "Main Library Front Desk",
    },
    {
      id: "LF-204",
      name: "Spiral Calculus Notebook (Blue)",
      category: "ID & Books",
      location: "Engineering Atrium",
      date: "2026-12-18",
      status: "Claim Pending",
      icon: "notebook",
      note: "College-ruled 5-subject notebook with tabbed chapters and handwritten notes.",
      desk: "Main Library Front Desk",
      claimInfo: {
        name: "Sam R.",
        code: "CLM-4108",
        desk: "Main Library Front Desk",
      },
    },
    {
      id: "LF-205",
      name: "Wireless Earbuds Case (Matte White)",
      category: "Electronics",
      location: "Recreation Center Lockers",
      date: "2026-12-17",
      status: "Available",
      icon: "earbuds",
      note: "Silicone case attached with a silver carabiner clip. Turned in charged.",
      desk: "Campus Safety Office",
    },
    {
      id: "LF-206",
      name: "Canvas Tote Bag with Brass Pin",
      category: "Personal",
      location: "Bus Stop Shelter B",
      date: "2026-12-16",
      status: "Returned",
      icon: "bag",
      note: "Cream tote with navy straps and a small botanical lapel pin.",
      desk: "Student Union Room 102",
    },
  ];

  // Application state
  const state = {
    items: INITIAL_ITEMS.map((item) => ({ ...item })),
    activeCategory: "All",
    searchQuery: "",
    availableOnly: false,
    modalMode: "claim", // "claim" | "report"
    selectedClaimItemId: null,
    recentlyAddedId: null,
    nextRefNumber: 207,
    lastUndoAction: null,
    lastFocusedElement: null,
  };

  // DOM References
  const el = {
    statTotal: document.getElementById("statTotal"),
    statAvailable: document.getElementById("statAvailable"),
    statPending: document.getElementById("statPending"),
    searchInput: document.getElementById("searchInput"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    categoryButtons: document.getElementById("categoryButtons"),
    availableOnlyToggle: document.getElementById("availableOnlyToggle"),
    resultsSummary: document.getElementById("resultsSummary"),
    itemsGrid: document.getElementById("itemsGrid"),
    emptyState: document.getElementById("emptyState"),
    emptyMessage: document.getElementById("emptyMessage"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    emptyReportBtn: document.getElementById("emptyReportBtn"),
    openReportBtn: document.getElementById("openReportBtn"),
    openClaimDirectBtn: document.getElementById("openClaimDirectBtn"),

    // Banner
    confirmationBanner: document.getElementById("confirmationBanner"),
    bannerTitle: document.getElementById("bannerTitle"),
    bannerMessage: document.getElementById("bannerMessage"),
    bannerUndoBtn: document.getElementById("bannerUndoBtn"),
    bannerCloseBtn: document.getElementById("bannerCloseBtn"),

    // Modal
    modalBackdrop: document.getElementById("modalBackdrop"),
    modalEyebrow: document.getElementById("modalEyebrow"),
    modalTitle: document.getElementById("modalTitle"),
    modalTabs: document.getElementById("modalTabs"),
    tabClaim: document.getElementById("tabClaim"),
    tabReport: document.getElementById("tabReport"),
    closeModalBtn: document.getElementById("closeModalBtn"),

    // Claim form
    claimPanel: document.getElementById("claimPanel"),
    selectedItemPreview: document.getElementById("selectedItemPreview"),
    claimItemSelectWrapper: document.getElementById("claimItemSelectWrapper"),
    claimItemSelect: document.getElementById("claimItemSelect"),
    claimName: document.getElementById("claimName"),
    claimEmail: document.getElementById("claimEmail"),
    claimDesk: document.getElementById("claimDesk"),
    claimProof: document.getElementById("claimProof"),
    claimItemError: document.getElementById("claimItemError"),
    claimNameError: document.getElementById("claimNameError"),
    claimEmailError: document.getElementById("claimEmailError"),
    claimProofError: document.getElementById("claimProofError"),

    // Report form
    reportPanel: document.getElementById("reportPanel"),
    reportName: document.getElementById("reportName"),
    reportCategory: document.getElementById("reportCategory"),
    reportDate: document.getElementById("reportDate"),
    reportLocation: document.getElementById("reportLocation"),
    reportDetails: document.getElementById("reportDetails"),
    reportNameError: document.getElementById("reportNameError"),
    reportDateError: document.getElementById("reportDateError"),
    reportLocationError: document.getElementById("reportLocationError"),

    // Modal success
    modalSuccess: document.getElementById("modalSuccess"),
    successTitle: document.getElementById("successTitle"),
    successDescription: document.getElementById("successDescription"),
    successCode: document.getElementById("successCode"),
    successMeta: document.getElementById("successMeta"),
    successDoneBtn: document.getElementById("successDoneBtn"),
  };

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDate(isoDate) {
    if (!isoDate) return "Unknown date";
    const parts = isoDate.split("-");
    if (parts.length !== 3) return isoDate;
    const date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }

  function getTodayIso() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function inferIcon(name, category) {
    const lower = name.toLowerCase();
    if (/calc|ti-8|casio/.test(lower)) return "calculator";
    if (/bottle|flask|hydro|mug|tumbler|cup/.test(lower)) return "bottle";
    if (/id|card|badge|pass|license|wallet/.test(lower)) return "idcard";
    if (/book|note|binder|journal|folder|textbook/.test(lower)) return "notebook";
    if (/earbud|airpod|headphone|bud|pod/.test(lower)) return "earbuds";
    if (/bag|tote|backpack|purse|pouch/.test(lower)) return "bag";
    if (/charger|cable|adapter|power|laptop|phone|usb/.test(lower)) return "charger";
    if (/key|lanyard|fob/.test(lower)) return "keys";
    if (/umbrella|parasol/.test(lower)) return "umbrella";
    if (category === "Electronics") return "charger";
    if (category === "ID & Books") return "notebook";
    return "default";
  }

  function getStatusClass(status) {
    if (status === "Available") return "status-badge--available";
    if (status === "Claim Pending") return "status-badge--pending";
    return "status-badge--returned";
  }

  function generateClaimCode() {
    const digits = Math.floor(1000 + Math.random() * 9000);
    return `CLM-${digits}`;
  }

  function maskName(fullName) {
    const parts = fullName.trim().split(/\s+/);
    if (parts.length === 1) return parts[0];
    return `${parts[0]} ${parts[parts.length - 1][0].toUpperCase()}.`;
  }

  function getFilteredItems() {
    const query = state.searchQuery.trim().toLowerCase();
    return state.items.filter((item) => {
      const matchesCategory =
        state.activeCategory === "All" || item.category === state.activeCategory;
      const matchesAvailable =
        !state.availableOnly || item.status === "Available";
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.location.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.status.toLowerCase().includes(query) ||
        item.id.toLowerCase().includes(query) ||
        (item.note && item.note.toLowerCase().includes(query));
      return matchesCategory && matchesAvailable && matchesQuery;
    });
  }

  /* ------------------------------------------------------------------------
     Rendering
     ------------------------------------------------------------------------ */

  function renderStats() {
    const total = state.items.length;
    const available = state.items.filter((i) => i.status === "Available").length;
    const pending = state.items.filter((i) => i.status === "Claim Pending").length;

    el.statTotal.textContent = String(total);
    el.statAvailable.textContent = String(available);
    el.statPending.textContent = String(pending);
  }

  function renderCategories() {
    const html = CATEGORIES.map((cat) => {
      const count =
        cat === "All"
          ? state.items.length
          : state.items.filter((item) => item.category === cat).length;
      const isActive = state.activeCategory === cat;
      return `
        <button
          type="button"
          class="category-btn ${isActive ? "is-active" : ""}"
          data-category="${escapeHtml(cat)}"
          aria-pressed="${isActive}"
        >
          <span>${escapeHtml(cat)}</span>
          <span class="category-count">${count}</span>
        </button>
      `;
    }).join("");

    el.categoryButtons.innerHTML = html;
  }

  function renderCards() {
    const filtered = getFilteredItems();
    const total = state.items.length;

    el.resultsSummary.textContent =
      filtered.length === total
        ? `Showing all ${total} items`
        : `Showing ${filtered.length} of ${total} items`;

    if (filtered.length === 0) {
      el.itemsGrid.innerHTML = "";
      el.itemsGrid.hidden = true;
      el.emptyState.hidden = false;

      const filtersUsed = [];
      if (state.searchQuery.trim()) {
        filtersUsed.push(`“${state.searchQuery.trim()}”`);
      }
      if (state.activeCategory !== "All") {
        filtersUsed.push(`category “${state.activeCategory}”`);
      }
      if (state.availableOnly) {
        filtersUsed.push("Available only");
      }

      el.emptyMessage.textContent = filtersUsed.length
        ? `No found items match ${filtersUsed.join(" in ")}. Try clearing your filters or report an item if you just found it.`
        : "There are currently no items listed on the board.";
      return;
    }

    el.emptyState.hidden = true;
    el.itemsGrid.hidden = false;

    el.itemsGrid.innerHTML = filtered
      .map((item) => {
        const visualClass = CATEGORY_STYLE[item.category] || "personal";
        const iconSvg = ITEM_ICONS[item.icon] || ITEM_ICONS.default;
        const isAvailable = item.status === "Available";
        const isPending = item.status === "Claim Pending";
        const isNew = item.id === state.recentlyAddedId;

        let footerHtml = "";
        if (isAvailable) {
          footerHtml = `
            <button type="button" class="card-action-btn" data-claim-id="${escapeHtml(item.id)}">
              Claim this item
            </button>`;
        } else if (isPending) {
          const refText = item.claimInfo
            ? `Claim ${escapeHtml(item.claimInfo.code)} submitted by ${escapeHtml(item.claimInfo.name)}`
            : "Verification in progress";
          footerHtml = `
            <div class="card-claim-note">${refText}</div>
            <button type="button" class="card-action-btn card-action-btn--muted" disabled>
              Awaiting pickup verification
            </button>`;
        } else {
          footerHtml = `
            <button type="button" class="card-action-btn card-action-btn--muted" disabled>
              Returned to owner
            </button>`;
        }

        return `
          <article class="item-card ${isNew ? "is-new" : ""}" data-item-id="${escapeHtml(item.id)}">
            <div class="card-visual card-visual--${visualClass}">
              <span class="item-ref">${escapeHtml(item.id)}</span>
              <span class="status-badge ${getStatusClass(item.status)}">${escapeHtml(item.status)}</span>
              ${iconSvg}
            </div>
            <div class="card-body">
              <span class="card-category">${escapeHtml(item.category)}</span>
              <h3 class="card-title">${escapeHtml(item.name)}</h3>
              <ul class="card-meta">
                <li>
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10Z" />
                    <circle cx="12" cy="11" r="2" />
                  </svg>
                  <span>${escapeHtml(item.location)}</span>
                </li>
                <li>
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="16" rx="2.5" />
                    <path d="M8 3v4M16 3v4M3 10h18" />
                  </svg>
                  <span>Found ${escapeHtml(formatDate(item.date))}</span>
                </li>
              </ul>
              ${item.note ? `<p class="card-note">${escapeHtml(item.note)}</p>` : ""}
            </div>
            <div class="card-footer">
              ${footerHtml}
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderAll() {
    renderStats();
    renderCategories();
    renderCards();
    el.clearSearchBtn.hidden = el.searchInput.value.length === 0;
  }

  /* ------------------------------------------------------------------------
     Confirmation Banner
     ------------------------------------------------------------------------ */

  function showBanner({ title, message, undoAction = null }) {
    el.bannerTitle.textContent = title;
    el.bannerMessage.textContent = message;
    state.lastUndoAction = undoAction;
    el.bannerUndoBtn.hidden = !undoAction;
    el.confirmationBanner.hidden = false;
  }

  function hideBanner() {
    el.confirmationBanner.hidden = true;
    state.lastUndoAction = null;
  }

  /* ------------------------------------------------------------------------
     Modal Management (Claim & Report)
     ------------------------------------------------------------------------ */

  function clearFormErrors() {
    const errorNodes = el.modalBackdrop.querySelectorAll(".field-error");
    errorNodes.forEach((node) => {
      node.textContent = "";
    });
    const erroredFields = el.modalBackdrop.querySelectorAll(".form-field.has-error");
    erroredFields.forEach((field) => field.classList.remove("has-error"));
  }

  function setFieldError(inputEl, errorEl, message) {
    if (errorEl) errorEl.textContent = message;
    const wrapper = inputEl.closest(".form-field");
    if (wrapper) wrapper.classList.add("has-error");
  }

  function populateClaimSelect(preselectId) {
    const availableItems = state.items.filter((item) => item.status === "Available");

    if (availableItems.length === 0) {
      el.claimItemSelect.innerHTML = `<option value="">No available items to claim</option>`;
      el.claimItemSelect.disabled = true;
      el.selectedItemPreview.hidden = true;
      return;
    }

    el.claimItemSelect.disabled = false;
    el.claimItemSelect.innerHTML = availableItems
      .map(
        (item) =>
          `<option value="${escapeHtml(item.id)}">${escapeHtml(item.id)} — ${escapeHtml(item.name)}</option>`
      )
      .join("");

    if (preselectId && availableItems.some((item) => item.id === preselectId)) {
      el.claimItemSelect.value = preselectId;
      state.selectedClaimItemId = preselectId;
      updateSelectedPreview(preselectId);
    } else {
      state.selectedClaimItemId = availableItems[0].id;
      updateSelectedPreview(availableItems[0].id);
    }
  }

  function updateSelectedPreview(itemId) {
    const item = state.items.find((i) => i.id === itemId);
    if (!item) {
      el.selectedItemPreview.hidden = true;
      return;
    }
    const visualClass = CATEGORY_STYLE[item.category] || "personal";
    const iconSvg = ITEM_ICONS[item.icon] || ITEM_ICONS.default;
    el.selectedItemPreview.hidden = false;
    el.selectedItemPreview.innerHTML = `
      <div class="preview-icon card-visual--${visualClass}">
        ${iconSvg}
      </div>
      <div class="preview-info">
        <strong>${escapeHtml(item.name)}</strong>
        <span>${escapeHtml(item.id)} · ${escapeHtml(item.location)} · ${escapeHtml(formatDate(item.date))}</span>
      </div>
    `;
    if (item.desk) {
      el.claimDesk.value = item.desk;
    }
  }

  function switchModalMode(mode) {
    state.modalMode = mode;
    clearFormErrors();
    el.modalSuccess.hidden = true;
    el.modalTabs.hidden = false;

    const isClaim = mode === "claim";
    el.tabClaim.classList.toggle("is-active", isClaim);
    el.tabClaim.setAttribute("aria-selected", String(isClaim));
    el.tabReport.classList.toggle("is-active", !isClaim);
    el.tabReport.setAttribute("aria-selected", String(!isClaim));

    el.claimPanel.hidden = !isClaim;
    el.reportPanel.hidden = isClaim;

    el.modalEyebrow.textContent = isClaim ? "Claim Request" : "New Found Item";
    el.modalTitle.textContent = isClaim ? "Claim a Found Item" : "Report a Found Item";

    if (isClaim) {
      populateClaimSelect(state.selectedClaimItemId);
    } else if (!el.reportDate.value) {
      el.reportDate.value = getTodayIso();
    }
  }

  function openModal(mode, itemId = null) {
    state.lastFocusedElement = document.activeElement;
    state.selectedClaimItemId = itemId;
    el.claimPanel.reset();
    el.reportPanel.reset();
    el.reportDate.value = getTodayIso();

    switchModalMode(mode);

    el.modalBackdrop.hidden = false;
    el.modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    // Move focus to the first meaningful input
    window.requestAnimationFrame(() => {
      if (mode === "claim") {
        if (itemId) {
          el.claimName.focus();
        } else {
          el.claimItemSelect.focus();
        }
      } else {
        el.reportName.focus();
      }
    });
  }

  function closeModal() {
    el.modalBackdrop.hidden = true;
    el.modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    clearFormErrors();
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
      state.lastFocusedElement.focus();
    }
  }

  function showModalSuccess({ title, description, code, metaHtml }) {
    el.modalTabs.hidden = true;
    el.claimPanel.hidden = true;
    el.reportPanel.hidden = true;
    el.modalSuccess.hidden = false;
    el.modalEyebrow.textContent = "Confirmed";
    el.modalTitle.textContent = "All Set";

    el.successTitle.textContent = title;
    el.successDescription.textContent = description;
    el.successCode.textContent = code;
    el.successMeta.innerHTML = metaHtml;
    el.successDoneBtn.focus();
  }

  /* ------------------------------------------------------------------------
     Form Submissions
     ------------------------------------------------------------------------ */

  function handleClaimSubmit(event) {
    event.preventDefault();
    clearFormErrors();

    const itemId = el.claimItemSelect.value;
    const name = el.claimName.value.trim();
    const email = el.claimEmail.value.trim();
    const desk = el.claimDesk.value;
    const proof = el.claimProof.value.trim();

    let isValid = true;
    const targetItem = state.items.find((i) => i.id === itemId && i.status === "Available");

    if (!targetItem) {
      setFieldError(el.claimItemSelect, el.claimItemError, "Please select an available item.");
      isValid = false;
    }
    if (name.length < 2) {
      setFieldError(el.claimName, el.claimNameError, "Enter your full name.");
      isValid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFieldError(el.claimEmail, el.claimEmailError, "Enter a valid email address.");
      isValid = false;
    }
    if (proof.length < 8) {
      setFieldError(
        el.claimProof,
        el.claimProofError,
        "Add a brief identifying detail (at least 8 characters)."
      );
      isValid = false;
    }

    if (!isValid) return;

    const code = generateClaimCode();
    const previousStatus = targetItem.status;
    const previousClaimInfo = targetItem.claimInfo || null;

    targetItem.status = "Claim Pending";
    targetItem.claimInfo = {
      name: maskName(name),
      code,
      desk,
    };

    state.recentlyAddedId = null;
    renderAll();

    showModalSuccess({
      title: "Claim submitted!",
      description: `We marked "${targetItem.name}" as Claim Pending so nobody else requests it while the desk verifies your note.`,
      code,
      metaHtml: `<strong>Pickup Desk:</strong> ${escapeHtml(desk)}<br /><strong>Next step:</strong> Bring your student ID to confirm ownership.`,
    });

    showBanner({
      title: `Claim ${code} confirmed`,
      message: `Status for "${targetItem.name}" updated to Claim Pending (${desk}).`,
      undoAction: () => {
        targetItem.status = previousStatus;
        if (previousClaimInfo) {
          targetItem.claimInfo = previousClaimInfo;
        } else {
          delete targetItem.claimInfo;
        }
        renderAll();
        hideBanner();
      },
    });
  }

  function handleReportSubmit(event) {
    event.preventDefault();
    clearFormErrors();

    const name = el.reportName.value.trim();
    const category = el.reportCategory.value;
    const date = el.reportDate.value;
    const location = el.reportLocation.value.trim();
    const note = el.reportDetails.value.trim();

    let isValid = true;
    if (name.length < 3) {
      setFieldError(el.reportName, el.reportNameError, "Please enter a descriptive item name.");
      isValid = false;
    }
    if (!date) {
      setFieldError(el.reportDate, el.reportDateError, "Select the date the item was found.");
      isValid = false;
    }
    if (location.length < 3) {
      setFieldError(
        el.reportLocation,
        el.reportLocationError,
        "Please enter the building or spot where it was found."
      );
      isValid = false;
    }

    if (!isValid) return;

    const newId = `LF-${state.nextRefNumber++}`;
    const newItem = {
      id: newId,
      name,
      category,
      location,
      date,
      status: "Available",
      icon: inferIcon(name, category),
      note: note || "Submitted through the Campus Lost & Found Board.",
      desk: "Student Union Room 102",
    };

    state.items.unshift(newItem);
    state.recentlyAddedId = newId;

    // Ensure the newly posted item is visible right away
    state.activeCategory = "All";
    state.searchQuery = "";
    state.availableOnly = false;
    el.searchInput.value = "";
    el.availableOnlyToggle.checked = false;

    renderAll();

    showModalSuccess({
      title: "Found item posted!",
      description: `Thank you for helping a classmate out. "${newItem.name}" is now live at the top of the board.`,
      code: newId,
      metaHtml: `<strong>Category:</strong> ${escapeHtml(newItem.category)} &nbsp;·&nbsp; <strong>Found at:</strong> ${escapeHtml(newItem.location)}`,
    });

    showBanner({
      title: `Item ${newId} added to board`,
      message: `"${newItem.name}" is now listed as Available in ${newItem.category}.`,
      undoAction: () => {
        state.items = state.items.filter((i) => i.id !== newId);
        if (state.recentlyAddedId === newId) state.recentlyAddedId = null;
        renderAll();
        hideBanner();
      },
    });
  }

  /* ------------------------------------------------------------------------
     Event Binding
     ------------------------------------------------------------------------ */

  function bindEvents() {
    // Live search
    el.searchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderAll();
    });

    el.clearSearchBtn.addEventListener("click", () => {
      state.searchQuery = "";
      el.searchInput.value = "";
      renderAll();
      el.searchInput.focus();
    });

    // Category buttons (delegated)
    el.categoryButtons.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-category]");
      if (!btn) return;
      state.activeCategory = btn.dataset.category;
      state.recentlyAddedId = null;
      renderAll();
    });

    // Available only filter
    el.availableOnlyToggle.addEventListener("change", (e) => {
      state.availableOnly = e.target.checked;
      renderAll();
    });

    // Reset filters from empty state
    el.resetFiltersBtn.addEventListener("click", () => {
      state.searchQuery = "";
      state.activeCategory = "All";
      state.availableOnly = false;
      el.searchInput.value = "";
      el.availableOnlyToggle.checked = false;
      renderAll();
      el.searchInput.focus();
    });

    // Card "Claim this item" button (delegated)
    el.itemsGrid.addEventListener("click", (e) => {
      const claimBtn = e.target.closest("[data-claim-id]");
      if (!claimBtn) return;
      openModal("claim", claimBtn.dataset.claimId);
    });

    // Header / helper modal triggers
    el.openReportBtn.addEventListener("click", () => openModal("report"));
    el.openClaimDirectBtn.addEventListener("click", () => openModal("claim"));
    el.emptyReportBtn.addEventListener("click", () => openModal("report"));

    // Modal tabs & controls
    el.tabClaim.addEventListener("click", () => switchModalMode("claim"));
    el.tabReport.addEventListener("click", () => switchModalMode("report"));
    el.claimItemSelect.addEventListener("change", (e) => {
      state.selectedClaimItemId = e.target.value;
      updateSelectedPreview(e.target.value);
    });

    el.closeModalBtn.addEventListener("click", closeModal);
    el.successDoneBtn.addEventListener("click", closeModal);

    el.modalBackdrop.addEventListener("click", (e) => {
      if (e.target === el.modalBackdrop || e.target.hasAttribute("data-close-modal")) {
        closeModal();
      }
    });

    // Form submits
    el.claimPanel.addEventListener("submit", handleClaimSubmit);
    el.reportPanel.addEventListener("submit", handleReportSubmit);

    // Banner actions
    el.bannerCloseBtn.addEventListener("click", hideBanner);
    el.bannerUndoBtn.addEventListener("click", () => {
      if (typeof state.lastUndoAction === "function") {
        state.lastUndoAction();
      }
    });

    // Global keyboard shortcuts: "/" focuses search, Escape closes modal
    document.addEventListener("keydown", (e) => {
      const modalOpen = !el.modalBackdrop.hidden;
      if (e.key === "Escape" && modalOpen) {
        e.preventDefault();
        closeModal();
        return;
      }

      if (
        e.key === "/" &&
        !modalOpen &&
        document.activeElement.tagName !== "INPUT" &&
        document.activeElement.tagName !== "TEXTAREA" &&
        document.activeElement.tagName !== "SELECT"
      ) {
        e.preventDefault();
        el.searchInput.focus();
      }
    });
  }

  // Initialize
  renderAll();
  bindEvents();
})();
