// ==UserScript==
// @name            ZenAI Overlay
// @version         0.1.0
// @description     Floating chat overlay with streaming token output
// @author          jjspscl
// @include         main
// @run-at          document-end
// ==/UserScript==

(function () {
  "use strict";

  if (window.ZenAI && window.ZenAI.overlayInitialized) return;

  let overlayEl = null;

  /* ── Create floating overlay ──────────────────────────────── */
  function createOverlay() {
    const doc = document;
    const overlay = doc.createElement("vbox");
    overlay.id = "zenai-overlay";
    overlay.setAttribute("style", `
      position: fixed; bottom: 80px; right: 24px; width: 400px; max-height: 500px;
      background: var(--zen-colors-primary, #1a1a2e);
      border: 1px solid var(--zen-colors-border, #333);
      border-radius: 12px; box-shadow: 0 4px 24px rgba(0,0,0,0.3);
      display: none; flex-direction: column; z-index: 99998;
      overflow: hidden;
    `);

    const header = doc.createElement("hbox");
    header.setAttribute("style", `
      padding: 8px 12px; border-bottom: 1px solid var(--zen-colors-border, #333);
      font-size: 13px; font-weight: 600; display: flex; align-items: center;
    `);
    const headerLabel = doc.createElement("label");
    headerLabel.setAttribute("value", "ZenAI");
    headerLabel.setAttribute("style", "flex: 1;");
    header.appendChild(headerLabel);

    const body = doc.createElement("vbox");
    body.id = "zenai-overlay-body";
    body.setAttribute("style", `
      flex: 1; overflow-y: auto; padding: 12px 16px;
      font-size: 13px; line-height: 1.5; min-height: 100px;
    `);

    const inputRow = doc.createElement("hbox");
    inputRow.setAttribute("style", "padding: 8px 12px; border-top: 1px solid var(--zen-colors-border, #333);");
    const input = doc.createElement("input");
    input.id = "zenai-overlay-input";
    input.setAttribute("type", "text");
    input.setAttribute("placeholder", "Ask a follow-up...");
    input.setAttribute("style", "flex: 1; border: none; outline: none; font-size: 13px; background: transparent; color: inherit;");

    inputRow.appendChild(input);
    overlay.appendChild(header);
    overlay.appendChild(body);
    overlay.appendChild(inputRow);
    doc.documentElement.appendChild(overlay);

    overlayEl = overlay;
    return overlay;
  }

  /* ── Show overlay with streaming content ──────────────────── */
  function showOverlay() {
    if (!overlayEl) createOverlay();
    overlayEl.style.display = "flex";
  }

  function hideOverlay() {
    if (overlayEl) overlayEl.style.display = "none";
  }

  /* ── Export ───────────────────────────────────────────────── */
  window.ZenAI = Object.assign(window.ZenAI || {}, {
    overlayInitialized: true,
    showOverlay,
    hideOverlay,
  });
})();
