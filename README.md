# Frontend Performance Optimization — Demos

A collection of 10 hands-on demos covering the most important frontend performance optimization techniques.

**🚀 Live site:** [optimize-fe-beginner.vercel.app](https://optimize-fe-beginner.vercel.app/)

---

## Demos

| # | Technique | Stack | Server required |
|---|-----------|-------|----------------|
| 01 | [Critical Rendering Path](./1.%20CRP/) | HTML / CSS / JS | No |
| 02 | [Blocking Resources](./2.%20Blocking%20Resource/) | HTML + Express | Yes |
| 03 | [Code Splitting](./3.Code%20Split/) | Vue 3 + Vite | No |
| 04 | [Tree Shaking](./4.%20Tree%20Shaking/) | Vite + Rollup | No |
| 05 | [Compression](./5.%20Compress/) | Nginx + Docker | Yes |
| 06 | [Lazy Loading](./6.%20Lazy%20Loading/) | HTML / JS | No |
| 07 | [Async & Defer](./7.%20Async%20Defer/) | Vue 3 + Express | Yes |
| 08 | [Preload & Prefetch](./8.%20Preload%20Prefetch/) | HTML + Express | Yes |
| 09 | [Critical CSS](./9.%20Critical%20CSS/) | HTML / CSS | No |
| 10 | [Long Tasks](./10.%20Long%20Task/) | HTML / JS | No |

---

## Demo Details

### 01 · Critical Rendering Path
Visualize how the browser parses HTML, builds the DOM & CSSOM, and paints pixels to screen. Trigger reflow and repaint events interactively and observe them in the DevTools Performance tab.

**Key concepts:** DOM, CSSOM, Render Tree, Layout, Paint, Composite

### 02 · Blocking Resources
See how render-blocking scripts and stylesheets delay page display. Uses a local Express server that simulates slow-loading resources.

**Key concepts:** Render-blocking CSS, parser-blocking JS, waterfall analysis

> Requires: `cd "2. Blocking Resource/resource-server" && npm install && node server.js`

### 03 · Code Splitting
Split a Vue 3 app bundle into smaller chunks loaded on demand — via route-level lazy imports and `defineAsyncComponent`. Watch chunks load in the Network tab as you navigate.

**Key concepts:** Dynamic `import()`, `defineAsyncComponent`, Vue Router, Suspense

### 04 · Tree Shaking
Only the functions you import end up in the final bundle. A `math.js` file with 15 functions is imported with only 2 — the other 13 are eliminated at build time.

**Key concepts:** ES Modules, dead code elimination, Rollup, bundle visualizer

### 05 · Compression (Gzip / Brotli)
Configure Nginx to serve gzip-compressed assets and see up to 70% transfer size reduction on HTML, CSS, and JS files.

**Key concepts:** Gzip, Brotli, `Content-Encoding`, transfer size vs file size

> Requires: `cd "5. Compress" && docker-compose up`

### 06 · Lazy Loading
Compare two approaches to deferring off-screen image loading: the native `loading="lazy"` HTML attribute and the JavaScript `IntersectionObserver` API.

**Key concepts:** `loading="lazy"`, IntersectionObserver, LCP, bandwidth savings

### 07 · Async & Defer
Compare normal, `async`, and `defer` script loading strategies. A Vue 3 app loaded alongside an external slow script demonstrates real-world timing differences.

**Key concepts:** `async`, `defer`, DOMContentLoaded, parse blocking

> Requires: `cd "7. Async Defer/resource-server" && npm install && node server.js`

### 08 · Preload & Prefetch
Use resource hints to fetch critical assets early (`preload`) or prefetch resources for future navigations (`prefetch`). Observe priority differences in the Network tab.

**Key concepts:** `rel="preload"`, `rel="prefetch"`, `dns-prefetch`, resource priority

> Requires: `cd "8. Preload Prefetch/resource-server" && npm install && node server.js`

### 09 · Critical CSS
Inline above-the-fold CSS to unblock rendering and lazy-load non-critical styles via JavaScript. Improves First Contentful Paint without changing page appearance.

**Key concepts:** Critical CSS, render-blocking, FCP, JS lazy CSS loading

### 10 · Long Tasks
Break up JavaScript tasks that block the main thread for >50ms. Compare three approaches: unoptimized (blocking), Web Workers (off-thread), and task splitting with `setTimeout`.

**Key concepts:** Long Tasks, Web Workers, task splitting, INP, Scheduler API

---

## Running locally

```bash
# Clone
git clone https://github.com/phamdinhthien/optimize-frontend-beginner.git
cd optimize-frontend-beginner

# Serve the static landing page
npx serve .

# Build Vue/Vite demos (demos 3, 4, 7)
node build.js
```

Open [http://localhost:3000](http://localhost:3000) — then click any demo card.

For demos that require a local server (02, 05, 07, 08), follow the instructions shown on each demo page.

---

## Tech stack

- **Vue 3** + **Vite** — demos 03, 07
- **Rollup** bundle visualizer — demos 03, 04
- **Express** — resource delay simulation — demos 02, 07, 08
- **Nginx** + **Docker** — compression demo — demo 05
- Plain **HTML / CSS / JS** — all other demos
