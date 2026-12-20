'use strict';
// DECO scanner quiet mode: routine progress is counted, not printed.
// Only hits, errors and periodic summaries reach the sink.
class QuietScanner {
  constructor({ sink = console.log, summaryEvery = 1000, now = Date.now } = {}) {
    this.sink = sink; this.summaryEvery = summaryEvery; this.now = now;
    this.stats = { scanned: 0, hits: 0, errors: 0, suppressed: 0, startedAt: now() };
    this.seen = new Set();
  }
  progress(n = 1) {
    this.stats.scanned += n; this.stats.suppressed += n;
    if (this.summaryEvery > 0 && this.stats.scanned % this.summaryEvery === 0) this.summary();
  }
  hit(id, detail = '') {
    if (this.seen.has(id)) { this.stats.suppressed++; return false; }
    this.seen.add(id); this.stats.hits++;
    this.sink('[HIT] ' + id + (detail ? ' ' + detail : '')); return true;
  }
  error(err) { this.stats.errors++; this.sink('[ERROR] ' + (err && err.message ? err.message : String(err))); }
  summary() {
    const s = this.stats;
    this.sink('[SUMMARY] scanned=' + s.scanned + ' hits=' + s.hits + ' errors=' + s.errors + ' suppressed=' + s.suppressed);
    return { ...s, elapsedMs: this.now() - s.startedAt };
  }
}
module.exports = { QuietScanner };
