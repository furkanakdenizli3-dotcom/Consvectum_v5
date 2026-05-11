/* ═══════════════════════════════════════════
   CONSVECTUM — Enhancements (v2)
═══════════════════════════════════════════ */

/* ── TOAST SYSTEM ── */
function ensureToastStack() {
  let s = document.getElementById('toast-stack');
  if (!s) {
    s = document.createElement('div');
    s.id = 'toast-stack';
    s.className = 'toast-stack';
    s.setAttribute('aria-live', 'polite');
    s.setAttribute('aria-atomic', 'true');
    document.body.appendChild(s);
  }
  return s;
}
const ICONS = {
  success: '<svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>',
  error: '<svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  info: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>'
};
function toast(opts) {
  const { title = '', message = '', type = 'info', duration = 4200 } = (typeof opts === 'string' ? { message: opts } : opts) || {};
  const stack = ensureToastStack();
  const el = document.createElement('div');
  el.className = 'toast ' + type;
  el.setAttribute('role', 'status');
  el.innerHTML = `
    <div class="toast-icon">${ICONS[type] || ICONS.info}</div>
    <div class="toast-body">
      ${title ? `<div class="toast-title">${title}</div>` : ''}
      <div class="toast-msg">${message}</div>
    </div>
    <button class="toast-close" aria-label="Kapat">×</button>`;
  stack.appendChild(el);
  requestAnimationFrame(() => el.classList.add('show'));
  const dismiss = () => {
    el.classList.remove('show');
    setTimeout(() => el.remove(), 350);
  };
  el.querySelector('.toast-close').addEventListener('click', dismiss);
  if (duration > 0) setTimeout(dismiss, duration);
  return el;
}
window.toast = toast;

/* ── LANG INIT (fix: respect localStorage on first paint) ── */
function initLangFromStorage() {
  const lang = localStorage.getItem('cvLang') || 'tr';
  if (typeof setLang === 'function') setLang(lang);
  document.documentElement.lang = lang;
}

/* ── COUNTER ANIMATION ── */
function animateCounter(el, target, opts = {}) {
  const { duration = 1400, prefix = '', suffix = '', decimals = 0 } = opts;
  const start = performance.now();
  const startVal = 0;
  function tick(now) {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    const val = startVal + (target - startVal) * eased;
    el.textContent = prefix + val.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + suffix;
    if (t < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
window.animateCounter = animateCounter;

/* ── LIVE FEED on hero ── */
const LIVE_FEED_ITEMS_TR = [
  { tag: 'RFQ-2026-0089', text: 'İstanbul · HEA 240 Profil · 6 teklif alındı', amt: '₺4.12M' },
  { tag: 'TND-2026-0091', text: 'Ankara · Rebar B500C · İhale açıldı', amt: '$367K' },
  { tag: 'RFQ-2026-0084', text: 'İzmir · Galvaniz Sac · Sözleşme imzalandı', amt: '₺2.84M' },
  { tag: 'TND-2026-0088', text: 'Kocaeli · Cu Boru DN50 · 4 tedarikçi teklif verdi', amt: '$148K' },
  { tag: 'RFQ-2026-0079', text: 'Bursa · Ytong A3 · Sevkiyat başladı', amt: '₺1.96M' },
  { tag: 'TND-2026-0093', text: 'Riyad · Yapısal Çelik · Yeni RFQ', amt: '$520K' },
];
const LIVE_FEED_ITEMS_EN = [
  { tag: 'RFQ-2026-0089', text: 'Istanbul · HEA 240 Profile · 6 bids received', amt: '$120K' },
  { tag: 'TND-2026-0091', text: 'Ankara · Rebar B500C · Tender opened', amt: '$367K' },
  { tag: 'RFQ-2026-0084', text: 'Izmir · Galvanized Sheet · Contract signed', amt: '$84K' },
  { tag: 'TND-2026-0088', text: 'Kocaeli · Cu Pipe DN50 · 4 supplier bids', amt: '$148K' },
  { tag: 'RFQ-2026-0079', text: 'Bursa · Ytong A3 · Shipment started', amt: '$58K' },
  { tag: 'TND-2026-0093', text: 'Riyadh · Structural Steel · New RFQ', amt: '$520K' },
];
let _liveFeedIdx = 0;
let _liveFeedTimer = null;
function startLiveFeed() {
  const track = document.getElementById('live-feed-track');
  if (!track) return;
  function render() {
    const lang = localStorage.getItem('cvLang') || 'tr';
    const items = lang === 'en' ? LIVE_FEED_ITEMS_EN : LIVE_FEED_ITEMS_TR;
    const item = items[_liveFeedIdx % items.length];
    track.innerHTML = `<div class="live-feed-item show">
      <span class="lf-tag">${item.tag}</span>
      <span>${item.text}</span>
      <span class="lf-amt">${item.amt}</span>
    </div>`;
    _liveFeedIdx++;
  }
  render();
  clearInterval(_liveFeedTimer);
  _liveFeedTimer = setInterval(render, 3200);
}
window.startLiveFeed = startLiveFeed;

/* ── ROI CALCULATOR ── */
function initRoiCalc() {
  const projVol = document.getElementById('roi-projvol');
  const proc = document.getElementById('roi-procurement');
  const bids = document.getElementById('roi-bidcount');
  if (!projVol || !proc || !bids) return;

  function fmt(v) { return '$' + Math.round(v).toLocaleString('en-US'); }
  function update() {
    const pv = parseInt(projVol.value, 10);          // $M project volume
    const pc = parseInt(proc.value, 10);             // % procurement of project
    const bc = parseInt(bids.value, 10);             // current avg bid count
    document.getElementById('roi-projvol-val').textContent = '$' + pv + 'M';
    document.getElementById('roi-procurement-val').textContent = '%' + pc;
    document.getElementById('roi-bidcount-val').textContent = bc + ' teklif';

    const procVol = pv * 1_000_000 * (pc / 100);
    // savings curve: 2.5% baseline + 0.7% per additional bid up to 6 bids
    const savingsPct = Math.min(0.085, 0.025 + Math.max(0, bc - 2) * 0.007);
    const annualSavings = procVol * savingsPct;
    const cycleDays = Math.max(2, 10 - bc);          // cycle reduction
    const cycleSavedDays = 18 - cycleDays;
    document.getElementById('roi-savings').textContent = fmt(annualSavings);
    document.getElementById('roi-pct').textContent = (savingsPct * 100).toFixed(1) + '%';
    document.getElementById('roi-cycle').textContent = cycleDays + ' gün';
    document.getElementById('roi-cycle-sub').textContent = '~' + cycleSavedDays + ' gün hızlanma';
  }
  [projVol, proc, bids].forEach(s => s.addEventListener('input', update));
  update();
}
window.initRoiCalc = initRoiCalc;

/* ── NDA GATE for investor page ── */
const NDA_KEY = 'cvNdaAccepted';
function openNdaGate() {
  if (sessionStorage.getItem(NDA_KEY) === '1') return false;
  document.getElementById('nda-gate-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
  return true;
}
function acceptNda() {
  const cb = document.getElementById('nda-check');
  if (!cb.checked) {
    toast({ type: 'error', title: 'Onay gerekli', message: 'Devam etmek için gizlilik onayını işaretleyin.' });
    return;
  }
  sessionStorage.setItem(NDA_KEY, '1');
  document.getElementById('nda-gate-overlay').classList.remove('open');
  document.body.style.overflow = '';
  toast({ type: 'success', title: 'Erişim Verildi', message: 'Yatırımcı verilerine erişiminiz onaylandı.' });
}
function denyNda() {
  document.getElementById('nda-gate-overlay').classList.remove('open');
  document.body.style.overflow = '';
  if (typeof showPage === 'function') showPage('home');
}
window.openNdaGate = openNdaGate;
window.acceptNda = acceptNda;
window.denyNda = denyNda;

/* ── INTERCEPT investor page navigation ── */
const _origShowPage = window.showPage;
window.showPage = function(name) {
  if (typeof _origShowPage === 'function') _origShowPage(name);
  if (name === 'investors') {
    setTimeout(openNdaGate, 80);
  }
  if (name === 'home') {
    setTimeout(startLiveFeed, 100);
  }
};

/* ── EMPTY STATE HELPER ── */
function renderEmptyState(container, opts = {}) {
  const { title = 'Sonuç bulunamadı', msg = 'Aramanıza uyan kayıt yok. Filtreyi temizleyip yeniden deneyin.' } = opts;
  container.innerHTML = `
    <div class="empty-state">
      <div class="empty-icon"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></div>
      <div class="empty-title">${title}</div>
      <div class="empty-msg">${msg}</div>
    </div>`;
}
window.renderEmptyState = renderEmptyState;

/* ── BUYER TABLE: improve filter to show empty state ── */
const _origFilterBuyerTable = window.filterBuyerTable;
window.filterBuyerTable = function(q) {
  const tbody = document.getElementById('buyer-rfq-tbody');
  if (!tbody) return;
  const rows = tbody.querySelectorAll('tr:not(.empty-row)');
  let visible = 0;
  rows.forEach(r => {
    const match = r.textContent.toLowerCase().includes(q.toLowerCase());
    r.style.display = match ? '' : 'none';
    if (match) visible++;
  });
  let emptyRow = tbody.querySelector('tr.empty-row');
  if (visible === 0) {
    if (!emptyRow) {
      emptyRow = document.createElement('tr');
      emptyRow.className = 'empty-row';
      emptyRow.innerHTML = `<td colspan="7"><div class="empty-state" style="padding:32px 16px">
        <div class="empty-icon"><svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></div>
        <div class="empty-title">Eşleşen kayıt yok</div>
        <div class="empty-msg">"<strong>${q}</strong>" için RFQ bulunamadı.</div></div></td>`;
      tbody.appendChild(emptyRow);
    }
  } else if (emptyRow) {
    emptyRow.remove();
  }
};

/* ── ADMIN: render skeleton while loading ── */
function renderAdminSkeleton() {
  const el = document.getElementById('admin-kpi-grid');
  if (!el || el.children.length > 0) return;
  el.innerHTML = Array(4).fill(0).map(() => `
    <div class="skeleton-card">
      <div class="skeleton" style="width:36px;height:36px;margin-bottom:16px"></div>
      <div class="skeleton skeleton-line" style="width:60%"></div>
      <div class="skeleton skeleton-line" style="width:40%;height:24px"></div>
      <div class="skeleton skeleton-line" style="width:75%"></div>
    </div>`).join('');
}
window.renderAdminSkeleton = renderAdminSkeleton;

/* ── BUYER: render skeleton while loading ── */
function renderBuyerSkeleton() {
  const el = document.getElementById('buyer-stat-cards');
  if (!el || el.children.length > 0) return;
  el.innerHTML = Array(3).fill(0).map(() => `
    <div class="skeleton-card">
      <div class="skeleton skeleton-line" style="width:50%"></div>
      <div class="skeleton skeleton-line" style="width:30%;height:28px;margin-top:8px"></div>
      <div class="skeleton skeleton-line" style="width:70%;margin-top:10px"></div>
    </div>`).join('');
}
window.renderBuyerSkeleton = renderBuyerSkeleton;

/* ── AUTH form validation ── */
function validateAuthForm() {
  const inputs = document.querySelectorAll('#page-auth .form-input');
  let valid = true;
  const visible = Array.from(inputs).filter(i => i.offsetParent !== null);
  visible.forEach(inp => {
    const v = inp.value.trim();
    inp.classList.remove('input-error');
    if (!v) { inp.classList.add('input-error'); valid = false; return; }
    if (inp.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { inp.classList.add('input-error'); valid = false; }
    if (inp.type === 'password' && v.length < 6) { inp.classList.add('input-error'); valid = false; }
  });
  return valid;
}
window.validateAuthForm = validateAuthForm;

/* ── Wrap auth submit with validation + toast ── */
const _origAuthSubmit = window.handleAuthSubmit;
window.handleAuthSubmit = async function() {
  if (!validateAuthForm()) {
    toast({ type: 'error', title: 'Form Hatalı', message: 'Lütfen tüm zorunlu alanları doğru doldurun.' });
    return;
  }
  if (typeof _origAuthSubmit === 'function') await _origAuthSubmit();
  toast({ type: 'success', title: 'Hoş Geldiniz', message: 'Portalınıza yönlendiriliyorsunuz.' });
};

/* ── Wrap acceptBid with toast (replace alert) ── */
const _origAcceptBid = window.acceptBid;
window.acceptBid = function(rfqId, idx) {
  document.getElementById('bid-modal-overlay').classList.remove('open');
  toast({ type: 'success', title: 'Teklif Kabul Edildi', message: `${rfqId} — Sipariş oluşturuldu ve tedarikçi bilgilendirildi.` });
};

/* ── Supplier trust badges injection into bid modal ── */
const SUPPLIER_TRUST = {
  'Arçelik Metal A.Ş.': { rating: 4.8, count: 142, verified: true },
  'Kardemir Çelik':     { rating: 4.6, count: 88,  verified: true },
  'Erdemir Ticaret':    { rating: 4.4, count: 64,  verified: true },
  'Habas Sanayi':       { rating: 4.7, count: 121, verified: true },
  'İçdaş Çelik':        { rating: 4.2, count: 53,  verified: false },
};
function starSvg(filled) { return `<svg viewBox="0 0 24 24" class="${filled ? '' : 'empty'}"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`; }
function trustBlock(name) {
  const t = SUPPLIER_TRUST[name];
  if (!t) return '';
  const fullStars = Math.round(t.rating);
  const stars = Array(5).fill(0).map((_, i) => starSvg(i < fullStars)).join('');
  const verified = t.verified ? `<span class="bid-verified"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg> Doğrulanmış</span>` : '';
  return `<div class="bid-trust"><span class="stars">${stars}</span><span>${t.rating.toFixed(1)}</span><span class="bid-trust-count">(${t.count} işlem)</span>${verified}</div>`;
}
const _origOpenBidModal = window.openBidModal;
window.openBidModal = function(rfqId) {
  if (typeof _origOpenBidModal === 'function') _origOpenBidModal(rfqId);
  // Wait for bids to render, then inject trust blocks
  setTimeout(() => {
    document.querySelectorAll('#bid-modal-body .bid-row').forEach(row => {
      if (row.querySelector('.bid-trust')) return;
      const supEl = row.querySelector('.bid-supplier');
      if (!supEl) return;
      const name = supEl.textContent.trim();
      supEl.insertAdjacentHTML('afterend', trustBlock(name));
    });
  }, 850);
};

/* ── Wrap initBuyerPortal / initAdminPanel to show skeleton first ── */
const _origInitBuyer = window.initBuyerPortal;
window.initBuyerPortal = function() {
  if (window._buyerLoaded) return;
  renderBuyerSkeleton();
  if (typeof _origInitBuyer === 'function') _origInitBuyer();
};
const _enhOrigInitAdmin = window.initAdminPanel;
window.initAdminPanel = function() {
  if (window._adminLoaded) return;
  renderAdminSkeleton();
  if (typeof _enhOrigInitAdmin === 'function') _enhOrigInitAdmin();
};

/* ── Contact form: replace any alert with toast ── */
window.submitContactForm = function() {
  const wrap = document.querySelector('#page-contact');
  if (!wrap) return;
  const inputs = wrap.querySelectorAll('.c-input');
  let valid = true;
  inputs.forEach(i => {
    i.classList.remove('input-error');
    if (i.required !== false && !i.value.trim()) { i.classList.add('input-error'); valid = false; }
  });
  if (!valid) {
    toast({ type: 'error', title: 'Form Eksik', message: 'Lütfen zorunlu alanları doldurun.' });
    return;
  }
  toast({ type: 'success', title: 'Talebiniz Alındı', message: 'Uzmanlarımız 24 saat içinde size dönecek.' });
  inputs.forEach(i => i.value = '');
};

/* ── Init on DOM ready ── */
document.addEventListener('DOMContentLoaded', () => {
  initLangFromStorage();
  setTimeout(startLiveFeed, 200);
  setTimeout(initRoiCalc, 200);
});
