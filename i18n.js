/* ═══════════════════════════════════════════
   CONSVECTUM — Auth Logic
═══════════════════════════════════════════ */

let _authMode = 'login'; // 'login' | 'register'
let _authRole = 'buyer'; // 'buyer' | 'supplier'

function setRole(role) {
  _authRole = role;
  document.getElementById('role-buyer').classList.toggle('active', role === 'buyer');
  document.getElementById('role-supplier').classList.toggle('active', role === 'supplier');
  const subKey = role === 'buyer' ? 'auth.sub.buyer' : 'auth.sub.supplier';
  document.getElementById('auth-sub').textContent = t(subKey);
}

function toggleAuthMode() {
  _authMode = _authMode === 'login' ? 'register' : 'login';
  const isReg = _authMode === 'register';
  document.getElementById('auth-title').textContent = t(isReg ? 'auth.title.register' : 'auth.title.login');
  document.getElementById('auth-submit-btn').querySelector('span').textContent = t(isReg ? 'auth.btn.register' : 'auth.btn.login');
  document.getElementById('auth-toggle-text').textContent = t(isReg ? 'auth.toggle.register' : 'auth.toggle.login');
  document.getElementById('auth-toggle-btn').textContent = t(isReg ? 'auth.toggle.btn.register' : 'auth.toggle.btn.login');
  document.getElementById('reg-fields').classList.toggle('open', isReg);
}

async function handleAuthSubmit() {
  const btn = document.getElementById('auth-submit-btn');
  btn.style.opacity = '0.6';
  btn.querySelector('span').textContent = '...';
  await new Promise(r => setTimeout(r, 900));
  btn.style.opacity = '';

  // Simulate: redirect to portal based on role
  if (_authRole === 'buyer') {
    showPage('buyer');
  } else {
    showPage('supplier');
  }
  btn.querySelector('span').textContent = t(_authMode === 'register' ? 'auth.btn.register' : 'auth.btn.login');
}

window.setRole = setRole;
window.toggleAuthMode = toggleAuthMode;
window.handleAuthSubmit = handleAuthSubmit;
