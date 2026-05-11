/* ═══════════════════════════════════════════
   CONSVECTUM — CSS Variables & Reset
═══════════════════════════════════════════ */
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}

:root {
  --bg: #09090b;
  --bg2: #111113;
  --bg3: #18181b;
  --gold: #c8a96e;
  --gold-dim: rgba(200,169,110,0.1);
  --gold-line: rgba(200,169,110,0.22);
  --text: #e8e4dc;
  --text-dim: rgba(232,228,220,0.65);
  --text-faint: rgba(232,228,220,0.28);
  --green: #4ade80;
  --red: #f87171;
  --blue: #60a5fa;
  --orange: #fb923c;
  --serif: 'Cormorant Garamond', serif;
  --sans: 'DM Sans', sans-serif;
  --mono: 'JetBrains Mono', monospace;
}

html { scroll-behavior: smooth; }
body {
  background: var(--bg);
  color: var(--text);
  font-family: var(--sans);
  font-weight: 300;
  line-height: 1.6;
  overflow-x: hidden;
}
h1,h2,h3,h4 { font-family: var(--serif); font-weight: 300; }
::-webkit-scrollbar { width: 3px; }
::-webkit-scrollbar-track { background: var(--bg); }
::-webkit-scrollbar-thumb { background: var(--gold-line); border-radius: 2px; }
.gold { color: var(--gold); }

/* Page transitions */
.page { display: none; min-height: 100vh; animation: fadeIn .35s ease; }
.page.active { display: block; }
@keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
@keyframes shimmer { 0% { background-position: 100% 0; } 100% { background-position: -100% 0; } }
@keyframes rfqSpin { to { transform: rotate(360deg); } }
@keyframes bidSuccess { 0% { transform: scale(.88); opacity: 0; } 60% { transform: scale(1.04); } 100% { transform: scale(1); opacity: 1; } }
