# Session 9 · AI for UI and Graphics

A fictional product, six substantial demos, and the prompts and checks to repeat them.

## Start here

[Download the materials as a ZIP](https://github.com/lucko515/ai-for-design/archive/refs/heads/main.zip) and extract it. Open **index.html** for the launchpad, or **app/index.html** for the complete reference. The reference needs no account, API key, install or internet connection. All product data is fictional; no real request is sent.

If you prefer a local web server, install Node.js 20 or later and run:

```sh
npm run dev
```

Open http://localhost:5173. An alternative port is supported: `npm run dev -- --port 5174`.

**Want to use OpenCode with a local Ollama model?** Follow the **[OpenCode + Ollama walkthrough](docs/opencode-ollama.md)** for installation, the exact folder to open, model configuration, prompts and verification. Dyad remains available. OpenCode reads the extracted project folder directly; you do not upload its files one by one.

## The six demos

| Demo | Work to inspect | Exact prompts |
|---|---|---|
| 1 · Lovable | Brief → working kit → budget checks → failure and retry → precise edit | [Demo 1 prompts](prompts/01-lovable) |
| 2 · Claude Design | Build an app → inspect behavior → refine → capture decisions | [Demo 2 prompts](prompts/02-claude) |
| 3 · Claude Design system | Build reusable system → select it in a fresh project → build Team Spaces → compare | [Demo 3 prompts](prompts/02b-claude-design-system) |
| 4 · ChatGPT Images | Hero → targeted edit → crops → icon/mark concepts → asset record | [Image prompts](prompts/03-chatgpt) |
| 5 · Open-source workflow | Dyad or OpenCode + Ollama → bounded extension → local-model tokens → validation and repair | [Shared prompts](prompts/04-open-source) · [OpenCode setup](docs/opencode-ollama.md) |
| 6 · Coding assistant | Two visible defects → red tests → small repair → green tests and browser checks | [Repair prompts](prompts/05-repair) · [OpenCode walkthrough](docs/opencode-ollama.md#6-optional-repeat-the-repair-demo-with-opencode) |

Watch first or work through the materials later. You do not need accounts in every tool to use the reference and exercises.

## What is in the folder?

- `app/`: complete reference, design studio, keyboard menu and asset lab.
- `assets/`: prepared generated images, reference screenshots and licensed Lucide SVGs.
- `data/`: synthetic catalog, feedback, acceptance checks, theme examples and source links.
- `prompts/`: the exact staged instructions used in the session.
- `docs/opencode-ollama.md`: the optional OpenCode route using the same app and prompts.
- `examples/opencode/`: two opt-in setup files for OpenCode V2 and the Ollama model; the guide explains where they go.
- `exercises/repair/`: deliberately broken starting point for Demo 6.
- `solutions/repair/logic.js`: prepared repair, kept separate from the exercise.
- `tools/`: local-model theme generation, contrast validation and exercise reset.
- `tests/`: behavior checks and browser verification.
- `data/verification/`: actual preparation evidence with its scope stated.
- `slides/Session9_Live_Run.pptx`: the revised theory-first presentation.

The reference and screenshots are prepared workshop implementations, not claimed exports from Lovable, Claude or Dyad. Live generated projects need their own checks. The graphics are prepared generations; there is no claim that they were recorded from a live ChatGPT UI run. Asset provenance and the Lucide license are in `assets/`.

## Repeat the full reference journey

1. Open `app/index.html` and select **Build my kit**.
2. **Use a starter kit** selects Studio laptop + Focus headset: 9 points.
3. Add Wide display: the kit exceeds 10 and cannot continue. Remove it.
4. Continue and try empty details. Then choose Engineering and 2026-12-14.
5. Review. Enable simulated failure and submit. Your choices remain.
6. Disable failure and retry. The confirmation says no request was sent.
7. Download the summary; its `sent` field is `false`.
8. Open Design studio, change theme/layout and confirm the same selections remain.
9. Import `data/theme-invalid.json`: it must be rejected. Import `data/theme-night.json`: it passes the four checked contrast pairs.
10. Open the asset lab, compare the prepared images, upload your own PNG/JPEG/WebP, change placement and download the asset record.

## Tests

The behavior tests use Node's built-in runner; no dependency installation is needed:

```sh
npm test
npm run test:repair
npm run test:solution
```

**Expected:** reference tests pass; the starting repair exercise has exactly two failures; the prepared solution passes all four repair checks. A failing exercise is intentional, not a broken installation.

Optional browser checks:

```sh
npm install
npx playwright install chromium
npm run test:browser
```

These install Playwright and Chromium. Evidence is written to `evidence/` and ignored by Git. The browser suite checks the reference, not your separate cloud-generated project. These checks are not a complete accessibility audit.

## Demo 6: reset and prepared repair

`npm run reset:repair` restores only `exercises/repair/logic.js` and backs up the previous file under `.workshop-backups/`. Run it after practicing so the exercise starts red again.

To inspect the prepared repair, compare `solutions/repair/logic.js` with the exercise. You can copy the solution over the exercise in your editor, run `npm run test:repair`, refresh its page, and repeat the over-budget and failure/retry checks. This is a prepared solution, not evidence that a coding assistant ran.

## Local-model demo

Use an already installed Ollama instance and a downloaded model. The preparation run used `qwen2.5:3b`. Installing a model can involve a substantial download; do that before the session.

```sh
npm run theme:local
```

The script calls `http://127.0.0.1:11434/api/chat`, saves the model output and report, and calculates four text-contrast pairs. It exits nonzero if validation fails. Use `OLLAMA_MODEL` and `OLLAMA_HOST` environment variables if your configuration differs. No cloud key is required for the local endpoint.

Repair the saved failing preparation example:

```sh
node tools/generate-theme.mjs data/local-model-run/01-generated-rejected.json
```

The repair is constrained to `muted`; other fields must remain identical. The original generation and repair were actually run. Their reports are under `data/local-model-run/`. Timings are individual observations, not benchmarks. The generated palette also used blue rather than the requested mint: passing contrast does not establish brand fit.

Validate any theme before importing it:

```sh
node tools/check-theme.mjs data/theme-night.json
```

In Dyad, import a **copy** of this Node-based project and use **AI_RULES.md**. Choose **Build** mode, then **Model → All models → Ollama**, and select a model installed on your machine. The preparation smoke test used **qwen3.5:9b-q4_K_M**; the separate theme CLI example uses **qwen2.5:3b** by default. In Preview, open **/app/index.html** to show the reference app; **/** shows the participant launchpad. Import remains experimental, so verify it on your machine. The direct Ollama API path also works without Dyad.

For **OpenCode + Ollama**, follow the **[additional walkthrough](docs/opencode-ollama.md)**. It keeps the same Qwen model family and workshop exercises, with an explicit 64K context configuration. Start OpenCode in the repository root and preview the app in your browser. The **Dyad import prompt** is specific to Dyad; the guide explains which remaining prompts to reuse.

## Tool access and sources

Cloud tool features depend on accounts, credits and workspace settings. The signed-in cloud generation flows still need individual rehearsal. Dyad 1.25.0 was imported and smoke-tested with a real local Qwen edit and embedded-preview budget checks; the full extension sequence is not claimed as rehearsed. Main workflow documentation was refreshed on 7 December 2026. [Primary sources](data/sources.json).

Claude Design is now in Claude artifacts; the older standalone site is scheduled to close on 14 December 2026. Use the current workflow and consult the linked official migration guidance.

## Reusable design system demo

Upload **data/design-system/firstday-brand-guide.txt**, **firstday-tokens.json** and **firstday-components.html** to create the system. Then open a new Design project, explicitly select the saved system and attach **team-spaces-brief.txt**. Open **app/team-spaces.html** for the prepared second-app fallback. The HTML component sheet is a portable reference, not proof of native system installation. Native design systems require a supported paid Claude plan and may depend on organization settings. If unavailable, use the same files as references and label the fallback. Do not change organization defaults for this workshop.

Current workflow references (checked 7 December 2026): [Claude Design](https://support.claude.com/en/articles/14604416-get-started-with-claude-design), [Design systems](https://support.claude.com/en/articles/14604397-set-up-your-design-system-in-claude-design).
