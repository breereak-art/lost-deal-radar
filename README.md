# Lost Deal Radar 🛰️

**AI-powered deal intelligence for sales teams.** Upload your CSV, and Lost Deal Radar analyzes your lost opportunities to surface who to contact next, why they churned, and exactly what to say.

---

## What It Does

1. **Upload your leads CSV** — Company name, last contact date, deal value, status
2. **AI research fires** — For each lost deal, the agent researches the company's current signals (hiring trends, funding, leadership changes, news)
3. **Scores & ranks** — Hot leads (resurfacing signals) get surfaced first; cold leads get nurturing guidance
4. **Full dossiers** — Click any lead to see the research summary, talking points, and suggested outreach

---

## Live Demo

👉 **https://zo.pub/jaden/lost-deal-radar/index.html**

Upload the included `demo-leads.csv` or use your own CSV with columns: `company,lastContact,dealValue,pipelineStage,notes`

---

## Tech Stack

- **React 19** + TypeScript + Vite
- **Tailwind CSS v4** for styling
- **CSV parsing** via Papaparse
- **Demo mode** with cached research — adapter architecture ready for live web search (SerpAPI, Tavily, etc.)
- **Zo Computer** — deployed via Zo Space

---

## Architecture

```
src/
├── types/index.ts           # TypeScript types (InputLead, Dossier, etc.)
├── data/
│   ├── demo-leads.ts        # 5 sample leads
│   └── cached-research.ts    # Pre-researched signals for demo
├── lib/
│   ├── pipeline/
│   │   ├── classifier.ts    # Scoring engine (HOT / WARM / COLD / NURTURE)
│   │   └── orchestrator.ts  # CSV parsing + batch processing
│   └── adapters/
│       ├── cached-adapter.ts # Demo adapter (instant, no API cost)
│       └── live-search-adapter.ts  # Ready for real API research
└── components/
    ├── UploadCSV.tsx        # File upload + paste fallback
    ├── ProcessingView.tsx   # Progress visualization
    ├── ResultsDashboard.tsx # Ranked leads with scores
    └── DossierView.tsx      # Full research dossier modal
```

---

## Scoring Logic

| Status | Signal |
|--------|--------|
| **HOT** | Resurfacing signals — new funding, rehiring, executive change |
| **WARM** | Some positive movement but not urgent |
| **COLD** | Negative signals or stalled |
| **NURTURE** | No clear signals — follow-up strategy |

Each lead gets a **Resurface Score (0–100)** based on signal strength, deal size, and days since last contact.

---

## Build It

```bash
bun install
bun run dev    # development
bun run build  # production build
```

---

## Shipped with Zo Computer

Deployed via Zo Space. The `dist/` folder is the production build.

---

## What's Next

- [ ] Live research adapter (SerpAPI / Tavily integration)
- [ ] Gmail/Outreach integration for direct outreach
- [ ] Batch export with talking points to CSV
- [ ] Slack/Discord webhook for hot lead alerts