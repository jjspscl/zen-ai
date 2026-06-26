// ==UserScript==
// @name            ZenAI Sessions
// @version         0.1.0
// @description     IndexedDB session storage and sessions management page
// @author          jjspscl
// @include         main
// @run-at          document-end
// ==/UserScript==

(function () {
  "use strict";

  if (window.ZenAI && window.ZenAI.sessionsInitialized) return;

  const DB_NAME = "zenai-sessions";
  const DB_VERSION = 1;
  const STORE_NAME = "sessions";

  /* ── Open IndexedDB ───────────────────────────────────────── */
  function openDB() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          const store = db.createObjectStore(STORE_NAME, { keyPath: "id", autoIncrement: true });
          store.createIndex("timestamp", "timestamp", { unique: false });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  /* ── CRUD ─────────────────────────────────────────────────── */
  async function saveSession(session) {
    const db = await openDB();
    const tx = db.transaction(STORE_NAME, "readwrite");
    tx.objectStore(STORE_NAME).add({ ...session, timestamp: Date.now() });
    return new Promise((resolve, reject) => {
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function getSessions() {
    const db = await openDB();
    const tx = db.transaction(STORE_NAME, "readonly");
    const store = tx.objectStore(STORE_NAME).index("timestamp");
    return new Promise((resolve, reject) => {
      const results = [];
      store.openCursor(null, "prev").onsuccess = (e) => {
        const cursor = e.target.result;
        if (cursor) {
          results.push(cursor.value);
          cursor.continue();
        } else {
          resolve(results);
        }
      };
      tx.onerror = () => reject(tx.error);
    });
  }

  /* ── Export ───────────────────────────────────────────────── */
  window.ZenAI = Object.assign(window.ZenAI || {}, {
    sessionsInitialized: true,
    saveSession,
    getSessions,
  });
})();
