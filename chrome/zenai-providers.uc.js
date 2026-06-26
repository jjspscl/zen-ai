// ==UserScript==
// @name            ZenAI Providers
// @version         0.1.0
// @description     LLM provider abstraction layer (Ollama, OpenAI, Anthropic, Gemini, custom)
// @author          jjspscl
// @include         main
// @run-at          document-end
// ==/UserScript==

(function () {
  "use strict";

  const ZENAI = window.ZenAI || {};
  if (ZENAI.providers) return; // already loaded

  /* ── Provider API interface ───────────────────────────────── */
  const PROVIDERS = {};

  async function chat(messages, options) {
    const provider = options.provider || "ollama";
    const handler = PROVIDERS[provider];
    if (!handler) throw new Error(`Unknown provider: ${provider}`);
    return handler.chat(messages, options);
  }

  /* ── Ollama ───────────────────────────────────────────────── */
  PROVIDERS.ollama = {
    async chat(messages, options) {
      const baseUrl = options.baseUrl || "http://localhost:11434";
      const res = await fetch(`${baseUrl}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: options.model || "llama3.2",
          messages,
          stream: true,
        }),
      });
      return res.body.getReader();
    },
  };

  /* ── OpenAI ───────────────────────────────────────────────── */
  PROVIDERS.openai = {
    async chat(messages, options) {
      const baseUrl = options.baseUrl || "https://api.openai.com/v1";
      const res = await fetch(`${baseUrl}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${options.apiKey}`,
        },
        body: JSON.stringify({
          model: options.model || "gpt-4o",
          messages,
          stream: true,
        }),
      });
      return res.body.getReader();
    },
  };

  /* ── Anthropic ────────────────────────────────────────────── */
  PROVIDERS.anthropic = {
    async chat(messages, options) {
      const baseUrl = options.baseUrl || "https://api.anthropic.com/v1";
      const system = messages.filter((m) => m.role === "system").pop()?.content;
      const normalMsgs = messages.filter((m) => m.role !== "system");
      const res = await fetch(`${baseUrl}/messages`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": options.apiKey,
          "anthropic-version": "2023-06-01",
        },
        body: JSON.stringify({
          model: options.model || "claude-3-5-sonnet-20241022",
          system,
          messages: normalMsgs,
          stream: true,
        }),
      });
      return res.body.getReader();
    },
  };

  /* ── Gemini ───────────────────────────────────────────────── */
  PROVIDERS.gemini = {
    async chat(messages, options) {
      const baseUrl = options.baseUrl || "https://generativelanguage.googleapis.com/v1beta";
      const model = options.model || "gemini-2.0-flash";
      const contents = messages.map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }],
      }));
      const res = await fetch(
        `${baseUrl}/models/${model}:streamGenerateContent?key=${options.apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents }),
        }
      );
      return res.body.getReader();
    },
  };

  /* ── Custom (OpenAI-compatible) ───────────────────────────── */
  PROVIDERS.custom = {
    async chat(messages, options) {
      const baseUrl = options.baseUrl || "http://localhost:11434/v1";
      const headers = { "Content-Type": "application/json" };
      if (options.apiKey) headers.Authorization = `Bearer ${options.apiKey}`;
      const res = await fetch(`${baseUrl}/chat/completions`, {
        method: "POST",
        headers,
        body: JSON.stringify({
          model: options.model || "llama3.2",
          messages,
          stream: true,
        }),
      });
      return res.body.getReader();
    },
  };

  /* ── Provider list helper ─────────────────────────────────── */
  function listProviders() {
    return Object.keys(PROVIDERS);
  }

  /* ── Export ───────────────────────────────────────────────── */
  window.ZenAI = Object.assign(window.ZenAI || {}, {
    providers: PROVIDERS,
    chat,
    listProviders,
  });
})();
