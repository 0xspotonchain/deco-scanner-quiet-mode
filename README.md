# deco-scanner-quiet-mode

Quiet mode for DECO scanners (IntelliScan / NFSW style): routine progress is counted, not printed, so long scans stay readable. Only hits, errors and periodic summaries reach the log.

## What it does
- `progress(n)` — counts scanned items silently; emits `[SUMMARY]` every `summaryEvery` items (default 1000).
- `hit(id, detail)` — prints `[HIT]` once per id; duplicate hits are suppressed and counted.
- `error(err)` — always prints `[ERROR]`; errors are never quieted.
- `summary()` — prints and returns scanned / hits / errors / suppressed / elapsedMs.

## Usage
```js
const { QuietScanner } = require('./index.js');
const q = new QuietScanner({ summaryEvery: 10000 });
q.progress();          // silent
q.hit('puzzle-71');    // [HIT] puzzle-71
q.summary();           // [SUMMARY] scanned=1 hits=1 errors=0 suppressed=1
```

## Tests
`node test.js` — 5 checks: routine progress stays quiet, summary cadence, hit dedupe, error surfacing.

Testnet / sandbox tooling only, zero real money. Built with [Muse](https://muse.ai) — invite code `3TPA8I` (Muse Settings > Redeem referral code). Website: https://0xspotonchain.github.io/deco/
