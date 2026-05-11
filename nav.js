/* ═══════════════════════════════════════════
   CONSVECTUM — Buyer Portal Logic
═══════════════════════════════════════════ */

window._buyerLoaded = false;

// Mock RFQ data for buyer table
const BUYER_RFQS = [
  { id:'RFQ-2026-0041', material:'HEA 240 Profil', qty:'120 t', date:'2026-04-01', bids:6, status:'s-done' },
  { id:'RFQ-2026-0038', material:'Rebar Ø16 B500C', qty:'80 t', date:'2026-03-28', bids:4, status:'s-review' },
  { id:'RFQ-2026-0035', material:'Galvaniz Sac 1mm', qty:'200 t', date:'2026-03-20', bids:5, status:'s-done' },
  { id:'RFQ-2026-0031', material:'Cu Boru DN25', qty:'500 m', date:'2026-03-10', bids:3, status:'s-collect' },
  { id:'RFQ-2026-0029', material:'Al Profil 6063', qty:'40 t', date:'2026-02-28', bids:7, status:'s-done' },
  { id:'RFQ-2026-0025', material:'C35 Hazır Beton', qty:'300 m³', date:'2026-02-14', bids:2, status:'s-cancel' },
  { id:'RFQ-2026-0022', material:'Ytong Blok A4', qty:'1200 palet', date:'2026-02-01', bids:5, status:'s-done' },
  { id:'RFQ-2026-0018', material:'Çelik Kafes DN100', qty:'60 t', date:'2026-01-18', bids:4, status:'s-review' },
];

const STATUS_LABELS = {
  's-collect': 'Teklif Toplanıyor',
  's-review': 'Değerlendirmede',
  's-done': 'Tamamlandı',
  's-cancel': 'İptal Edildi'
};

function initBuyerPortal() {
  if (window._buyerLoaded) return;
  window._buyerLoaded = true;
  setTimeout(() => {
    renderBuyerStats();
    renderBuyerTable();
  }, 800);
}

function renderBuyerStats() {
  const el = document.getElementById('buyer-stat-cards');
  if (!el) return;
  el.innerHTML = `
    <div class="stat-card">
      <div class="stat-label">Aktif Talepler</div>
      <div class="stat-val">12</div>
      <div class="stat-sub">+2 Bu Hafta</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Toplam Teklif</div>
      <div class="stat-val">47</div>
      <div class="stat-sub">Ort. 4 teklif/talep</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Tamamlanan</div>
      <div class="stat-val">31</div>
      <div class="stat-sub">₺8.4M Hacim</div>
    </div>`;

  const tableArea = document.getElementById('buyer-panel-table-area');
  if (tableArea) tableArea.innerHTML = buildRFQTable(BUYER_RFQS.slice(0, 5), true);

  const reqArea = document.getElementById('buyer-requests-area');
  if (reqArea) reqArea.innerHTML = buildRFQTable(BUYER_RFQS, false);
}

function buildRFQTable(data, isPanel) {
  const rows = data.map(r => `
    <tr>
      <td class="mono-cell">${r.id}</td>
      <td class="primary-cell">${r.material}</td>
      <td>${r.qty}</td>
      <td>${r.date}</td>
      <td><span class="badge-bid">${r.bids}</span></td>
      <td><span class="status-badge ${r.status}">${STATUS_LABELS[r.status]}</span></td>
      <td>
        ${r.bids > 0 ? `<button class="action-btn" title="Teklifleri Gör" onclick="openBidModal('${r.id}')">⊞</button>` : ''}
        <button class="action-btn" title="Detay">↗</button>
      </td>
    </tr>`).join('');

  return `
    <div class="table-wrap">
      <div class="table-head">
        <h3 style="font-family:var(--serif);font-size:18px;font-weight:300">
          ${isPanel ? 'Son Teklif Taleplerim' : 'Tüm Teklif Taleplerim'}
        </h3>
        <div class="search-wrap">
          <svg class="search-icon" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input class="search-input" placeholder="Taleplerde ara…" oninput="filterBuyerTable(this.value)" />
        </div>
      </div>
      <table id="buyer-rfq-table">
        <thead>
          <tr>
            <th>RFQ Kodu</th><th>Malzeme</th><th>Miktar</th><th>Tarih</th>
            <th>Teklif</th><th>Durum</th><th>İşlem</th>
          </tr>
        </thead>
        <tbody id="buyer-rfq-tbody">${rows}</tbody>
      </table>
      <div class="table-foot">
        <span>Toplam ${data.length} kayıt</span>
        <div class="page-btns">
          <button class="page-btn">← Önceki</button>
          <button class="page-btn">Sonraki →</button>
        </div>
      </div>
    </div>`;
}

function filterBuyerTable(q) {
  const rows = document.querySelectorAll('#buyer-rfq-tbody tr');
  rows.forEach(r => {
    r.style.display = r.textContent.toLowerCase().includes(q.toLowerCase()) ? '' : 'none';
  });
}

// ── BID MODAL (buyer side) ──
const MOCK_BIDS = {
  'RFQ-2026-0041': [
    { supplier:'Arçelik Metal A.Ş.', delivery:'7 iş günü', price:'₺4.120.000', note:'Kalite sertifikalı' },
    { supplier:'Kardemir Çelik', delivery:'10 iş günü', price:'₺3.980.000', note:'Spot fiyat' },
    { supplier:'Erdemir Ticaret', delivery:'5 iş günü', price:'₺4.350.000', note:'Hızlı teslimat' },
  ],
  'RFQ-2026-0038': [
    { supplier:'Habas Sanayi', delivery:'8 iş günü', price:'₺2.410.000', note:'B500C sertifikalı' },
    { supplier:'İçdaş Çelik', delivery:'6 iş günü', price:'₺2.520.000', note:'' },
  ],
};

function openBidModal(rfqId) {
  const modal = document.getElementById('bid-modal-overlay');
  const codeEl = document.getElementById('bid-modal-rfq-code');
  const bodyEl = document.getElementById('bid-modal-body');
  if (!modal) return;
  codeEl.textContent = rfqId;
  modal.classList.add('open');
  bodyEl.innerHTML = '<div class="bid-loading-row">Teklifler yükleniyor…</div>';
  setTimeout(() => {
    const bids = MOCK_BIDS[rfqId];
    if (!bids || bids.length === 0) {
      bodyEl.innerHTML = '<div class="bid-loading-row">Henüz teklif yok.</div>';
      return;
    }
    bodyEl.innerHTML = bids.map((b, i) => `
      <div class="bid-row">
        <div class="bid-supplier">${b.supplier}</div>
        <div class="bid-meta">${b.delivery}${b.note ? ' · ' + b.note : ''}</div>
        <div class="bid-price">${b.price}</div>
        <button class="bid-accept" onclick="acceptBid('${rfqId}', ${i})">Kabul Et</button>
      </div>`).join('');
  }, 700);
}

function closeBidModal(e) {
  if (e && e.target !== document.getElementById('bid-modal-overlay')) return;
  document.getElementById('bid-modal-overlay').classList.remove('open');
}

function acceptBid(rfqId, idx) {
  document.getElementById('bid-modal-overlay').classList.remove('open');
  // Toast handled by enhancements.js wrapper
}

window.initBuyerPortal = initBuyerPortal;
window.openBidModal = openBidModal;
window.closeBidModal = closeBidModal;
window.acceptBid = acceptBid;
window.filterBuyerTable = filterBuyerTable;
