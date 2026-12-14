# Test results — frog-bd (run #632, 2026-12-14)

- Unit: `node tests/run-tests.js` → **35/35 passed**
  (species/facts/quiz shape, EN+BN search, habitat/status/favourite filters,
  identify ranking, chorus score + input rejection, date validation incl.
  future + impossible dates, sighting validation, strict JSON import,
  quiz grading, Bengali digits).
- Smoke: `node tests/smoke.mjs` (headless Chrome, file://) → **34/34 passed**
  (17 @1280 + 17 @390: title, 6 tabs, 6 fact cards, 12 species, search,
  identify, chorus, sighting add/reject, quiz, BN toggle + digits,
  0 page errors, 0 http(s) network requests, no horizontal overflow).
- Repair cycles: 0.
