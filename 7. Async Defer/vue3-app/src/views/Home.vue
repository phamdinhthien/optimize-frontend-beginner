<template>
  <div class="home">
    <div class="hero">
      <div class="hero-badge">Script loaded with <code>defer</code> — check DevTools Network tab</div>
      <h1>Async &amp; Defer</h1>
      <p>Control when scripts download and execute relative to HTML parsing. This Vue app is loaded with <code>defer</code> by default via Vite.</p>
    </div>

    <div class="section-label">Script Loading Strategies</div>
    <div class="feature-grid">
      <div class="feature-card card-red">
        <div class="feature-icon">🚫</div>
        <h3>Normal (Blocking)</h3>
        <p>Pauses HTML parsing until the script downloads and executes. Delays everything.</p>
        <div class="feature-code">&lt;script src="..."&gt;</div>
      </div>
      <div class="feature-card card-yellow">
        <div class="feature-icon">⚡</div>
        <h3>Async</h3>
        <p>Downloads in parallel, executes immediately when ready — may run before DOM is ready.</p>
        <div class="feature-code">&lt;script async src="..."&gt;</div>
      </div>
      <div class="feature-card card-green">
        <div class="feature-icon">✓</div>
        <h3>Defer</h3>
        <p>Downloads in parallel, executes after HTML is fully parsed — in document order.</p>
        <div class="feature-code">&lt;script defer src="..."&gt;</div>
      </div>
    </div>

    <div class="tip-box">
      <span>💡</span>
      <div>
        <strong>How to test:</strong> Open DevTools → Network tab → reload the page. Notice the external <code>script.js</code> from <code>localhost:3000</code> and its relationship to the Vue app bundle loading. Check the Waterfall view for timing.
      </div>
    </div>

    <div class="compare-table">
      <div class="table-heading">Quick Comparison</div>
      <table>
        <thead>
          <tr><th>Strategy</th><th>Blocks Parser</th><th>Execution Order</th><th>Best For</th></tr>
        </thead>
        <tbody>
          <tr><td><code>normal</code></td><td class="bad">Yes</td><td>Immediately</td><td>Avoid in &lt;head&gt;</td></tr>
          <tr><td><code>async</code></td><td class="good">No</td><td>ASAP after download</td><td>Independent scripts</td></tr>
          <tr><td><code>defer</code></td><td class="good">No</td><td>After DOM ready, in order</td><td>Most scripts</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.home { padding: 8px 0 40px; }

.hero {
  background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius);
  padding: 40px 32px; margin-bottom: 24px; text-align: center;
}
.hero-badge {
  display: inline-block; font-size: 12px; color: var(--accent-light);
  background: rgba(99,102,241,.12); border: 1px solid rgba(99,102,241,.25);
  border-radius: 100px; padding: 3px 12px; margin-bottom: 16px;
}
.hero h1 {
  font-size: clamp(24px, 4vw, 38px); font-weight: 800; letter-spacing: -.02em;
  color: #f1f5f9; margin-bottom: 12px;
}
.hero p { font-size: 15px; color: var(--muted); max-width: 520px; margin: 0 auto; }

.section-label {
  font-size: 11px; font-weight: 700; text-transform: uppercase;
  letter-spacing: .08em; color: var(--muted); margin-bottom: 12px;
}

.feature-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px; margin-bottom: 20px; }

.feature-card {
  background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius);
  padding: 22px; transition: transform .2s;
}
.feature-card:hover { transform: translateY(-2px); }
.feature-card.card-red  { border-color: rgba(239,68,68,.25);  background: rgba(239,68,68,.04); }
.feature-card.card-yellow { border-color: rgba(234,179,8,.25); background: rgba(234,179,8,.04); }
.feature-card.card-green  { border-color: rgba(34,197,94,.25);  background: rgba(34,197,94,.04); }

.feature-icon { font-size: 1.4rem; margin-bottom: 10px; }
.feature-card h3 { font-size: 15px; font-weight: 700; color: #f1f5f9; margin-bottom: 8px; }
.feature-card p { font-size: 13px; color: var(--text-2); line-height: 1.6; margin-bottom: 12px; }
.feature-code {
  font-family: 'Cascadia Code','Fira Code',Consolas,monospace; font-size: 11px;
  background: rgba(255,255,255,.06); border-radius: 5px; padding: 5px 9px;
  color: var(--accent-light); display: inline-block;
}

.tip-box {
  display: flex; gap: 12px; background: rgba(99,102,241,.08);
  border: 1px solid rgba(99,102,241,.2); border-radius: var(--radius);
  padding: 16px 20px; font-size: 14px; color: var(--text-2); margin-bottom: 20px;
}
.tip-box strong { color: var(--text); }

.compare-table { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); overflow: hidden; }
.table-heading {
  font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: .08em;
  color: var(--accent-light); padding: 14px 16px; border-bottom: 1px solid var(--border);
}
table { width: 100%; border-collapse: collapse; font-size: 14px; }
th {
  text-align: left; padding: 10px 16px; background: rgba(255,255,255,.03);
  color: var(--muted); font-size: 11px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase;
}
td { padding: 10px 16px; border-top: 1px solid rgba(255,255,255,.04); color: var(--text-2); }
td.good { color: var(--green); font-weight: 600; }
td.bad  { color: var(--red);   font-weight: 600; }

code {
  font-family: 'Cascadia Code','Fira Code',Consolas,monospace; font-size: .85em;
  background: rgba(255,255,255,.08); border-radius: 4px; padding: 1px 5px; color: var(--accent-light);
}
</style>
