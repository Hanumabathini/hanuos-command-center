# HanuOS Command Center

Local-first AI operating system for Hanuma.

## What this is

- Electron desktop app with **five persistent browser panes** (ChatGPT, Claude, Gemini, Grok, Muse)
- Shared Brain (local JSON that syncs to this GitHub repo)
- Command Center UI with Unified Workspace, Chief Orchestrator, Quality & Approval, Failure & Recovery, and Execution views
- Two-way data flow: models exchange information through the Brain without manual copy-paste
- Draft-only by default — owner approval required before anything posts

## Quick start

```bash
git clone https://github.com/Hanumabathini/hanuos-command-center.git
cd hanuos-command-center
npm install
npm start
```

On first run the app creates the local Brain files and opens the five model seats in persistent partitions (your logins survive restarts).

## Structure

```
hanuos-command-center/
├── main.js              # Electron main process + Brain IPC
├── preload.js           # Secure bridge to renderer
├── index.html           # Command Center UI
├── package.json
├── brain/
│   ├── locked_ledger/
│   │   └── source_of_truth.json
│   ├── working_memory.json
│   └── audit_log.json
└── README.md
```

## How models share data

1. A model finishes work in its browser pane.
2. The app extracts the result and writes it to the local Brain.
3. The next model receives the relevant Brain slice injected into its context.
4. Nothing leaves the system or posts until it passes Quality & Approval and you approve it.

## Next steps

- Point Brain path to `C:\Users\hanum\OneDrive\Desktop\BRAIN` if preferred
- Add automatic extract/inject hand-off between seats
- Connect real GitHub sync for the Brain folder
- Add local Ollama/Qwen as a first-class seat

Built for zero incremental API spend — uses only your existing cloud logins.
