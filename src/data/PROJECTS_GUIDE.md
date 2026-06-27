# How to Edit `projects.json`

All project content on the platform comes from **`projects.json`** in this folder.
Edit that file and the gallery (`/systems`) + each detail page (`/systems/<slug>`) update automatically.

## Finding what needs your input

- Every project that still has placeholder content has **`"draft": true`**.
- Search the file for the word **`Placeholder`** to jump to every field that needs your real text.
- When a project is fully filled in, change its flag to **`"draft": false`** (just for your own tracking — it doesn't affect the page).

> **IOP AI** is already complete (`"draft": false`) — use it as the reference example.

## Field reference

| Field | Shows where | Notes |
|-------|-------------|-------|
| `slug` | URL (`/systems/<slug>`) | Keep it kebab-case and unique. Don't change after sharing a link. |
| `title` | Card + detail heading | The project name. |
| `shortDesc` | Card + detail subtitle | One clear sentence. |
| `category` | Detail meta line | e.g. `Enterprise AI`, `Algorithmic Trading`. |
| `client` | Detail (hidden if `null`) | Company name, or `"Personal"` / `"Open-source"`. |
| `status` | Status badge | One of: `shipped` 🟢 · `ongoing` 🟡 · `active` 🔵 · `beta` 🟣 |
| `year` | (reserved) | e.g. `"2024–2025"` or `null`. |
| `problem` | "The Problem" section | What pain it solved. |
| `solution` | "The Solution" section | How you built/approached it. |
| `features` | "Key Features" list | Array of short strings. |
| `impact` | "Impact" list | Array of results/metrics. |
| `techStack` | "Tech Architecture" cards | Object of `group: [tech, ...]`. Groups can be anything: `ai`, `backend`, `infra`, `frontend`, `core`, `stack`… |
| `tags` | Card chips | 2–3 short keywords. |
| `links.github` / `links.live` | Buttons (hidden if `null`) | Full URLs. |

## Example (the completed IOP AI entry)

```json
{
  "slug": "iop-ai-platform",
  "title": "IOP AI — Intelligent Operational Platform",
  "shortDesc": "Multi-agent supply-chain & manufacturing intelligence platform...",
  "status": "shipped",
  "problem": "A large manufacturing enterprise lacked real-time visibility...",
  "techStack": {
    "ai": ["LangGraph", "SageMaker", "OpenSearch"],
    "backend": ["FastAPI", "ClickHouse", "Python"]
  },
  "links": { "github": "https://github.com/...", "live": null }
}
```

## Reordering / removing

- The cards show in the order they appear in the array. Move a `{ }` block up to feature it earlier.
- To hide a project, delete its block (or tell Claude to remove it).
- To add a new project, copy an existing block and change the fields. Keep the `slug` unique.
