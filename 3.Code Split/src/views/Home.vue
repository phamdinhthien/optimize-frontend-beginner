<template>
  <div class="home">
    <div class="hero">
      <div class="hero-badge">Route lazy-loaded via <code>() => import()</code></div>
      <h1>Code Splitting</h1>
      <p>Split your bundle into smaller chunks loaded on demand. Open DevTools → Network to watch chunks load as you navigate.</p>
    </div>

    <div class="section-label">Features</div>
    <div class="feature-grid">
      <div class="feature-card">
        <div class="feature-icon">⚡</div>
        <h3>Router Splitting</h3>
        <p>Each route is a separate chunk, loaded only when the user navigates to it.</p>
        <div class="feature-tag">Vue Router + dynamic import</div>
      </div>
      <div class="feature-card">
        <div class="feature-icon">📦</div>
        <h3>Async Components</h3>
        <p>Heavy components like modals are split into their own chunk and loaded on demand.</p>
        <div class="feature-tag">defineAsyncComponent</div>
      </div>
      <div class="feature-card">
        <div class="feature-icon">🚀</div>
        <h3>Smaller Initial Bundle</h3>
        <p>Users download only what they need right now — everything else loads lazily.</p>
        <div class="feature-tag">Faster FCP &amp; TTI</div>
      </div>
    </div>

    <div class="tip-box">
      <span class="tip-icon">💡</span>
      <div>
        <strong>How to test:</strong> Open DevTools → Network tab → navigate to the Products page. Watch the <code>Product-*.js</code> chunk load on first visit, then load instantly on return.
      </div>
    </div>
  </div>
</template>

<style scoped>
.home { padding: 8px 0 40px; }

.hero {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 40px 32px;
  margin-bottom: 24px;
  text-align: center;
}

.hero-badge {
  display: inline-block;
  font-size: 12px;
  color: var(--accent-light);
  background: rgba(99,102,241,.12);
  border: 1px solid rgba(99,102,241,.25);
  border-radius: 100px;
  padding: 3px 12px;
  margin-bottom: 16px;
}

.hero h1 {
  font-size: clamp(24px, 4vw, 38px);
  font-weight: 800;
  letter-spacing: -.02em;
  color: #f1f5f9;
  margin-bottom: 12px;
}

.hero p {
  font-size: 15px;
  color: var(--muted);
  max-width: 520px;
  margin: 0 auto;
}

.section-label {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: .08em;
  color: var(--muted);
  margin-bottom: 12px;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 12px;
  margin-bottom: 20px;
}

.feature-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 22px;
  transition: border-color .2s, transform .2s;
}
.feature-card:hover { border-color: rgba(99,102,241,.4); transform: translateY(-2px); }

.feature-icon { font-size: 1.5rem; margin-bottom: 12px; }

.feature-card h3 {
  font-size: 15px;
  font-weight: 700;
  color: #f1f5f9;
  margin-bottom: 8px;
}

.feature-card p {
  font-size: 13px;
  color: var(--text-2);
  line-height: 1.6;
  margin-bottom: 12px;
}

.feature-tag {
  display: inline-block;
  font-size: 11px;
  font-weight: 600;
  color: var(--accent-light);
  background: rgba(99,102,241,.1);
  border-radius: 4px;
  padding: 2px 8px;
  font-family: 'Cascadia Code', 'Fira Code', Consolas, monospace;
}

.tip-box {
  display: flex;
  gap: 12px;
  background: rgba(99,102,241,.08);
  border: 1px solid rgba(99,102,241,.2);
  border-radius: var(--radius);
  padding: 16px 20px;
  font-size: 14px;
  color: var(--text-2);
}
.tip-box strong { color: var(--text); }
.tip-icon { font-size: 18px; flex-shrink: 0; }

code {
  font-family: 'Cascadia Code', 'Fira Code', Consolas, monospace;
  font-size: .85em;
  background: rgba(255,255,255,.08);
  border-radius: 4px;
  padding: 1px 5px;
  color: var(--accent-light);
}
</style>
