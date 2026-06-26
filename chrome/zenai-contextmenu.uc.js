// ==UserScript==
// @name            ZenAI Context Menu
// @version         0.1.0
// @description     Right-click AI actions on selected text and links
// @author          jjspscl
// @include         main
// @run-at          document-end
// ==/UserScript==

(function () {
  "use strict";

  if (window.ZenAI && window.ZenAI.contextMenuInitialized) return;

  /* ── Actions ───────────────────────────────────────────────── */
  const ACTIONS = [
    { id: "zenai-explain", label: "Explain this" },
    { id: "zenai-summarize-sel", label: "Summarize selection" },
    { id: "zenai-rewrite-formal", label: "Rewrite → Formal" },
    { id: "zenai-rewrite-casual", label: "Rewrite → Casual" },
    { id: "zenai-translate", label: "Translate..." },
  ];

  function injectMenuItems() {
    // TODO: inject into browser context menu
  }

  /* ── Init ─────────────────────────────────────────────────── */
  function init() {
    injectMenuItems();
    window.ZenAI = Object.assign(window.ZenAI || {}, {
      contextMenuInitialized: true,
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
