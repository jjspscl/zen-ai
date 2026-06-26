// ==UserScript==
// @name            ZenAI New Tab
// @version         0.1.0
// @description     Optional AI prompt integration on new tab page (off by default)
// @author          jjspscl
// @include         main
// @run-at          document-end
// ==/UserScript==

(function () {
  "use strict";

  if (window.ZenAI && window.ZenAI.newtabInitialized) return;

  const PREF_NEWTAB = "zenai.newtab";

  function isEnabled() {
    try {
      return Services.prefs.getBoolPref(PREF_NEWTAB, false);
    } catch {
      return false;
    }
  }

  function injectNewTabPrompt() {
    if (!isEnabled()) return;
    // TODO: inject AI prompt into about:newtab
  }

  function init() {
    injectNewTabPrompt();
    window.ZenAI = Object.assign(window.ZenAI || {}, {
      newtabInitialized: true,
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
