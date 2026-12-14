# Frog BD — ব্যাঙ

Offline bilingual (EN/বাংলা) field guide to the frogs and toads of Bangladesh.
Run #632 of the MUSE Project Factory Ω (2026-12-14, 13:00 Asia/Dhaka slot).

**Live:** https://fahad3235.github.io/frog-bd/ · **Repo:** https://github.com/fahad3235/frog-bd

## Problem
Bangladesh's frogs are everywhere in the monsoon and almost nowhere in
accessible Bangla-first reference material. Species counts also disagree
across checklists (19 in 1982, 49 assessed in 2015, 62 in 2021, 96 in a
recent preprint synthesis) and are often quoted merged or without sources.

## Features
- **Guide** — 6 source-labelled fact cards + a "how the count grew" timeline;
  different lists are shown separately, never merged.
- **Species** — 12 profiled frogs/toads (bullfrog to Khare's stream frog)
  with EN/বাংলা/scientific search, habitat + status filters, favourites.
- **Identify** — habitat + size + skin ranking over the 12, labelled a
  shortlist, not a certain ID; cryptic cricket frogs stay a group.
- **Chorus Night** — 0–100 heuristic planner (month, rain, temperature,
  humidity), labelled not-a-prediction.
- **Sightings** — private localStorage log with validation (future and
  impossible dates rejected), JSON export, strict import, typed-DELETE erase.
- **Quiz** — 10 bilingual questions from the verified facts, persisted best.
- EN/বাংলা toggle persisted, Bengali digits, 390px mobile, zero network
  requests, no prices, no exact locations of rare species.

## Stack
Vanilla HTML/CSS/JS. No build step, no dependencies, no backend.

## Prerequisites
Any modern browser. Node.js only for running the tests.

## Install / run
```bash
git clone https://github.com/fahad3235/frog-bd.git
cd frog-bd
# open index.html, or:
python3 -m http.server 8000
```

## Environment
None. No secrets, no API keys, no `.env`.

## Testing
```bash
node tests/run-tests.js   # unit tests for the pure logic
node tests/smoke.mjs      # headless-Chrome smoke @1280 + @390 (needs Playwright chromium_headless_shell cache)
```
See `TEST_RESULTS.md` for the recorded results of this run.

## Deployment
GitHub Pages from `main` / root. Any static host works.

## Sources
IUCN Red List of Bangladesh 2015 (49 amphibians: 2 CR, 3 EN, 5 VU, 6 NT,
6 DD, 27 LC) · Banglapedia "Bullfrog" (largest frog, 17 cm body / 22 cm legs,
3,500–12,500 eggs) · Milonchari rapid assessment, IRCF Reptiles &
Amphibians 2020 · updated amphibian checklist synthesis, EcoEvoRxiv
(preprint; 96 native = 94 anurans + 2 caecilians).

## Limitations
12 of the recorded species are profiled, not all; sizes are classes
(small/medium/large) except the bullfrog's sourced measurements; the chorus
score is a heuristic; the 96 figure is a preprint and may change.

## Status
PUBLISHED_AND_VERIFIED (see TEST_RESULTS.md).
