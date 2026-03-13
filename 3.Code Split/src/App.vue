<template>
  <div id="app">
    <nav class="navbar">
      <div class="nav-container">
        <div class="nav-left">
          <a href="../../index.html" class="nav-back">← Quay lại</a>
          <span class="nav-title">Code Splitting</span>
        </div>
        <div class="nav-links">
          <router-link to="/" class="nav-link">Trang Chủ</router-link>
          <router-link to="/product" class="nav-link">Sản Phẩm</router-link>
        </div>
        <span class="nav-badge">03 · JavaScript</span>
      </div>
    </nav>

    <main class="main-content">
      <router-view v-slot="{ Component }">
        <Suspense>
          <template #default>
            <component :is="Component" />
          </template>
          <template #fallback>
            <div class="loading">
              <div class="spinner"></div>
              Đang tải chunk…
            </div>
          </template>
        </Suspense>
      </router-view>
    </main>
  </div>
</template>

<script>
export default { name: 'App' }
</script>

<style>
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --bg: #0f1117;
  --surface: #1a1d27;
  --surface-2: #21253a;
  --border: #2a2d3e;
  --accent: #6366f1;
  --accent-light: #818cf8;
  --green: #22c55e;
  --text: #e2e8f0;
  --text-2: #94a3b8;
  --muted: #64748b;
  --radius: 10px;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background: var(--bg);
  color: var(--text);
  min-height: 100vh;
  line-height: 1.6;
}

.navbar {
  background: var(--surface);
  border-bottom: 1px solid var(--border);
  padding: 0 24px;
  height: 52px;
  display: flex;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 100;
}

.nav-container {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 16px;
}

.nav-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.nav-back {
  font-size: 13px;
  font-weight: 500;
  color: var(--muted);
  text-decoration: none;
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px solid var(--border);
  transition: color .15s, border-color .15s;
  white-space: nowrap;
}
.nav-back:hover { color: var(--text); border-color: #475569; }

.nav-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-2);
}

.nav-links {
  display: flex;
  gap: 4px;
  margin-left: auto;
}

.nav-link {
  color: var(--muted);
  text-decoration: none;
  padding: 5px 12px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  transition: background .15s, color .15s;
}
.nav-link:hover { background: rgba(255,255,255,.06); color: var(--text); }
.nav-link.router-link-active { background: rgba(99,102,241,.15); color: var(--accent-light); }

.nav-badge {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: .06em;
  text-transform: uppercase;
  color: var(--accent-light);
  background: rgba(99,102,241,.12);
  border: 1px solid rgba(99,102,241,.25);
  border-radius: 100px;
  padding: 3px 10px;
  white-space: nowrap;
}

.main-content {
  max-width: 1100px;
  margin: 0 auto;
  padding: 32px 24px 80px;
  min-height: calc(100vh - 52px);
}

.loading {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  font-size: 15px;
  color: var(--muted);
  gap: 10px;
}

.spinner {
  width: 18px;
  height: 18px;
  border: 2px solid rgba(99,102,241,.2);
  border-top-color: var(--accent);
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
  flex-shrink: 0;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
