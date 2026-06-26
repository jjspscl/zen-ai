// ==UserScript==
// @name            ZenAI Popup
// @version         0.1.0
// @description     Command palette popup triggered by Alt+A
// @author          jjspscl
// @include         main
// @run-at          document-end
// ==/UserScript==

(function () {
  "use strict";

  if (window.ZenAI && window.ZenAI.popupInitialized) return;

  /* ── Preference keys ──────────────────────────────────────── */
  const PREF_HOTKEY = "zenai.hotkey";

  /* ── State ────────────────────────────────────────────────── */
  let popupEl = null;

  /* ── Build popup DOM ──────────────────────────────────────── */
  function createPopup() {
    const doc = document;
    const overlay = doc.createElement("vbox");
    overlay.id = "zenai-popup-overlay";
    overlay.setAttribute("hidden", "true");
    overlay.setAttribute("style", `
      position: fixed; top: 0; left: 0; width: 100%; height: 100%;
      z-index: 99999; background: rgba(0,0,0,0.3);
      display: flex; align-items: flex-start; justify-content: center;
      padding-top: 12vh;
    `);
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) hidePopup();
    });

    const panel = doc.createElement("vbox");
    panel.id = "zenai-popup-panel";
    panel.setAttribute("style", `
      width: 580px; max-height: 420px;
      background: var(--zen-colors-primary, #1a1a2e);
      border: 1px solid var(--zen-colors-border, #333);
      border-radius: 12px; box-shadow: 0 8px 32px rgba(0,0,0,0.4);
      overflow: hidden; display: flex; flex-direction: column;
    `);

    const inputRow = doc.createElement("hbox");
    inputRow.setAttribute("style", "padding: 12px 16px; border-bottom: 1px solid var(--zen-colors-border, #333);");

    const input = doc.createElement("input");
    input.id = "zenai-popup-input";
    input.setAttribute("type", "text");
    input.setAttribute("placeholder", "Ask anything or choose a task...");
    input.setAttribute("style", `
      flex: 1; border: none; outline: none; font-size: 14px;
      background: transparent; color: inherit;
    `);
    input.addEventListener("keydown", onInputKeydown);

    inputRow.appendChild(input);

    const body = doc.createElement("vbox");
    body.id = "zenai-popup-body";
    body.setAttribute("style", "flex: 1; overflow-y: auto; padding: 8px 0; font-size: 13px;");

    panel.appendChild(inputRow);
    panel.appendChild(body);
    overlay.appendChild(panel);
    doc.documentElement.appendChild(overlay);

    popupEl = overlay;
    return overlay;
  }

  /* ── Show / hide ──────────────────────────────────────────── */
  function showPopup() {
    if (!popupEl) createPopup();
    popupEl.removeAttribute("hidden");
    const input = document.getElementById("zenai-popup-input");
    if (input) setTimeout(() => input.focus(), 50);
  }

  function hidePopup() {
    if (popupEl) popupEl.setAttribute("hidden", "true");
  }

  function togglePopup() {
    if (!popupEl || popupEl.getAttribute("hidden") !== null) {
      showPopup();
    } else {
      hidePopup();
    }
  }

  /* ── Input handler ────────────────────────────────────────── */
  function onInputKeydown(e) {
    if (e.key === "Escape") {
      hidePopup();
    }
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      const input = document.getElementById("zenai-popup-input");
      const query = input?.value.trim();
      if (!query) return;
      // TODO: dispatch to ZenAI overlay chat
      input.value = "";
      hidePopup();
    }
  }

  /* ── Keyboard shortcut ────────────────────────────────────── */
  function handleKeydown(e) {
    if (e.key === "a" && e.altKey && !e.shiftKey && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      togglePopup();
    }
  }

  /* ── Init ─────────────────────────────────────────────────── */
  function init() {
    window.addEventListener("keydown", handleKeydown);
    window.ZenAI = Object.assign(window.ZenAI || {}, {
      popupInitialized: true,
      showPopup,
      hidePopup,
      togglePopup,
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
