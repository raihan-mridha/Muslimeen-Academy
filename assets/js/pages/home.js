/**
 * Muslimeen Academy — Homepage interactions
 * Uses native <dialog>, accessible ARIA tabs, event delegation, and data-* hooks.
 */

const SEARCH_ITEMS = [
  { title: "Quran", meta: "Recitation, Tajweed & Memorization", href: "#categories" },
  { title: "Hadith", meta: "Prophetic Traditions", href: "#categories" },
  { title: "Fiqh", meta: "Islamic Jurisprudence", href: "#categories" },
  { title: "Aqeedah", meta: "Foundations of Faith", href: "#categories" },
  { title: "Seerah", meta: "Prophetic Biography", href: "#categories" },
  { title: "Tafsir", meta: "Quranic Explanation", href: "#categories" },
  { title: "Islamic History", meta: "Heritage & Civilization", href: "#categories" },
  { title: "Arabic Language", meta: "Reading, Grammar & Fluency", href: "#categories" },
  { title: "Others", meta: "Special Seminars & Workshops", href: "#categories" },
  { title: "4 Types of Classes", meta: "Live & Recorded Formats", href: "#class-types" },
  { title: "Become a Mentor", meta: "Join Our Teaching Team", href: "#mentor" },
];

/**
 * Wire native <dialog> triggers, backdrop close, and close actions.
 * @param {AbortSignal} signal
 */
function initDialogs(signal) {
  document.addEventListener(
    "click",
    (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const openBtn = target.closest('[data-action="open-dialog"]');
      if (openBtn) {
        const name = openBtn.getAttribute("data-dialog-target");
        const dialog = document.querySelector(`[data-dialog="${name}"]`);
        if (dialog instanceof HTMLDialogElement && !dialog.open) {
          dialog.showModal();
          const searchInput = dialog.querySelector("[data-search-input]");
          if (searchInput instanceof HTMLInputElement) {
            searchInput.focus();
          }
        }
        return;
      }

      const closeEl = target.closest('[data-action="close-dialog"]');
      if (closeEl) {
        const dialog = closeEl.closest("dialog");
        if (dialog instanceof HTMLDialogElement && dialog.open) {
          dialog.close();
        }
        return;
      }

      if (target instanceof HTMLDialogElement && target.open) {
        const rect = target.getBoundingClientRect();
        const clickedOutside =
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom;
        if (clickedOutside) {
          target.close();
        }
      }
    },
    { signal }
  );
}

/**
 * Render filtered course search links safely with textContent.
 * @param {HTMLElement} listEl
 * @param {HTMLElement} emptyEl
 * @param {string} query
 */
function renderSearchResults(listEl, emptyEl, query) {
  const normalized = query.trim().toLowerCase();
  const matches = normalized
    ? SEARCH_ITEMS.filter(
        (item) =>
          item.title.toLowerCase().includes(normalized) ||
          item.meta.toLowerCase().includes(normalized)
      )
    : SEARCH_ITEMS.slice(0, 6);

  listEl.replaceChildren();
  emptyEl.hidden = matches.length > 0;

  for (const item of matches) {
    const li = document.createElement("li");
    const link = document.createElement("a");
    link.className = "search-box__item";
    link.href = item.href;
    link.setAttribute("data-action", "close-dialog");

    const titleSpan = document.createElement("span");
    titleSpan.textContent = item.title;

    const metaSpan = document.createElement("span");
    metaSpan.className = "search-box__item-meta";
    metaSpan.textContent = item.meta;

    link.append(titleSpan, metaSpan);
    li.append(link);
    listEl.append(li);
  }
}

/**
 * Initialize live search inside the search dialog.
 * @param {AbortSignal} signal
 */
function initSearch(signal) {
  const inputEl = document.querySelector("[data-search-input]");
  const listEl = document.querySelector("[data-search-results]");
  const emptyEl = document.querySelector("[data-search-empty]");

  if (
    !(inputEl instanceof HTMLInputElement) ||
    !(listEl instanceof HTMLElement) ||
    !(emptyEl instanceof HTMLElement)
  ) {
    return;
  }

  renderSearchResults(listEl, emptyEl, "");

  inputEl.addEventListener(
    "input",
    () => {
      renderSearchResults(listEl, emptyEl, inputEl.value);
    },
    { signal }
  );
}

/**
 * Initialize accessible tab switching with click & keyboard navigation.
 * @param {AbortSignal} signal
 */
function initTabs(signal) {
  const tabRoots = document.querySelectorAll("[data-tabs]");

  for (const root of tabRoots) {
    const tabs = Array.from(root.querySelectorAll("[data-tab-target]"));
    const panels = Array.from(root.querySelectorAll("[data-tab-panel]"));

    const activateTab = (nextTab) => {
      const targetId = nextTab.getAttribute("data-tab-target");
      for (const tab of tabs) {
        const selected = tab === nextTab;
        tab.setAttribute("aria-selected", String(selected));
        tab.tabIndex = selected ? 0 : -1;
      }
      for (const panel of panels) {
        panel.hidden = panel.getAttribute("data-tab-panel") !== targetId;
      }
    };

    root.addEventListener(
      "click",
      (event) => {
        const target = event.target;
        if (!(target instanceof Element)) return;
        const tab = target.closest("[data-tab-target]");
        if (tab instanceof HTMLButtonElement) {
          activateTab(tab);
        }
      },
      { signal }
    );

    root.addEventListener(
      "keydown",
      (event) => {
        const target = event.target;
        if (!(target instanceof HTMLButtonElement) || !target.hasAttribute("data-tab-target")) {
          return;
        }
        const index = tabs.indexOf(target);
        if (index === -1) return;

        let nextIndex = index;
        if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
        else if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") nextIndex = 0;
        else if (event.key === "End") nextIndex = tabs.length - 1;
        else return;

        event.preventDefault();
        const nextTab = tabs[nextIndex];
        if (nextTab instanceof HTMLButtonElement) {
          activateTab(nextTab);
          nextTab.focus();
        }
      },
      { signal }
    );
  }
}

/**
 * Initialize newsletter form validation and optimistic submission feedback.
 * @param {AbortSignal} signal
 */
function initNewsletterForm(signal) {
  const form = document.querySelector('[data-form="newsletter"]');
  if (!(form instanceof HTMLFormElement)) return;

  const statusEl = form.querySelector("[data-form-status]");
  const submitBtn = form.querySelector("[data-submit-btn]");

  form.addEventListener(
    "submit",
    (event) => {
      event.preventDefault();
      if (!(statusEl instanceof HTMLElement) || !(submitBtn instanceof HTMLButtonElement)) {
        return;
      }

      const data = new FormData(form);
      const email = String(data.get("email") ?? "").trim();
      const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!isValid) {
        statusEl.textContent = "Please enter a valid email address.";
        const input = form.querySelector('input[name="email"]');
        if (input instanceof HTMLInputElement) input.focus();
        return;
      }

      submitBtn.disabled = true;
      statusEl.textContent = "Thank you for subscribing to Muslimeen Academy updates.";
      form.reset();

      window.setTimeout(() => {
        submitBtn.disabled = false;
      }, 900);
    },
    { signal }
  );
}

const controller = new AbortController();
initDialogs(controller.signal);
initSearch(controller.signal);
initTabs(controller.signal);
initNewsletterForm(controller.signal);
