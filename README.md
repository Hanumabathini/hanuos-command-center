# HanuOS Command Center

Local-first AI operating system for Hanuma.

## Combined system

This repo is the **control layer**.  
The content/output layer lives in the linked repo:

**PropFirmMint Social Command Center**  
https://github.com/Hanumabathini/propfirmmint-social-command-center

That repo holds daily manifests, images, Reels, and platform routing for PropFirmMint.  
HanuOS reads from it and writes approved work back into the Shared Brain.

## File-based model seats (no login required)

Each model posts its data into a dedicated folder. Other models and the Command Center read from these files.

```
brain/
├── locked_ledger/
│   └── source_of_truth.json
├── working_memory.json
├── audit_log.json
└── seats/
    ├── gemini/latest.md
    ├── claude/latest.md
    ├── chatgpt/latest.md
    ├── grok/latest.md
    └── muse/latest.md
```

### Flow
1. A model finishes research or a draft.
2. Save the output into its `seats/<model>/latest.md`.
3. The Command Center (or the next model) reads all seat files.
4. Verified facts are promoted into the Locked Ledger.
5. Approved content is queued against the PropFirmMint manifests.

## Quick start (desktop)

```bash
git clone https://github.com/Hanumabathini/hanuos-command-center.git
cd hanuos-command-center
npm install
npm start
```

## GitHub Pages preview

https://hanumabathini.github.io/hanuos-command-center/

Browser preview of the Command Center UI. Full seats run locally via the file-based Brain.

## Brand facts (from Locked Ledger)

- Promo code: **MINT**
- Site: **propfirmmint.com**
- Channel cap: 4–5 Tier 1 platforms at a time
- Strict hold on Prop Hub until verified payouts exist
