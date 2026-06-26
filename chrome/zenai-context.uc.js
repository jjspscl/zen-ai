// ==UserScript==
// @name            ZenAI Context
// @version         0.1.0
// @description     Page/tab content extraction for LLM context
// @author          jjspscl
// @include         main
// @run-at          document-end
// ==/UserScript==

(function () {
  "use strict";

  if (window.ZenAI && window.ZenAI.contextExtract) return;

  /* ── Extract page text content ────────────────────────────── */
  function extractPageText(doc) {
    if (!doc || !doc.body) return "";
    const clone = doc.body.cloneNode(true);
    // Remove script, style, nav, footer
    const removals = clone.querySelectorAll("script, style, nav, footer, iframe, noscript");
    removals.forEach((el) => el.remove());
    return (clone.textContent || "").trim();
  }

  /* ── Get page metadata ────────────────────────────────────── */
  function getPageMeta(doc) {
    const getMeta = (name) => {
      const el = doc.querySelector(`meta[name="${name}"], meta[property="${name}"]`);
      return el ? el.getAttribute("content") || "" : "";
    };
    return {
      title: doc.title || "",
      url: doc.location?.href || "",
      description: getMeta("description") || getMeta("og:description") || "",
    };
  }

  /* ── Extract code blocks ──────────────────────────────────── */
  function extractCodeBlocks(doc) {
    const blocks = [];
    doc.querySelectorAll("pre code, pre, code").forEach((el) => {
      const text = el.textContent.trim();
      if (text.length > 20) blocks.push(text);
    });
    return blocks;
  }

  /* ── Extract tables as markdown ───────────────────────────── */
  function extractTables(doc) {
    const tables = [];
    doc.querySelectorAll("table").forEach((table) => {
      const rows = [];
      table.querySelectorAll("tr").forEach((tr) => {
        const cells = [];
        tr.querySelectorAll("td, th").forEach((cell) => cells.push(cell.textContent.trim()));
        if (cells.length) rows.push(cells);
      });
      if (rows.length) tables.push(rows);
    });
    return tables;
  }

  /* ── Get current tab content ──────────────────────────────── */
  function getCurrentTabContent() {
    const browser = gBrowser?.selectedBrowser;
    if (!browser) return null;
    const doc = browser.contentDocument;
    return {
      meta: getPageMeta(doc),
      text: extractPageText(doc),
      code: extractCodeBlocks(doc),
      tables: extractTables(doc),
    };
  }

  /* ── Get content from multiple tabs ───────────────────────── */
  function getAllTabsContent() {
    const tabs = gBrowser?.tabs || [];
    const results = [];
    for (const tab of tabs) {
      const browser = tab.linkedBrowser;
      if (!browser) continue;
      const doc = browser.contentDocument;
      if (!doc) continue;
      results.push({
        title: tab.label || doc.title || "",
        url: doc.location?.href || "",
        text: extractPageText(doc),
      });
    }
    return results;
  }

  /* ── Export ───────────────────────────────────────────────── */
  window.ZenAI = Object.assign(window.ZenAI || {}, {
    contextExtract: true,
    extractPageText,
    getPageMeta,
    extractCodeBlocks,
    extractTables,
    getCurrentTabContent,
    getAllTabsContent,
  });
})();
