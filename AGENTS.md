# ZenAI — Agent Guide

> Quick reference for building and maintaining this Zen Browser mod.

## Project Context

Zen Browser mod that provides a privacy-first AI assistant via a floating command palette, with support for multiple LLM providers (Ollama, OpenAI, Anthropic, Gemini, custom).

- **Mechanism**: `userChrome.js` + `userChrome.css` with Sine-first repo metadata
- **Storage**: IndexedDB (`zenai-sessions`) for session history; `Services.prefs` for config
- **Target Browser**: Zen Browser v1.7x+
- **Current Version**: v0.1.0
- **License**: MIT

## Quick Links

- [GitHub Repository](https://github.com/jjspscl/zen-ai)
- [GitHub Releases](https://github.com/jjspscl/zen-ai/releases)
- [CHANGELOG.md](./CHANGELOG.md)
- [ROADMAP.md](./ROADMAP.md)
- [CONTRIBUTING.md](./CONTRIBUTING.md)

## Build Steps

### Local Development

1. Edit files in project directory
2. Copy to Zen Browser profile:
   ```bash
   cp chrome/*.uc.js /path/to/zen/profile/chrome/JS/
   cp userChrome.css /path/to/zen/profile/chrome/userChrome.css
   ```
3. Clear startup cache (via `about:support` or delete `startupCache/`)
4. Restart Zen Browser
5. Press `Alt+A` to test the popup

### Release Build

```bash
npm run bump:patch   # or minor/major
npm run validate
git add -A && git commit -m "chore: release vX.Y.Z"
git tag vX.Y.Z
git push origin vX.Y.Z
```

## Validation Scripts

| Script | Purpose |
|--------|---------|
| `scripts/validate-version.js` | Cross-file version sync |
| `scripts/validate-theme.js` | Sine `theme.json` contract validation |
| `scripts/validate-header.js` | UserScript block validation |

## Coding Conventions

### JavaScript (`*.uc.js`)
- Preference prefix: `zenai.*`
- Use `Services.prefs` and `IndexedDB` for storage
- All files export via `window.ZenAI` namespace
- Load order: providers → context → popup → overlay → contextmenu → sessions → newtab
- No external dependencies — Zen chrome APIs only
- Wait for DOM ready before injection
- Clean up event listeners on window unload

### CSS (`userChrome.css`)
- Theme matching: `light-dark()` and `--zen-colors-*` vars
- No inline styles in JS (use CSS classes)
- Prefix all selectors with `#zenai-` to avoid collisions
- Test CSS changes individually

## Architecture Notes

### Namespace
All scripts share state through `window.ZenAI`:
- `ZenAI.providers` — provider API objects
- `ZenAI.chat()` — unified chat function
- `ZenAI.extractPageText()` — content extraction
- `ZenAI.showPopup()` / `ZenAI.hidePopup()` — command palette
- `ZenAI.showOverlay()` / `ZenAI.hideOverlay()` — chat output
- `ZenAI.saveSession()` / `ZenAI.getSessions()` — persistence

### Provider API signature
```js
async chat(messages, options) → ReadableStream<Uint8Array>
```

### Security
- API keys stored in `Services.prefs` (Firefox profile, never in code)
- All `fetch()` calls go directly to user-configured endpoints
- No intermediary servers, no telemetry

## Distribution
- Sine (primary), via `sineorg/store`
- GitHub Releases with auto-built ZIP

## Release Channels
- **Stable**: `main`, `vX.Y.Z`
- **Beta**: `beta`, `vX.Y.Z-beta.N`
