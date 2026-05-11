/* ═══════════════════════════════════════════
   CONSVECTUM — Admin Panel Logic
═══════════════════════════════════════════ */

window._adminLoaded = false;

const ADMIN_USERS = [
  { initials:'AK', name:'Ahmet Kaya', email:'a.kaya@limak.com.tr', role:'buyer', status:'active', joined:'2026-01-12' },
  { initials:'SÖ', name:'Selin Öztürk', email:'s.ozturk@tedarik.com', role:'supplier', status:'active', joined:'2026-01-20' },
  { initials:'MY', name:'Mert Yıldız', email:'m.yildiz@epc.com.tr', role:'buyer', status:'active', joined:'2026-02-03' },
  { initials:'ZD', name:'Zeynep Demir', email:'z.demir@metalsan.com', role:'supplier', status:'pending', joined:'2026-03-14' },
  { initials:'CA', name:'Cem Arslan', email:'c.arslan@insha.com.tr', role:'buyer', status:'active', joined:'2026-03-28' },
  { initials:'NE', name:'Nadia El-Hassan', email:'n.elhassan@dubai-supply.ae', role:'supplier', status:'active', joined:'2026-04-01' },
  { initials:'AD', name:'Admin Kullanıcı', email:'admin@consvectum.com', role:'admin', status:'active', joined:'2025-12-01' },
];

const ADMIN_RFQS = [
  { id:'RFQ-2026-0041', buyer:'Ahmet Kaya', material:'HEA 240 Profil', bids:6, budget:'$296K', status:'s-done' },
  { id:'RFQ-2026-0038', buyer:'Cem Arslan', material:'Rebar Ø16 B500C', bids:4, budget:'$183K', status:'s-review' },
  { id:'RFQ-2026-0035', buyer:'Mert Yıldız', material:'Galvaniz Sac 1mm', bids:5, budget:'$224K', status:'s-done' },
  { id:'RFQ-2026-0031', buyer:'Ahmet Kaya', material:'Cu Boru DN25', bids:3, budget:'$34K', status:'s-collect' },
  { id:'RFQ-2026-0029', buyer:'Cem Arslan', material:'Al Profil 6063', bids:7, budget:'$96K', status:'s-done' },
];

const ACTIVITY_LOG = [
  { color:'var(--green)', text:'<strong>Ahmet Kaya</strong> RFQ-2026-0041 teklifini kabul etti — Kardemir Çelik', time:'5 dk önce' },
  { color:'var(--blue)', text:'<strong>Selin Öztürk</strong> TND-2026-0088 için teklif gönderdi — ₺4.12M', time:'18 dk önce' },
  { color:'var(--gold)', text:'<strong>Zeynep Demir</strong> tedarikçi kaydı onay bekliyor', time:'42 dk önce' },
  { color:'var(--green)', text:'<strong>Yeni RFQ</strong> oluşturuldu — RFQ-2026-0042 (Cem Arslan)', time:'1 sa önce' },
  { color:'var(--red)', text:'<strong>RFQ-2026-0025</strong> iptal edildi — Bütçe aşımı', time:'3 sa önce' },
  { color:'var(--blue)', text:'<strong>Nadia El-Hassan</strong> platforma katıldı', time:'6 sa önce' },
];

const STATUS_LABELS_ADMIN = {
  's-collect': 'Toplanıyor',
  's-review': 'İnceleniyor',
  's-done': 'Tamamlandı',
  's-cancel': 'İptal'
};

const ROLE_LABELS = {
  'buyer': '<span class="role-pill role-buyer">Alıcı</span>',
  'supplier': '<span class="role-pill role-supplier">Tedarikçi</span>',
  'admin': '<span class="role-pill role-admin">Admin</span>'
};

function initAdminPanel() {
  if (window._adminLoaded) return;
  window._adminLoaded = true;

  setTimeout(() => {
    renderAdminStats();
    renderAdminUsers();
    renderAdminRFQs();
    renderActivityLog();
  }, 400);
}

function renderAdminStats() {
  const el = document.getElementById('admin-kpi-grid');
  if (!el) return;
  el.innerHTML = `
    <div class="admin-card">
      <div class="admin-card-icon"><svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg></div>
      <div class="admin-card-lbl">Toplam Kullanıcı</div>
      <div class="admin-card-val">2,160</div>
      <div class="admin-card-sub">320 alıcı · 1,840 tedarikçi</div>
      <div class="admin-card-trend trend-up">+%23 MoM</div>
    </div>
    <div class="admin-card">
      <div class="admin-card-icon"><svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg></div>
      <div class="admin-card-lbl">Aktif RFQ</div>
      <div class="admin-card-val">47</div>
      <div class="admin-card-sub">12 acil · 35 normal</div>
      <div class="admin-card-trend trend-up">+8 Bu Hafta</div>
    </div>
    <div class="admin-card">
      <div class="admin-card-icon"><svg viewBox="0 0 24 24"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg></div>
      <div class="admin-card-lbl">Aylık Hacim</div>
      <div class="admin-card-val">$3.8M</div>
      <div class="admin-card-sub">+%23 MoM büyüme</div>
      <div class="admin-card-trend trend-up">↑ Rekor</div>
    </div>
    <div class="admin-card">
      <div class="admin-card-icon"><svg viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg></div>
      <div class="admin-card-lbl">Toplam Teklif</div>
      <div class="admin-card-val">318</div>
      <div class="admin-card-sub">Ort. 6.8 teklif/RFQ</div>
      <div class="admin-card-trend trend-up">+%14 MoM</div>
    </div>`;
}

function renderAdminUsers() {
  const el = document.getElementById('admin-users-list');
  if (!el) return;
  el.innerHTML = ADMIN_USERS.map(u => `
    <div class="user-row">
      <div class="user-info">
        <div class="user-avatar-sm">${u.initials}</div>
        <div>
          <div class="user-name">${u.name}</div>
          <div class="user-email">${u.email}</div>
        </div>
      </div>
      ${ROLE_LABELS[u.role]}
      <span class="status-badge ${u.status === 'active' ? 's-done' : 's-collect'}">${u.status === 'active' ? 'Aktif' : 'Bekliyor'}</span>
      <div style="display:flex;gap:6px">
        <button class="admin-action">Düzenle</button>
        ${u.status === 'pending' ? '<button class="admin-action" style="color:var(--green);border-color:rgba(74,222,128,.3)" onclick="approveUser(this)">Onayla</button>' : ''}
        ${u.role !== 'admin' ? '<button class="admin-action" style="color:var(--red);border-color:rgba(248,113,113,.2)">Askıya Al</button>' : ''}
      </div>
    </div>`).join('');
}

function approveUser(btn) {
  const row = btn.closest('.user-row');
  const badge = row.querySelector('.status-badge');
  badge.className = 'status-badge s-done';
  badge.textContent = 'Aktif';
  btn.remove();
}

function renderAdminRFQs() {
  const el = document.getElementById('admin-rfq-list');
  if (!el) return;
  el.innerHTML = ADMIN_RFQS.map(r => `
    <div class="rfq-admin-row">
      <span class="mono-cell" style="color:var(--gold)">${r.id}</span>
      <div>
        <div style="font-size:13px;color:var(--text);font-weight:500">${r.material}</div>
        <div style="font-size:11px;color:var(--text-faint)">${r.buyer}</div>
      </div>
      <span class="badge-bid">${r.bids} teklif</span>
      <span style="font-family:var(--mono);font-size:12px;color:var(--gold)">${r.budget}</span>
      <span class="status-badge ${r.status}">${STATUS_LABELS_ADMIN[r.status]}</span>
    </div>`).join('');
}

function renderActivityLog() {
  const el = document.getElementById('admin-activity-log');
  if (!el) return;
  el.innerHTML = ACTIVITY_LOG.map(a => `
    <div class="activity-item">
      <div class="activity-dot" style="background:${a.color}"></div>
      <div>
        <div class="activity-text">${a.text}</div>
        <div class="activity-time">${a.time}</div>
      </div>
    </div>`).join('');
}

window.initAdminPanel = initAdminPanel;
window.approveUser = approveUser;
