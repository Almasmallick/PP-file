<div align="center">

# THE PORT PARADOX, SEEN FROM SPACE

**Are India's major ports converting cargo growth into operational efficiency and financial strength — and does independent satellite-derived activity data corroborate official reporting?**

An independent research project by **Almas Uddin Mallick**

<br>

### [ VIEW LIVE WEBSITE — DEPLOYMENT PENDING ]

*The URL will be added here after the Vercel deployment is approved. No live address exists yet.*

<br>

![React 19](https://img.shields.io/badge/React-19-0B1B2E?logo=react&logoColor=3FD0C9)
![Vite 8](https://img.shields.io/badge/Vite-8-0B1B2E?logo=vite&logoColor=F2A93B)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-0B1B2E?logo=typescript&logoColor=3FD0C9)
![Static site](https://img.shields.io/badge/backend-none-0B1B2E)
![Claims verified](https://img.shields.io/badge/report%20claims%20re--verified-79%2F79-0B1B2E)

</div>

---

This README has two parts:

- **[Part I](#part-i--the-project)** describes the repository: research, architecture, data pipeline, setup, licensing.
- **[Part II](#part-ii--redesign-handoff-for-google-ai-studio)** is the design brief for a full visual redesign of the website. It is the single source of truth for that work.

> **Designer: read [§ II.0 Non-negotiables](#ii0--non-negotiables-read-first) before changing anything.** The site is a research instrument first. Every number on it is traced to a verified table.

---

# PART I — THE PROJECT

## 1. Research in one minute

| | |
|---|---|
| **Scope** | The 12 major port authorities of India, FY2010-11 to FY2024-25 (Indian financial years, April–March) |
| **Evidence** | Ministry of Ports, Shipping and Waterways *Basic Port Statistics of India*; port annual accounts; IMF PortWatch ship-tracking (AIS) data; World Bank GDP deflator |
| **Methods** | Trend classes with thresholds fixed before results; real-terms finance; capacity utilisation; growth agreement between satellite and official data; backtested forecasts to FY2029-30; labelled scenarios to 2047 |
| **Extension** | Future Readiness: external research dated 1 December 2026 on green energy, digitalisation, climate, future cargo and the space economy, with a status for every initiative |

**The paradox in six verified numbers.** Each is generated from the analytical outputs and re-checked on every build.

| Finding | Value |
|---|---|
| Major-port cargo, FY2010-11 → FY2024-25 | 570.1 → 854.9 MT |
| Major ports' share of India's port cargo | 64.4% → 53.5% |
| Operating ratio, 12 ports (2-yr averages, lower = stronger) | 65.9% → 42.6% |
| Real operating revenue per tonne (constant FY2024-25 Rs) | 247.7 → 248.5 (flat) |
| Overseas cargo growth, PortWatch vs official, FY2020-21 → FY2024-25 | 5.84% vs 5.78% a year |
| FY2029-30 projection (80% range) | 946.2 MT (884 – 1,091) |

**Reading:** the ports grew in scale and became financially stronger by cutting cost per tonne, not by earning more per tonne. Meanwhile they lost share to non-major ports. Satellite data confirms the system-wide growth, but port-by-port agreement is weaker.

## 2. Website features and routes

| Route | Page | Status |
|---|---|---|
| `/` | Homepage: identity, hero with two real small-multiple charts, ledger, the paradox as four questions, 12 ports by coast, research dimensions, methodology preview | complete |
| `/ports` | **Interactive India map**: 12 markers sized by cargo, hover/focus tooltip, click or Enter to select (`?port=CODE`, shareable), regional zoom, circular regional inset, port panel, Escape to reset | complete |
| `/ports/:code` | **12 port profiles** (`DPA MbPA JNPA MoPA NMPA CoPA SMP PPA VPA KPL ChPA VOCPA`): cargo, commodity mix, operations, finance, capacity, PortWatch, outlook, findings and limits | complete |
| `/compare?ports=A,B` | Compare 2–4 ports: side-by-side table with per-cell scope caveats, plus charts. No score, no ranking | complete |
| `/research` | Index of the seven exhibits | complete |
| `/research/cargo` (also `/paradox`) | Exhibit A, the cargo paradox | complete |
| `/research/operations` | Exhibit B, operational efficiency (definition break preserved) | complete |
| `/research/finance` | Exhibit C, financial strength | complete |
| `/research/mumbai` | Exhibit D, the Mumbai financial case | complete |
| `/research/satellite` | Exhibit E, the satellite check | complete |
| `/research/capacity` | Exhibit F, capacity | complete |
| `/research/outlook` (also `/outlook`) | Exhibit G, the 2030 outlook | complete |
| `/future` | Future Readiness: evidence ledger with filters, status mix, fossil-cargo exposure, space horizon | complete |
| `/data` | Data and methodology | complete |
| `*` | Not-found page | complete |

That is 28 URLs in all: the routes above, 12 profiles and the map's `?port=` state.

## 3. Technology

| Layer | Choice |
|---|---|
| Frontend | React 19, React Router 7, TypeScript, Vite 8. Static SPA with no backend |
| Charts and map | Hand-written inline SVG (`Charts.tsx`, `LineChart.tsx`, `Ports.tsx`). **No chart or map library and no API keys** |
| Styling | Plain CSS with design tokens (`website/src/styles/tokens.css`, `base.css`, `index.css`) |
| Fonts | Gloock (display) and IBM Plex Sans (text), from Google Fonts |
| Data | Python pipeline → generated JSON committed under `website/src/data/generated/` |
| Quality gates | Claim audit (79), homepage/site claim check, public-release guard, oxlint, `tsc` |
| Hosting | Vercel, configured but **not deployed** |

## 4. Architecture

```
MoPSW PDFs ─┐
port accounts ─┼─► src/ pipeline ─► cleaned workbook ─► notebooks/01_port_analysis.ipynb ─► outputs/tables (80 CSV)
IMF PortWatch ─┘                                                                              │
docs/future_readiness/*.csv (external research) ─────────────────────────────────────────────┤
data/raw/boundary (map sources, local only) ─► website/scripts/build_map.mjs ─► india_map.json │
                                                                                              ▼
                        website/scripts/build_data.py  (`npm run data`, local)
                          1. re-runs the report's 79-claim audit; refuses to write if any fails
                          2. exports whitelisted tables verbatim → src/data/generated/*.json
                          3. asserts derived values (real cost/t, revenue/t, forecast) against claims
                          4. writes manifest.json (inputs + SHA-256, attribution)
                                                                                              ▼
                        React pages read JSON via src/lib/{data,series,research,geo}.ts
                        numbers quoted in text come from claims.json by check id
```

```
website/
├── index.html                    fonts, title, meta description
├── vercel.json                   build, SPA rewrite, asset caching
├── public/                       favicon.svg, robots.txt, downloads/ (empty: nothing approved)
├── release/approved-downloads.json   allow-list for downloadable files (empty)
├── scripts/
│   ├── build_data.py             outputs → generated JSON (claim-gated)
│   ├── build_map.mjs             boundary → projected SVG paths (Web Mercator)
│   ├── check-home-data.mjs       every claim id used in src/ exists; derived values match
│   ├── check-public.mjs          release guard (runs before and after build)
│   ├── make-sitemap.mjs          writes sitemap.xml only when SITE_URL is set
│   └── run-data.mjs              `npm run data` wrapper
└── src/
    ├── App.tsx                   routes, lazy loading, per-route <title>
    ├── site.ts                   NAV and research-dimension lists (single route source)
    ├── components/  Chrome.tsx (nav, footer) · LineChart.tsx · Charts.tsx (MultiChart, HBars, StackBars)
    ├── lib/         data.ts · series.ts · research.ts · geo.ts
    ├── pages/       Home · Ports · PortProfile · Compare · Exhibits · FutureReadiness · Methodology · Pending
    ├── styles/      tokens.css · base.css
    ├── index.css    all page styles (stage-commented)
    └── data/generated/   claims, panel, ports, india_map, commodity, finance, capacity, portwatch,
                          portwatch_agreement, forecast_system, forecast_ports, capacity_outlook,
                          findings, ops_classes, mumbai_bridge, future_readiness, manifest (.json)
```

## 5. Methodology essentials

The full text is on `/data` and in `docs/`.

- **Turnaround definition break.** The definition changed in FY2019-20 (pilot boarding to pilot de-boarding). The two series are analysed separately and **never joined**.
- **Kolkata.** One authority with two docks (Kolkata Dock System, Haldia Dock Complex):
  - money and cargo are summed (calculated);
  - turnaround is weighted by ship calls;
  - idle time and output per ship-berth-day stay dock-level.
- **Finance.** Operating ratio is recalculated from the printed lines. Real money uses the World Bank GDP deflator in constant FY2024-25 rupees. Private terminals sit outside authority accounts.
- **Capacity.** Five years only (FY2020-21 → FY2024-25), and the capacity basis is not stated by the source.
- **PortWatch.**
  - It covers international, AIS-equipped traffic only, so it is compared with *overseas* cargo.
  - Mumbai and JNPA are one PortWatch port, so they are compared together.
  - Growth agreement is the main test; modelled tonnes are only indicative.
  - The Deendayal gap is unexplained.
- **Forecasts.** Univariate models chosen by rolling-origin backtest. Intervals come from past errors. Capacity is held static. Forecasts are always drawn apart from observations.
- **Future Readiness.**
  - Primary sources come first.
  - Eight status classes: operational, under implementation, contracted, announced, policy ambition, emerging opportunity, research hypothesis, speculative scenario.
  - "No verified evidence identified" is a statement about the evidence, not about the port.

## 6. Run it locally

```bash
cd website
npm ci
npm run dev            # http://localhost:5173
npm run build          # guard → type-check → build → guard on dist/ → sitemap (if SITE_URL)
npm run lint
npm run check:home     # every figure on the site vs the verified claims
```

**Regenerate data.** This is a local step and needs the research Python environment (pandas, openpyxl; set `MKL_THREADING_LAYER=SEQUENTIAL`).

```bash
npm run data           # outputs/ + docs/future_readiness → src/data/generated (re-verifies 79 claims)
npm run map            # map geometry from the boundary sources (kept out of Git; see docs/REPOSITORY_ARCHITECTURE.md)
```

To reproduce the analysis itself:

1. Re-obtain the sources from `data/raw/MANIFEST.csv`.
2. Run the `src/` pipeline.
3. Run `notebooks/01_port_analysis.ipynb`.
4. Run `deliverables/report/source/audit_claims.py`.

## 7. Deployment (not yet done; needs the author's approval)

1. Vercel → import the repository. Set **Root Directory `website`**.
2. Framework Vite, install `npm ci`, build `npm run build`, output `dist`. All of these are already in `vercel.json`.
3. No environment variables are required. Optionally set `SITE_URL=https://<final-domain>` so the build writes `sitemap.xml`.
4. Node 20 or later. SPA rewrite already configured.
5. Vercel does not run Python. Run `npm run data` locally and commit the regenerated JSON.

## 8. Licensing, attribution, privacy

| Item | Terms |
|---|---|
| MoPSW *Basic Port Statistics* | Government of India publication, cited |
| IMF PortWatch | Derived statistics published with attribution ("materially transformed"); **daily observations are never republished** |
| World Bank WDI deflator | CC BY 4.0 |
| India map boundary | DataMeet `india-soi` (Survey of India / Census of India 2011 data), **CC BY-SA 2.5 / ODbL**: the derived `india_map.json` keeps these terms and the credit must stay visible |
| Context land | Natural Earth, public domain |
| Mumbai and JNPA positions | NGA World Port Index |
| Future Readiness facts | 37 sources in `docs/future_readiness/FR_SOURCE_REGISTER.csv`; brief quotes with links only |
| Code and data licence | **Not yet chosen.** Required before the repository goes public |

**Never published:** raw source PDFs, Excel workbooks, daily PortWatch rows, internal AI-advice notes, and the report PDF and slide deck. The report and deck stay unavailable until their image licences are confirmed. The release guard enforces this at build time, and every release decision is recorded in `docs/PUBLIC_RELEASE_REGISTER.md` and `docs/RELEASE_CHECKLIST.md`.

## 9. Known limitations

- Associations, not causes. Cross-port evidence rests on 12 ports.
- No efficiency frontier (DEA), because cost data exclude private terminals.
- The revised turnaround series has only six annual points.
- No Indian port-level flood or sea-level study exists.
- Future Readiness has no port-specific digitalisation evidence; some rows rest on trade press (marked).
- The map is not an official Survey of India product, and harbour coastlines are coarse.
- An AI-assistance statement is still to be written by the author.

---

# PART II — REDESIGN HANDOFF FOR GOOGLE AI STUDIO

> **The brief:** keep every byte of research and every calculation. Throw away the look.
> Make a site that a *Financial Times* graphics editor, a NASA Earth Observatory designer and a naval chart-maker would each recognise as their own: a **premium maritime intelligence publication**, not a dashboard.

## II.0 — Non-negotiables (read first)

**What you may change:** CSS, tokens, layout, typography, component markup, motion, page composition, and new presentational components.

**What you must not change:** the data layer, its values, and the claims and caveats they carry.

| # | Rule | Why |
|---|---|---|
| 1 | **Never type a number into a page.** Numbers come from `claim('ID')` / `fmt('ID')`, from generated JSON, or from a documented calculation in `src/lib/*.ts`. | `npm run check:home` scans `src/` for claim ids; build-time claim gate |
| 2 | **Do not edit** `src/data/generated/*`, `scripts/build_data.py`, `scripts/check-*.mjs`, `src/lib/series.ts` / `research.ts` / `geo.ts` maths, or `india_map.json`. | Research integrity and map licence |
| 3 | **Keep every route and URL**, including `/ports?port=CODE`, `/compare?ports=…`, `/paradox`, `/outlook`. | Shareable links |
| 4 | **Never join the two turnaround series** across FY2019-20. Keep the break marker. | A definition change is not an improvement |
| 5 | **Kolkata is one authority.** One map marker; docks shown only as components. | Project decision |
| 6 | **Mumbai and JNPA stay separate markers**; PortWatch figures for them stay combined. | Geography vs data coverage |
| 7 | **Forecasts are always visually distinct** from observations (dash, band, separate colour). | Honesty |
| 8 | **Missing = "not available"**, never 0, never an empty bar. | Data rule |
| 9 | **No score, ranking or composite index** anywhere (comparison, profiles, Future Readiness). | Research design |
| 10 | **Every external initiative keeps its status and evidence date.** Policy ≠ achievement. | Future Readiness method |
| 11 | **Keep the map attribution** (Survey of India via DataMeet, CC BY-SA / ODbL; Natural Earth; NGA) and the IMF attribution line. | Licences |
| 12 | **No downloads** of the report or deck; `release/approved-downloads.json` stays as is. | Licences unresolved |
| 13 | **Keyboard and reduced motion**: markers are focusable buttons (Enter selects, Escape resets); `:focus-visible` on everything; every animation has a `prefers-reduced-motion` fallback; content visible without JS animations. | Accessibility |
| 14 | No backend, no map service with API keys, no tracking scripts. | Static, private-by-default |
| 15 | Placeholder, stock or AI-invented imagery must never pose as evidence. | Credibility |

**Acceptance gate.** The redesign is done only when all of these pass:

```bash
npm run check:home && npm run lint && npm run build
```

Then check:

- all 28 URLs render with no "NaN", "undefined" or 404;
- there is no horizontal scroll at 375, 768, 1280 or 1920 px.

## II.1 — What exists today: an honest audit

**What works and must be kept:** the data honesty, the routing, the map geometry and interactions, the per-cell caveats in the comparison, the Future Readiness ledger logic, and the methodology content.

| Problem | Where | Effect |
|---|---|---|
| Every page uses the same rhythm: title, paragraph, chart, hairline, repeat | Exhibits, profiles | Reads as a report printed on a screen, not a story |
| Charts are correct but plain: tiny labels, identical framing, no annotation layer | `Charts.tsx`, `LineChart.tsx` | The finding is not *shown*, only plotted |
| Hero is typographic only; the map, the project's strongest asset, is hidden one click away | `/` | No signature moment above the fold |
| Map sits in a box with a side panel; the inset is a plain ring | `/ports` | Looks like a widget, not an atlas |
| Profiles are long single columns of sections | `/ports/:code` | Not scannable; no "dossier" identity per port |
| Exhibits A–G look interchangeable | `/research/*` | No narrative sequencing between exhibits |
| Future Readiness is a long table | `/future` | Correct, but reads as an appendix instead of a briefing |
| Teal and navy are safe and slightly generic, with low contrast between surfaces | tokens | Weak depth hierarchy; little drama |
| No imagery at all, not even a favicon-level mark | assets | No memorable brand mark |

## II.2 — Reference study

| Reference | URL | Inspected | Pattern to adapt (not copy) |
|---|---|---|---|
| **The Pudding** | pudding.cool | live, 2026-12-01 | Bold dark index with a confident type scale. Each story is a self-contained visual essay with its own art direction inside a shared frame. **Adapt:** give each of the seven exhibits its own visual signature within one system. |
| **Our World in Data** | ourworldindata.org | live, 2026-12-01 | Calm serif headings, generous measure, "key insights" before charts, a sources and method tab on every chart. **Adapt:** a "How we know" drawer on every chart that links to `/data#section`. |
| **NASA Earth Observatory** | earthobservatory.nasa.gov | live, 2026-12-01 | Large imagery-led storytelling, restrained chrome, caption-as-evidence. **Adapt:** map-led openings with captions that state source and date. |
| **Financial Times visual journalism** | ig.ft.com | design knowledge (not opened this session) | Annotated charts in which the headline *is* the takeaway, plus scrollytelling with sticky graphics. **Adapt:** sticky-chart scrollytelling for Exhibits B, C and E. |
| **Reuters Graphics** | graphics.reuters.com | design knowledge | Maps used as narrative stages with step-by-step zooms. **Adapt:** map zoom choreography on `/ports` and in the homepage hero. |
| **Bloomberg Graphics** | bloomberg.com/graphics | design knowledge | Big-number typography, dramatic dark spreads, data-driven colour. **Adapt:** "sounding numerals" in profiles and the ledger. |
| **Readymag Websites of the Year** (via A1 Gallery) | readymag.com/websites-of-the-year | A1 Gallery record | Oversized display type over grid lines, editorial density. **Adapt:** chapter openers set big with a coordinate grid. |

## II.3 — Creative direction: *The Hydrographic Ledger*

**The idea.** The site is a **nautical chart of an argument**. Two instruments read the same coastline: the **Ledger** (the ministry's official numbers, set on cool survey-white paper) and the **Orbit** (ships seen from space, on deep night water). Every page stages the tension between them. Coastlines, latitude ticks, depth-sounding numerals and a red "break" buoy are the graphic language. Every one is functional, because each marks real geography, a real measure or a real discontinuity.

**Mood:** institutional gravity × investigative edge × cartographic precision. Quiet chrome, loud data.

**Not:** SaaS dashboard, card grid, glassmorphism, neon cyberpunk, container-ship stock photos, generic "AI" gradients.

### Colour system (proposal)

The current navy/teal is evaluated as too low in contrast between surfaces. The direction below deepens it and adds two semantic signals.

| Token | Hex | Role |
|---|---|---|
| `--abyss` | `#06101C` | page ground (night/orbit mode) |
| `--deep` | `#0B1B2E` | raised surfaces, panels |
| `--chart` | `#11263F` | land fill, chart plates |
| `--rule` | `#1E3550` | hairlines, grids |
| `--survey` | `#ECF0F2` | ledger/paper mode ground |
| `--ink` / `--ink-paper` | `#E8EEF2` / `#06101C` | text on night / on paper |
| `--muted` | `#8DA2B5` | secondary text (≥ 4.5:1 on abyss) |
| `--ais-cyan` | `#3FD0C9` | **data series** (official or observed) |
| `--sodium-amber` | `#F2A93B` | **exception / second reading** (PortWatch, forecasts, selected port) |
| `--buoy-red` | `#E5484D` | **breaks and discontinuities only** (FY2019-20 rule, "not comparable") |
| `--signal-green` | `#7BC67E` | Future Readiness "operational" only |

Rules:

- One semantic meaning per colour, site-wide.
- Lines with different units never share an axis.
- Check every pair for WCAG AA. On paper mode, use darker variants (cyan `#0E7C7B`, amber `#B26B00`, red `#B4232A`).

### Typography

| Role | Face | Use |
|---|---|---|
| Display | **Gloock** (keep, as it is already the brand) or an equally high-contrast serif | Headlines, chapter openers, big numbers at 72–160 px |
| Text | **IBM Plex Sans** | Body 17–19 px, line height 1.55, measure 60–72ch |
| Data | **IBM Plex Mono** (new) | Coordinates, FY labels, source codes, file ids, axis ticks. Mono is justified here because these are measurements |

Further rules:

- Fluid scale (`clamp`). Big numerals use tabular, lining figures.
- No tracked-caps eyebrows on headings. Small caps or mono labels only for data metadata (for example `20.28°N 86.65°E`).

### Grid, space, surfaces

- **Layout.** 12-column grid, 1360–1440 px cap, wide gutters. Break the grid on purpose for maps and hero charts, which bleed full width.
- **Spacing.** One 8-pt scale. Section rhythm varies with content (96, 144, 192 px); never the same gap everywhere.
- **Surfaces.**
  - Hairline rules and one elevation step, never cards inside cards.
  - "Plates" (framed chart areas with lat/long tick edges) replace generic cards.
  - Radius 0–2 px: charts are engraved, not bubbly.

### Chart language

1. **Headline = takeaway** ("Cargo rose by half; share fell"). The axis label says the unit.
2. **Annotation layer** on every key chart: callouts with leader lines at the points the text cites (values from claims).
3. **Direct labels** at line ends. Legends only when there are more than two series.
4. **Break buoy:** a red dashed vertical rule plus a mono caption at FY2019-20 wherever turnaround appears.
5. **Forecasts:** amber dashed line plus an 80% band, with "PROJECTION" in mono at the hand-off point.
6. **Uncertainty is visible:** bands, "not available" gaps drawn as broken lines, never interpolated.
7. **Sounding numerals:** small mono values placed beside data points the way depths sit on a chart, for highlighted years only.
8. Every chart gets a **"How we know"** drawer: source, formula, caveat, and a link to `/data#…`.

### Iconography and illustration

- A custom line set drawn on a 1.5 px stroke: anchor/berth, crane, buoy, satellite, ledger, wave, compass. No emoji, no mixed libraries.
- **Brand mark:** a monoline compass rose whose north needle is a satellite track. Use it in the favicon, the nav and the footer.
- **Original visuals** to commission or generate (labelled as illustration, never evidence):
  - abstract bathymetric contour fields for section backgrounds;
  - stylised port-infrastructure linework (quay, crane silhouettes) for chapter openers;
  - a night "orbit" texture built from the real coastline path with a faint glow.

### Motion

- **Purposeful only:** line draw-on (once), map zoom (≤ 600 ms, ease-out), number roll-up on first view, scroll-linked chart steps.
- **No:** parallax on text, perpetual loops, hover-scale on images.
- **`prefers-reduced-motion`:** instant states and identical content.

### Responsive

- **Mobile (375):** single column; map first, then a swipeable port strip; charts keep their annotations as stacked notes; tables collapse into labelled rows (pattern already in place on `/future`).
- **Tablet:** two-column dossier.
- **1920:** grid capped, gutters grow, never more columns.

### Accessibility

- AA contrast.
- Focus rings at least 3:1 and instant.
- Every chart is an SVG with `role="img"` and a sentence `aria-label` (already implemented; keep it).
- Tables stay real `<table>` elements.
- Skip link, logical headings, 44 px targets.

## II.4 — The five signature experiences

### A. Homepage: "Two Readings of One Coastline"
- **Above the fold:** full-bleed night India coastline (the real `india_map.json`), title and question on the left, 12 port markers on the right.
- **Scroll-scrub FY2010-11 → FY2024-25:**
  - markers grow with each port's real `cargo_handled` per year (from `panel.json`);
  - the two hero lines draw in sync (cargo up, cyan; share down, amber).
- **Chapter rail** (sticky, right edge): Paradox → Ports → Exhibits → Outlook → Future → Method.
- **"The Ledger" band** in paper mode: five sounding numerals (existing claim ids).
- **The Paradox** as four questions, each answered by a mini chart with a verdict word: *Yes / At first / Yes, by cost / Not yet*.
- **Differentiator strip:** "Official statistics × port accounts × satellite AIS", with one line each on what that source cannot show.
- Concept: `docs/design_references/02_homepage_concept.svg`.

### B. India map: the atlas
- **Full-viewport atlas.** Latitude and longitude ticks on the frame; faint glowing coast; context land darker.
- **Hover:** a tooltip styled as a mono "sounding" label.
- **Selecting a port:**
  - the map zooms to the region (keep the current SVG transform maths);
  - the **circular inset** becomes a "lens" with a scale bar and amber ring;
  - the right drawer opens as a **dossier preview** (file code, coordinates, cargo numeral, 15-year line, "Open dossier", "Compare").
- A timeline scrub could replay marker growth from `panel.json`.
- **Mobile:** map on top, swipeable port strip below.
- **Keep:** geometry, projection, marker area ∝ cargo, Kolkata single marker, Mumbai/JNPA separate, keyboard, `?port=` URLs, attribution.
- Concept: `03_interactive_map_concept.svg`.

### C. Port profiles: intelligence dossiers
- **Header band:**
  - `DOSSIER {CODE} · lat/long · state · coast` in mono;
  - port name huge;
  - a mini coastline locator (inset style);
  - a tab rail: Cargo · Commodities · Operations · Finance · Capacity · From space · Outlook · Findings. Tabs can be sticky anchors; keep all content on one page for printing.
- **Lead numeral:** FY2024-25 cargo and share of the 12 ports.
- **Evidence plates:** each section opens with its rule-based class as a "finding stamp" (the existing `findings.json` text). Exceptions get an **amber plate** (for example the Deendayal PortWatch gap); breaks get a **red buoy**.
- **Kolkata:** a two-dock schematic (KDS and HDC on the Hooghly), labelled schematic, with authority-level figures.
- Concept: `05_port_profile_dossier_concept.svg`.

### D. Research exhibits: seven investigative chapters
- Each exhibit is a **scrollytelling chapter**: a sticky chart on the left, three to five narrative steps on the right. Each step highlights a segment or annotation. Numbers come from claims.
- Give each chapter a distinct art direction within the system:

| Exhibit | Treatment |
|---|---|
| A Cargo | Diverging pair: tonnes rise while the share line sinks, with a split-screen "growth vs position" |
| B Operations | The break buoy as a dramatic red rule; two separate eras |
| C Finance | "Scissor" chart: cost per tonne falls under flat revenue per tonne; the gap shaded as "where the margin came from" |
| D Mumbai | Waterfall from operating surplus to deficit, built from `mumbai_bridge.json` lines; framed explicitly as one port's case |
| E Satellite | **Ledger vs Orbit slider.** Drag a divider between official and PortWatch lines; the Mumbai+JNPA merge and the Deendayal ratio are amber callouts |
| F Capacity | Gauge-free: horizontal bars against a 60% pressure rule; the five-year window marked |
| G Outlook | Fan chart: history solid, projection dashed with an 80% band; the "PROJECTION" hand-off is explicit |

- Chapter navigation: "Exhibit B of G", next and previous, and a progress line.
- Concept: `04_chart_storytelling_concept.svg`.

### E. Future Readiness: an intelligence briefing
- **Opener:** "Briefing · researched 1 December 2026", with the Harit Sagar targets as a *policy* panel set clearly apart.
- **Status lanes:** five horizontal lanes (Operational → Implementation → Contracted/Announced → Policy → Hypothesis/Speculative). Each initiative is a dot placed by its **evidence date** and coloured by status; click a dot to open its evidence card (evidence, limitation, source links). Port filter. This is a status-and-date view, **never a score**.
- **Exposure:** coal and POL share bars (existing calculation) with the original study's "growth at risk" note beside them.
- **Space horizon:** four-column timeline (Established · Plausible · Speculative), with Kulasekarapattinam ↔ V.O. Chidambaranar 48.9 km drawn as a dashed "hypothesis" arc on a mini map.

## II.5 — Page-by-page specification

| Page | Purpose | Current problems | Treatment | Hierarchy | Key interactions | Assets | Charts | Mobile | Must stay |
|---|---|---|---|---|---|---|---|---|---|
| Homepage `/` | Hook, explain the paradox, route readers | Typographic hero, map hidden, uniform sections | Night coastline hero + scroll scrub, paper ledger, four-question paradox, chapter rail | Title → question → map/lines → ledger → paradox → ports → exhibits → method | Year scrub, chapter rail, CTA to `/ports` and `/research` | Real coastline, brand mark | Hero dual lines, mini verdict charts | Map below title; scrub becomes tap-step | All claim ids, research-question wording, author, disclaimer |
| Map `/ports` | Signature geographic entry | Boxed widget, plain inset | Full-viewport atlas, lens inset, dossier drawer | Map → selected port → actions | Hover, click/Enter, Escape, `?port=` | Lat/long frame | Port cargo line in drawer | Swipeable port strip | Geometry, sizing, Kolkata/Mumbai/JNPA rules, attribution |
| Profiles `/ports/:code` ×12 | Everything about one port | Long single column | Dossier header, tab rail, evidence plates, finding stamps | Identity → cargo → sections → findings | Tab anchors, compare jump, map jump | Mini locator, Kolkata schematic | Existing MultiChart/StackBars restyled | Tabs become a scrollable chip row | All sections, caveat notes, "not available" labels |
| Compare `/compare` | Side by side, no ranking | Plain picker and table | Instrument panel: port chips with mini coast markers; aligned small multiples | Picker → table → charts | 2–4 selection, URL state | Port colour slots (a teal ramp, not a ranking) | Small multiples on a shared axis where units match | Table becomes stacked cards per measure | Per-cell caveats, column order = selection |
| Exhibit A | Growth ≠ position | Generic | Diverging pair, split screen | Takeaway → chart → why → limits | Scroll steps | — | Dual lines (separate axes) | Steps stacked under chart | Claim values, limits text |
| Exhibit B | Efficiency with the break | Generic | Red break buoy, two eras | Same | Steps | — | Two unjoined series | Same | **No joining** |
| Exhibit C | Cost vs revenue | Generic | Scissor chart | Same | Steps | — | OR line + rev/cost per tonne | Same | Real-terms labels |
| Exhibit D | Mumbai case | Generic | Waterfall bridge | Same | Hover each bar shows its source page | — | Waterfall from bridge lines | Waterfall becomes vertical | "One port's case" framing |
| Exhibit E | Satellite check | Generic | Ledger-vs-Orbit slider | Same | Drag divider | — | Official vs PortWatch | Toggle instead of drag | Mumbai+JNPA, Deendayal, coastal caveats |
| Exhibit F | Capacity | Generic | Bars against a 60% rule | Same | Steps | — | HBars | Same | Five-year limit, basis unstated |
| Exhibit G | 2030 outlook | Generic | Fan chart + port table | Same | Hover port row highlights its band | — | History vs projection | Same | Projection distinct; assumptions text |
| Future `/future` | Forward briefing | Long table | Status lanes by evidence date + evidence cards | Briefing → policy panel → lanes → exposure → space | Filters, dot to card | Status glyphs, hypothesis arc | Lanes, exposure bars | Lanes become a vertical list grouped by status | Statuses, dates, sources, "no evidence ≠ absence" |
| Method `/data` | Trust | Plain long text | Paper-mode "field manual": sticky numbered TOC, formula plates, red margin notes for caveats, pipeline diagram | TOC → sections | Anchor nav, copy-link per section | Pipeline diagram | — | TOC becomes top select | All caveats, attribution, formulas |

Concept for `/data`: `06_methodology_editorial_concept.svg`.

## II.6 — Component guidance

| File | Restyle freely | Do not change |
|---|---|---|
| `src/index.css`, `src/styles/tokens.css`, `base.css` | ✅ everything | Keep `:focus-visible` and reduced-motion blocks |
| `components/Chrome.tsx` | ✅ nav/footer layout, brand mark | Footer disclaimer, attribution lines, downloads gate |
| `components/Charts.tsx`, `LineChart.tsx` | ✅ styling, annotation layer, new chart types | Segment handling (no joining), zero-baseline for bars, `aria-label` sentences, "not available" rendering |
| `pages/*.tsx` | ✅ composition, sections, wrappers | Data calls, claim ids, caveat text, routes, query-string state |
| `lib/*.ts`, `scripts/*`, `data/generated/*` | ❌ | Everything |

You may add new presentational components (scrollytelling stepper, slider, waterfall, status lanes). Each must read existing data only.

## II.7 — Asset inventory

| Asset | Status | Action |
|---|---|---|
| `public/favicon.svg` | placeholder | **Replace** with the compass/satellite brand mark |
| India map geometry (`india_map.json`) | licensed, attributed | **Retain**, restyle only |
| Fonts (Gloock, IBM Plex Sans) | open licence (Google Fonts) | Retain; **add** IBM Plex Mono |
| Charts | code-generated from data | Retain the logic, restyle |
| Report cover photographs and figures | **restricted**: licences unconfirmed | **Do not use** on the site |
| Report PDF and deck | **held** | No download links |
| Photographs | none on site | Avoid stock ship photos. If photography is wanted, use only licensed satellite imagery (e.g. Copernicus Sentinel-2, with attribution) and caption it as illustration, not evidence |
| New illustrations | none | **Create:** brand mark, contour fields, infrastructure linework, status glyphs. Original, labelled illustration |
| `docs/design_references/*.svg` | original concept boards | Reference only, never shipped as site imagery |

## II.8 — Visual references (original concept boards)

These are **concepts made for this brief, not screenshots of the current site.** Their geometry and numbers are the project's real data.

| | |
|---|---|
| **Moodboard: The Hydrographic Ledger**<br>![Moodboard](docs/design_references/01_moodboard_hydrographic_ledger.svg) | **Homepage: Two Readings of One Coastline**<br>![Homepage](docs/design_references/02_homepage_concept.svg) |
| **Interactive map atlas**<br>![Map](docs/design_references/03_interactive_map_concept.svg) | **Chart storytelling (Exhibit B)**<br>![Chart](docs/design_references/04_chart_storytelling_concept.svg) |
| **Port profile as dossier**<br>![Dossier](docs/design_references/05_port_profile_dossier_concept.svg) | **Methodology field manual (paper mode)**<br>![Method](docs/design_references/06_methodology_editorial_concept.svg) |

### High-fidelity concept renders (PNG)

These are rendered from HTML with the real fonts (Gloock, IBM Plex Sans, IBM Plex Mono), the real India boundary, the real port positions and real values. They are **concepts, not screenshots** of the current site. Aim for this level of finish or higher.

| | |
|---|---|
| **R1 Homepage hero:** night coastline, headline, synced cargo vs share scrubber<br>![R1](docs/design_references/renders/r1_homepage_hero.png) | **R2 Map atlas:** lat/long frame, amber lens inset, dossier drawer, attribution<br>![R2](docs/design_references/renders/r2_map_atlas.png) |
| **R3 Exhibit as story:** sticky chart, red definition-break buoy, narrative steps<br>![R3](docs/design_references/renders/r3_exhibit_story.png) | **R4 Port dossier:** file header, lead numeral, finding plate, amber exception plate, finance scissor<br>![R4](docs/design_references/renders/r4_port_dossier.png) |
| **R5 Future Readiness briefing:** status lanes, each dot placed by its real evidence date (not a score)<br>![R5](docs/design_references/renders/r5_future_briefing.png) | **R6 Mobile:** home, map with swipeable port strip, Kolkata dossier<br>![R6](docs/design_references/renders/r6_mobile_triptych.png) |

### Live websites to study

These come from the A1 Gallery design library and live inspection. Open them for motion and interaction; adapt the pattern, never the brand.

| Site | Why it is relevant | Pattern to borrow |
|---|---|---|
| [Eclipse Space](https://www.eclipse.space/) ([A1 record](https://www.a1.gallery/website/eclipse-space)) | Satellite company; big type, black-and-white, scroll animation | Monochrome "orbit" sections, scroll-revealed big headings |
| [The New Industrials](https://thenewindustrials.com/) ([A1](https://www.a1.gallery/website/the-new-industrials)) | Editorial piece on logistics, energy and space | Outline display type and editorial chaptering for the exhibits |
| [Readymag: Websites of the Year](https://readymag.com/websites-of-the-year) ([A1](https://www.a1.gallery/website/websites-of-the-year)) | Dark editorial with oversized type on grid lines | Chapter openers set huge over a coordinate grid |
| [Griflan](https://www.a1.gallery/website/griflan) (A1) | Dark ground, warm high-contrast serif hero | Serif-led hero confidence on a near-black field |
| [Spaces](https://spaces.is/) ([A1](https://www.a1.gallery/website/spaces)) | Full-bleed landscape with giant type | Full-bleed geography (our coastline) behind display type |
| [The Pudding](https://pudding.cool/) | Visual essays, each with its own art direction | One distinct visual signature per exhibit |
| [Our World in Data](https://ourworldindata.org/co2-and-greenhouse-gas-emissions) | Key insights before charts, sources on every chart | The "How we know" drawer |
| [NASA Earth Observatory](https://earthobservatory.nasa.gov/) | Imagery-led storytelling with captions as evidence | Map-led openers with source and date captions |

Mobbin was checked, but its connector needs a paid plan, so no Mobbin screens are included. Webflow and BuildCAD are not reference libraries (Webflow edits a Webflow site; BuildCAD makes 3D-printable parts), so they were not used.

## II.9 — Definition of done for the redesign

- [ ] All 15 rules in § II.0 respected.
- [ ] `npm run check:home`, `npm run lint` and `npm run build` pass, and the guard reports 0 approved downloads.
- [ ] 28 URLs render; no NaN or undefined; all internal links resolve.
- [ ] No horizontal overflow at 375, 768, 1280 or 1920 px; Lighthouse accessibility ≥ 95.
- [ ] Reduced-motion mode shows identical content.
- [ ] Every chart keeps its source note and gains a "How we know" link.
- [ ] Map attribution, IMF attribution and disclaimer visible.
- [ ] No new numbers typed; no research conclusion reworded into a stronger claim.

---

<div align="center">

**The Port Paradox, Seen from Space** · research, analysis and website by **Almas Uddin Mallick**

An independent research project. It is not a publication of the Government of India, the Ministry of Ports, Shipping and Waterways, any port authority or the IMF.

</div>
