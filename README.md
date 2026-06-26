# ZenAI

Privacy-first AI assistant for Zen Browser. Press `Alt+A` to open the command palette — summarize pages, chat with content, translate text, and more. Bring your own LLM.

## Features

- **Command palette** — `Alt+A` opens a floating prompt on any page
- **Summarize** — one-click TL;DR of the current page
- **Chat with page** — freeform Q&A about tab content
- **Selection actions** — right-click to explain, rewrite, translate
- **Multi-tab research** — synthesize content across open tabs
- **YouTube summarization** — fetch transcripts and summarize
- **Code explanation** — understand code blocks on any page

## Provider Support

| Provider | How to use |
|---|---|
| [Ollama](https://ollama.ai) | Default. Runs locally on port 11434 |
| [OpenAI](https://platform.openai.com) | Bring your own API key |
| [Anthropic](https://console.anthropic.com) | Bring your own API key |
| [Google Gemini](https://ai.google.dev) | Bring your own API key |
| Custom | Any OpenAI-compatible endpoint |

## Installation

Install via [Sine](https://github.com/CosmoCreeper/Sine) from the Sine Mods marketplace in Zen Browser settings.

## Configuration

Go to `about:preferences` → Sine Mods → ZenAI to configure:
- AI provider and model
- API key (if not using Ollama)
- Keyboard shortcut
- Optional features (new tab integration, tidy titles)
- Context length limits

## Development

See [AGENTS.md](./AGENTS.md) for agent guide and [CONTRIBUTING.md](./CONTRIBUTING.md) for contribution guidelines.

## License

MIT
