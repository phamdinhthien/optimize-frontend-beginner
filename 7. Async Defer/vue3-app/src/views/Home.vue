<template>
  <div class="home">
    <div class="hero">
      <div class="hero-badge">Script tải với <code>defer</code> — kiểm tra tab Network trong DevTools</div>
      <h1>Async &amp; Defer</h1>
      <p>Kiểm soát thời điểm script tải xuống và thực thi so với quá trình parse HTML. Vue app này được tải với <code>defer</code> mặc định qua Vite.</p>
    </div>

    <div class="section-label">Chiến Lược Tải Script</div>
    <div class="feature-grid">
      <div class="feature-card card-red">
        <div class="feature-icon">🚫</div>
        <h3>Bình Thường (Chặn)</h3>
        <p>Tạm dừng parse HTML cho đến khi script tải xuống và thực thi xong. Làm trễ mọi thứ.</p>
        <div class="feature-code">&lt;script src="..."&gt;</div>
      </div>
      <div class="feature-card card-yellow">
        <div class="feature-icon">⚡</div>
        <h3>Async</h3>
        <p>Tải song song, thực thi ngay khi sẵn sàng — có thể chạy trước khi DOM sẵn sàng.</p>
        <div class="feature-code">&lt;script async src="..."&gt;</div>
      </div>
      <div class="feature-card card-green">
        <div class="feature-icon">✓</div>
        <h3>Defer</h3>
        <p>Tải song song, thực thi sau khi HTML được parse hoàn toàn — theo thứ tự document.</p>
        <div class="feature-code">&lt;script defer src="..."&gt;</div>
      </div>
    </div>

    <div class="tip-box">
      <span>💡</span>
      <div>
        <strong>Cách kiểm tra:</strong> Mở DevTools → tab Network → reload trang. Chú ý <code>script.js</code> bên ngoài từ <code>localhost:3000</code> và mối quan hệ với việc tải bundle Vue app. Xem Waterfall để thấy thời gian.
      </div>
    </div>

    <div class="compare-table">
      <div class="table-heading">So Sánh Nhanh</div>
      <table>
        <thead>
          <tr><th>Chiến Lược</th><th>Chặn Parser</th><th>Thứ Tự Thực Thi</th><th>Phù Hợp Nhất</th></tr>
        </thead>
        <tbody>
          <tr><td><code>normal</code></td><td class="bad">Có</td><td>Ngay lập tức</td><td>Tránh trong &lt;head&gt;</td></tr>
          <tr><td><code>async</code></td><td class="good">Không</td><td>Ngay khi tải xong</td><td>Script độc lập</td></tr>
          <tr><td><code>defer</code></td><td class="good">Không</td><td>Sau khi DOM sẵn sàng, theo thứ tự</td><td>Hầu hết script</td></tr>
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
