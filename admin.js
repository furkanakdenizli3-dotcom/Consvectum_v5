/* ═══════════════════════════════════════════
   CONSVECTUM — Page-specific Styles
═══════════════════════════════════════════ */

/* ── HOME / HERO ── */
.hero { min-height: 100vh; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; padding: 120px 40px 80px; position: relative; overflow: hidden; }
.hero-grid { position: absolute; inset: 0; z-index: -1; background-image: repeating-linear-gradient(rgba(200,169,110,.035) 0 1px,transparent 1px 64px),repeating-linear-gradient(90deg,rgba(200,169,110,.035) 0 1px,transparent 1px 64px); -webkit-mask-image: radial-gradient(ellipse 80% 70% at 50% 50%,black 10%,transparent 75%); mask-image: radial-gradient(ellipse 80% 70% at 50% 50%,black 10%,transparent 75%); }
.hero-glow { position: absolute; top: 15%; left: 50%; transform: translateX(-50%); width: 700px; height: 500px; background: radial-gradient(ellipse,rgba(200,169,110,.07),transparent 65%); pointer-events: none; z-index: -1; }
.hero-eyebrow { display: inline-flex; align-items: center; gap: 14px; color: var(--gold); font-size: 10px; font-weight: 600; letter-spacing: .28em; text-transform: uppercase; margin-bottom: 28px; padding: 6px 16px; border: 1px solid var(--gold-line); border-radius: 2px; background: var(--gold-dim); }
.hero-h1 { font-family: var(--serif); font-size: clamp(52px,7.5vw,100px); font-weight: 300; line-height: 1.03; letter-spacing: -.01em; margin-bottom: 24px; max-width: 920px; }
.hero-h1 em { font-style: normal; color: var(--gold); }
.hero-sub { font-size: 16px; font-weight: 300; color: var(--text-dim); max-width: 520px; line-height: 1.75; margin-bottom: 40px; }
.hero-btns { display: flex; flex-wrap: wrap; justify-content: center; gap: 14px; }
.hero-stats { margin-top: 96px; display: flex; gap: 0; align-items: stretch; border: 1px solid var(--gold-line); border-radius: 4px; overflow: hidden; }
.hero-stat { flex: 1; text-align: center; padding: 28px 40px; position: relative; }
.hero-stat+.hero-stat { border-left: 1px solid var(--gold-line); }
.hero-stat-num { font-family: var(--serif); font-size: 40px; color: var(--gold); line-height: 1; margin-bottom: 6px; }
.hero-stat-lbl { font-size: 10px; color: var(--text-faint); text-transform: uppercase; letter-spacing: .15em; }

/* Trust bar */
.trust-bar { background: var(--bg2); border-top: 1px solid var(--gold-line); border-bottom: 1px solid var(--gold-line); padding: 18px 48px; display: flex; align-items: center; gap: 0; overflow: hidden; }
.trust-label { font-size: 9px; font-weight: 700; letter-spacing: .25em; text-transform: uppercase; color: rgba(200,169,110,.6); white-space: nowrap; flex-shrink: 0; padding-right: 28px; margin-right: 28px; border-right: 1px solid var(--gold-line); }
.ticker-track { overflow: hidden; flex: 1; }
.ticker-inner { display: flex; gap: 48px; animation: ticker 32s linear infinite; white-space: nowrap; will-change: transform; }
@keyframes ticker { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
.ticker-item { display: flex; align-items: center; gap: 16px; flex-shrink: 0; }
.ticker-name { font-size: 11px; color: var(--text-dim); text-transform: uppercase; letter-spacing: .06em; }
.ticker-val { font-family: var(--mono); font-size: 12px; color: var(--text); font-weight: 500; }
.ticker-up { color: var(--green); font-size: 10px; }
.ticker-down { color: var(--red); font-size: 10px; }

/* Problems */
.problems-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 1px; background: rgba(255,255,255,.04); border: 1px solid rgba(255,255,255,.04); border-radius: 2px; overflow: hidden; margin-top: 48px; }
.prob-card { background: var(--bg2); padding: 44px; position: relative; overflow: hidden; transition: background .3s; }
.prob-card:hover { background: var(--bg3); }
.prob-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 1px; background: linear-gradient(90deg,transparent,var(--gold-line),transparent); opacity: 0; transition: opacity .4s; }
.prob-card:hover::before { opacity: 1; }
.prob-num { font-family: var(--serif); font-size: 72px; font-weight: 100; color: rgba(200,169,110,.07); position: absolute; top: 20px; right: 28px; line-height: 1; transition: color .3s; }
.prob-card:hover .prob-num { color: rgba(200,169,110,.14); }
.prob-icon { width: 40px; height: 40px; background: var(--gold-dim); border: 1px solid var(--gold-line); border-radius: 2px; display: flex; align-items: center; justify-content: center; margin-bottom: 24px; }
.prob-icon svg { width: 18px; height: 18px; stroke: var(--gold); fill: none; stroke-width: 1.75; }
.prob-title { font-family: var(--serif); font-size: 22px; margin-bottom: 12px; line-height: 1.25; }
.prob-desc { font-size: 13.5px; color: var(--text-dim); line-height: 1.75; margin-bottom: 18px; }
.prob-tag { font-size: 10px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; padding: 4px 10px; border-radius: 2px; }
.tag-blue { color: var(--blue); background: rgba(96,165,250,.08); }
.tag-red { color: var(--red); background: rgba(248,113,113,.08); }
.tag-orange { color: var(--orange); background: rgba(251,146,60,.08); }

/* Before/After */
.ba-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1px; background: rgba(255,255,255,.04); }
.ba-col { padding: 48px; }
.ba-col.before { background: var(--bg2); }
.ba-col.after { background: linear-gradient(135deg,#14130f,#131318); }
.ba-header { display: flex; align-items: center; gap: 14px; margin-bottom: 32px; }
.ba-badge { font-size: 9px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; padding: 4px 10px; border-radius: 2px; }
.ba-badge.before-badge { background: rgba(255,255,255,.05); color: var(--text-faint); }
.ba-badge.after-badge { background: var(--gold); color: var(--bg); }
.ba-label { font-family: var(--serif); font-size: 20px; }
.ba-item { display: flex; gap: 14px; align-items: flex-start; margin-bottom: 20px; }
.ba-dot { width: 5px; height: 5px; border-radius: 50%; margin-top: 9px; flex-shrink: 0; }
.ba-dot.b4 { background: rgba(248,113,113,.55); }
.ba-dot.af { background: var(--gold); }
.ba-text { font-size: 13.5px; line-height: 1.7; }

/* Steps */
.steps-wrap { position: relative; padding-top: 64px; }
.steps-line { position: absolute; top: 96px; left: 0; right: 0; height: 1px; background: linear-gradient(90deg,transparent,var(--gold-line) 10%,var(--gold-line) 90%,transparent); }
.steps-row { display: flex; gap: 0; position: relative; z-index: 1; }
.step-col { flex: 1; padding: 0 24px; text-align: center; }
.step-num-wrap { width: 64px; height: 64px; border: 1px solid var(--gold-line); background: var(--bg); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 24px; transition: all .3s; position: relative; z-index: 1; }
.step-col:hover .step-num-wrap { background: var(--gold-dim); border-color: var(--gold); }
.step-num-wrap span { font-family: var(--serif); font-size: 24px; color: var(--gold); }
.step-title { font-family: var(--serif); font-size: 18px; margin-bottom: 8px; }
.step-desc { font-size: 12.5px; color: var(--text-dim); line-height: 1.7; }
.step-arrow { position: absolute; top: 88px; right: -2px; z-index: 2; }
.step-arrow svg { stroke: rgba(200,169,110,.35); fill: none; stroke-width: 1.5; }

/* Industries */
.industries-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 16px; margin-top: 48px; }
.ind-card { background: var(--bg2); border: 1px solid var(--gold-line); border-radius: 3px; padding: 28px 24px; transition: border-color .25s, background .25s; }
.ind-card:hover { border-color: rgba(200,169,110,.4); background: var(--bg3); }
.ind-icon { margin-bottom: 16px; }
.ind-icon svg { width: 24px; height: 24px; stroke: var(--gold); fill: none; stroke-width: 1.5; }
.ind-name { font-family: var(--serif); font-size: 18px; margin-bottom: 6px; }
.ind-desc { font-size: 12px; color: var(--text-faint); line-height: 1.6; }
.cta-section { padding: 120px 24px; text-align: center; background: linear-gradient(to bottom,var(--bg),#0d0c09); }

/* ── BUYER / SUPPLIER PORTAL ── */
.buyer-layout, .supplier-layout { display: flex; min-height: 100vh; padding-top: 72px; }
.buyer-main, .supplier-main { flex: 1; padding: 40px 48px; overflow-x: hidden; }
.stat-cards, .panel-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 20px; margin-bottom: 40px; }
.stat-card { background: var(--bg2); border: 1px solid var(--gold-line); padding: 24px; border-radius: 6px; }
.stat-label { font-size: 11px; color: var(--text-dim); text-transform: uppercase; letter-spacing: .1em; margin-bottom: 6px; }
.stat-val { font-family: var(--serif); font-size: 30px; margin-bottom: 4px; }
.stat-sub { font-size: 11px; color: rgba(200,169,110,.6); }
.buyer-tab-panel, .supplier-tab-panel { display: none; }
.buyer-tab-panel.active, .supplier-tab-panel.active { display: block; animation: fadeIn .25s ease; }

/* Supplier overview */
.overview-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 16px; margin-bottom: 56px; }
.overview-card { background: var(--bg2); border: 1px solid var(--gold-line); padding: 24px; border-radius: 6px; text-align: center; transition: background .2s; }
.overview-card:hover { background: var(--bg3); }
.overview-icon { display: flex; justify-content: center; margin-bottom: 14px; }
.overview-icon svg { width: 22px; height: 22px; stroke: var(--gold); fill: none; stroke-width: 1.5; }
.overview-lbl { font-size: 9px; color: var(--text-faint); text-transform: uppercase; letter-spacing: .18em; margin-bottom: 4px; }
.overview-val { font-family: var(--serif); font-size: 22px; margin-bottom: 2px; }
.overview-sub { font-size: 9.5px; color: rgba(200,169,110,.55); text-transform: uppercase; letter-spacing: .08em; }

/* Tender cards */
.tender-list { display: flex; flex-direction: column; gap: 20px; }
.tender-card { background: var(--bg2); border: 1px solid var(--gold-line); padding: 28px; border-radius: 2px; position: relative; overflow: hidden; transition: border-color .25s; }
.tender-card:hover { border-color: rgba(200,169,110,.4); }
.urgent-bar { position: absolute; top: 0; left: 0; width: 3px; height: 100%; background: var(--red); }
.tender-inner { display: flex; align-items: center; justify-content: space-between; gap: 28px; }
.tender-meta { display: flex; align-items: center; gap: 10px; margin-bottom: 10px; }
.tender-id { font-family: var(--mono); font-size: 10px; color: var(--gold); padding: 3px 7px; border: 1px solid rgba(200,169,110,.2); background: rgba(200,169,110,.06); border-radius: 2px; }
.tender-loc { font-size: 11px; color: var(--text-faint); display: flex; align-items: center; gap: 4px; }
.tender-title { font-family: var(--serif); font-size: 22px; margin-bottom: 8px; transition: color .2s; }
.tender-card:hover .tender-title { color: var(--gold); }
.tender-details { display: flex; gap: 20px; flex-wrap: wrap; }
.tender-detail { font-size: 13px; }
.detail-lbl { color: var(--text-faint); margin-right: 6px; }
.detail-val { color: var(--text); font-weight: 500; }
.tender-right { display: flex; flex-direction: column; align-items: flex-end; gap: 14px; flex-shrink: 0; padding-left: 28px; border-left: 1px solid rgba(200,169,110,.1); }
.dl-label { font-size: 9.5px; color: var(--text-faint); text-transform: uppercase; letter-spacing: .1em; margin-bottom: 4px; }
.dl-urgent { color: var(--red); font-size: 13.5px; font-weight: 600; }
.dl-normal { color: var(--text); font-size: 13.5px; font-weight: 500; }

/* ── CATALOG ── */
.catalog-wrap { max-width: 1200px; margin: 0 auto; padding: 120px 48px 80px; }
.catalog-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 20px; }
.catalog-card { background: var(--bg2); border: 1px solid var(--gold-line); padding: 28px; border-radius: 4px; transition: border-color .25s; }
.catalog-card:hover { border-color: rgba(200,169,110,.4); }
.cat-img { width: 100%; height: 140px; border: 1px solid rgba(200,169,110,.1); border-radius: 2px; display: flex; align-items: center; justify-content: center; margin-bottom: 20px; overflow: hidden; position: relative; background: linear-gradient(135deg,#141413 0%,#111110 100%); }
.cat-img-bg { position: absolute; inset: 0; background-image: repeating-linear-gradient(45deg,rgba(200,169,110,.04) 0,rgba(200,169,110,.04) 1px,transparent 1px,transparent 14px); opacity: .6; }
.cat-img-label { position: relative; z-index: 1; font-family: var(--mono); font-size: 9.5px; color: var(--text-faint); text-align: center; text-transform: uppercase; letter-spacing: .12em; padding: 8px; }
.catalog-title { font-family: var(--serif); font-size: 19px; margin-bottom: 6px; }
.catalog-sub { font-size: 12.5px; color: var(--text-dim); margin-bottom: 14px; line-height: 1.6; }
.catalog-footer { display: flex; justify-content: space-between; align-items: center; }
.catalog-price { font-family: var(--mono); font-size: 14px; color: var(--gold); font-weight: 500; }
.catalog-badge { font-size: 9.5px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; padding: 3px 8px; border-radius: 2px; background: rgba(74,222,128,.08); color: var(--green); border: 1px solid rgba(74,222,128,.2); }

/* ── LOGISTICS ── */
.inner-wrap { max-width: 860px; margin: 0 auto; padding: 120px 48px 80px; }
.track-card { background: var(--bg2); border: 1px solid var(--gold-line); border-radius: 4px; padding: 24px; margin-bottom: 16px; }
.progress-track { display: flex; position: relative; margin-bottom: 28px; }
.progress-line { position: absolute; top: 16px; left: 16px; right: 16px; height: 2px; background: rgba(255,255,255,.08); z-index: 0; }
.progress-fill { position: absolute; top: 16px; left: 16px; height: 2px; background: var(--gold); z-index: 1; transition: width .5s ease; }
.prog-step { flex: 1; text-align: center; position: relative; z-index: 2; }
.prog-dot { width: 32px; height: 32px; border-radius: 50%; margin: 0 auto 8px; display: flex; align-items: center; justify-content: center; transition: all .3s; }
.prog-dot.done { background: var(--gold); }
.prog-dot.done svg { stroke: #0a0a0a; }
.prog-dot.pending { background: var(--bg2); border: 2px solid rgba(255,255,255,.12); }
.prog-dot.active { background: transparent; border: 2px solid var(--gold); position: relative; }
.prog-dot.active::after { content: ''; position: absolute; width: 10px; height: 10px; background: var(--gold); border-radius: 50%; }
.prog-label { font-size: 10px; text-transform: uppercase; letter-spacing: .1em; }
.prog-label.done { color: var(--gold); }
.prog-label.pending { color: var(--text-faint); }

/* ── CONTACT ── */
.contact-wrap { max-width: 1200px; margin: 0 auto; padding: 120px 48px 80px; }
.contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; }
.c-form-label { font-size: 10px; color: var(--text-faint); text-transform: uppercase; letter-spacing: .12em; margin-bottom: 7px; display: block; }
.c-input { width: 100%; background: var(--bg); border: 1px solid rgba(255,255,255,.08); border-radius: 4px; padding: 12px 14px; font-size: 13.5px; color: var(--text); font-family: var(--sans); outline: none; transition: border-color .2s; margin-bottom: 18px; }
.c-input:focus { border-color: rgba(200,169,110,.4); }
.c-input::placeholder { color: var(--text-faint); }
textarea.c-input { resize: vertical; min-height: 110px; }
.contact-info-item { display: flex; gap: 16px; margin-bottom: 28px; }
.c-info-icon { width: 38px; height: 38px; background: var(--gold-dim); border: 1px solid var(--gold-line); border-radius: 2px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.c-info-icon svg { width: 15px; height: 15px; stroke: var(--gold); fill: none; stroke-width: 2; }
.c-info-lbl { font-size: 10px; color: var(--text-faint); text-transform: uppercase; letter-spacing: .1em; margin-bottom: 4px; }
.c-info-val { font-size: 14px; color: var(--text); }

/* ── ABOUT ── */
.about-wrap { max-width: 1200px; margin: 0 auto; padding: 120px 48px 80px; }
.about-hero { display: grid; grid-template-columns: 1fr 1fr; gap: 72px; align-items: center; margin-bottom: 80px; }
.team-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 20px; }
.team-card { background: var(--bg2); border: 1px solid var(--gold-line); padding: 28px; border-radius: 4px; text-align: center; }
.team-avatar { width: 72px; height: 72px; background: var(--gold-dim); border-radius: 50%; margin: 0 auto 14px; border: 1px solid var(--gold-line); display: flex; align-items: center; justify-content: center; font-family: var(--serif); font-size: 24px; color: var(--gold); }
.team-name { font-family: var(--serif); font-size: 19px; margin-bottom: 4px; }
.team-role { font-size: 11px; color: var(--text-faint); text-transform: uppercase; letter-spacing: .1em; }

/* ── FORM (RFQ) ── */
.form-card { background: var(--bg2); border: 1px solid var(--gold-line); border-radius: 6px; padding: 40px; }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
.form-block { margin-bottom: 20px; }
.form-block label { font-size: 10px; color: var(--text-faint); text-transform: uppercase; letter-spacing: .14em; display: block; margin-bottom: 8px; }
.form-control { width: 100%; background: var(--bg); border: 1px solid rgba(255,255,255,.08); border-radius: 4px; padding: 12px 14px; font-size: 13.5px; color: var(--text); font-family: var(--sans); outline: none; transition: border-color .2s; }
.form-control:focus { border-color: rgba(200,169,110,.4); }
.form-control::placeholder { color: var(--text-faint); }
textarea.form-control { resize: vertical; min-height: 90px; }

/* ── INVESTORS ── */
.investors-wrap { max-width: 1240px; margin: 0 auto; padding: 120px 48px 100px; }
.inv-hero { display: grid; grid-template-columns: 1fr 1fr; gap: 72px; align-items: center; margin-bottom: 96px; }
.inv-kpi-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.inv-kpi { background: var(--bg2); border: 1px solid var(--gold-line); padding: 24px 28px; border-radius: 4px; position: relative; overflow: hidden; transition: border-color .25s; }
.inv-kpi:hover { border-color: rgba(200,169,110,.4); }
.inv-kpi::before { content: ''; position: absolute; inset: 0; background: linear-gradient(135deg,rgba(200,169,110,.04),transparent); pointer-events: none; }
.inv-kpi-lbl { font-size: 9.5px; color: var(--text-faint); text-transform: uppercase; letter-spacing: .16em; margin-bottom: 8px; }
.inv-kpi-val { font-family: var(--serif); font-size: 36px; color: var(--gold); line-height: 1; margin-bottom: 4px; }
.inv-kpi-sub { font-size: 11px; color: var(--text-dim); }
.inv-kpi-trend { display: inline-flex; align-items: center; gap: 4px; font-size: 10px; font-weight: 700; color: var(--green); margin-top: 6px; }
.inv-kpi-trend svg { width: 10px; height: 10px; stroke: currentColor; fill: none; stroke-width: 2.5; }
.inv-pill-row { display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 20px; }
.inv-pill { font-size: 9.5px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; padding: 5px 12px; border-radius: 2px; border: 1px solid; }
.inv-pill-green { color: var(--green); background: rgba(74,222,128,.07); border-color: rgba(74,222,128,.25); }
.inv-pill-blue { color: var(--blue); background: rgba(96,165,250,.07); border-color: rgba(96,165,250,.25); }
.inv-pill-gold { color: var(--gold); background: var(--gold-dim); border-color: var(--gold-line); }
.inv-section { margin-bottom: 88px; }
.inv-section-head { display: flex; align-items: baseline; justify-content: space-between; gap: 20px; margin-bottom: 40px; border-bottom: 1px solid var(--gold-line); padding-bottom: 20px; }
.inv-section-title { font-family: var(--serif); font-size: 28px; font-weight: 300; }
.inv-section-title em { font-style: normal; color: var(--gold); }
.inv-section-sub { font-size: 12px; color: var(--text-faint); text-transform: uppercase; letter-spacing: .1em; }
.tam-row { display: grid; grid-template-columns: repeat(3,1fr); gap: 1px; background: var(--gold-line); border: 1px solid var(--gold-line); border-radius: 4px; overflow: hidden; margin-bottom: 32px; }
.tam-cell { background: var(--bg2); padding: 36px 32px; text-align: center; transition: background .25s; }
.tam-cell:hover { background: var(--bg3); }
.tam-label { font-size: 9px; font-weight: 700; letter-spacing: .22em; text-transform: uppercase; color: var(--text-faint); margin-bottom: 12px; }
.tam-amount { font-family: var(--serif); font-size: 44px; font-weight: 300; color: var(--gold); line-height: 1; margin-bottom: 8px; }
.tam-name { font-size: 13px; color: var(--text-dim); margin-bottom: 6px; }
.tam-desc { font-size: 11.5px; color: var(--text-faint); line-height: 1.6; }
.traction-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 28px; }
.chart-box { background: var(--bg2); border: 1px solid var(--gold-line); border-radius: 4px; padding: 32px; position: relative; overflow: hidden; }
.chart-title { font-size: 11px; color: var(--text-faint); text-transform: uppercase; letter-spacing: .12em; margin-bottom: 24px; }
.mrr-chart { width: 100%; height: 180px; position: relative; }
.traction-stats { display: flex; flex-direction: column; gap: 16px; }
.tr-stat { background: var(--bg2); border: 1px solid var(--gold-line); border-radius: 4px; padding: 22px 24px; }
.tr-stat-lbl { font-size: 9.5px; color: var(--text-faint); text-transform: uppercase; letter-spacing: .14em; margin-bottom: 6px; }
.tr-stat-val { font-family: var(--serif); font-size: 28px; color: var(--gold); }
.tr-stat-sub { font-size: 11px; color: var(--text-dim); margin-top: 3px; }
.bizmodel-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 20px; }
.bm-card { background: var(--bg2); border: 1px solid var(--gold-line); border-radius: 4px; padding: 32px; position: relative; overflow: hidden; transition: border-color .25s, background .25s; }
.bm-card:hover { border-color: rgba(200,169,110,.4); background: var(--bg3); }
.bm-card.primary { border-color: rgba(200,169,110,.35); background: linear-gradient(135deg,rgba(200,169,110,.06),var(--bg2)); }
.bm-icon { width: 42px; height: 42px; background: var(--gold-dim); border: 1px solid var(--gold-line); border-radius: 3px; display: flex; align-items: center; justify-content: center; margin-bottom: 20px; }
.bm-icon svg { width: 18px; height: 18px; stroke: var(--gold); fill: none; stroke-width: 1.75; }
.bm-title { font-family: var(--serif); font-size: 20px; margin-bottom: 8px; }
.bm-desc { font-size: 13px; color: var(--text-dim); line-height: 1.75; margin-bottom: 16px; }
.bm-rate { font-family: var(--mono); font-size: 13px; color: var(--gold); padding: 4px 10px; background: var(--gold-dim); border-radius: 2px; display: inline-block; }
.bm-pct { font-size: 11px; color: var(--text-faint); margin-top: 8px; }
.unit-econ-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 20px; margin-bottom: 32px; }
.ue-card { background: var(--bg2); border: 1px solid var(--gold-line); border-radius: 4px; padding: 28px 24px; text-align: center; }
.ue-lbl { font-size: 9px; color: var(--text-faint); text-transform: uppercase; letter-spacing: .16em; margin-bottom: 10px; }
.ue-val { font-family: var(--serif); font-size: 34px; color: var(--gold); margin-bottom: 4px; }
.ue-sub { font-size: 11.5px; color: var(--text-dim); }
.ue-bar-row { background: var(--bg2); border: 1px solid var(--gold-line); border-radius: 4px; padding: 28px 32px; }
.ue-bar-title { font-size: 11px; color: var(--text-faint); text-transform: uppercase; letter-spacing: .12em; margin-bottom: 20px; }
.ue-bar-item { display: grid; grid-template-columns: 140px 1fr 60px; align-items: center; gap: 16px; margin-bottom: 14px; }
.ue-bar-lbl { font-size: 12px; color: var(--text-dim); text-align: right; }
.ue-bar-track { height: 6px; background: rgba(255,255,255,.06); border-radius: 3px; overflow: hidden; }
.ue-bar-fill { height: 100%; border-radius: 3px; transition: width 1.2s cubic-bezier(.22,1,.36,1); }
.ue-bar-pct { font-family: var(--mono); font-size: 11px; color: var(--text-dim); }
.comp-matrix { background: var(--bg2); border: 1px solid var(--gold-line); border-radius: 4px; padding: 40px; position: relative; }
.comp-axis-x { position: absolute; bottom: 40px; left: 60px; right: 40px; height: 1px; background: rgba(255,255,255,.08); }
.comp-axis-y { position: absolute; left: 60px; top: 40px; bottom: 40px; width: 1px; background: rgba(255,255,255,.08); }
.comp-label-x { position: absolute; bottom: 20px; left: 50%; transform: translateX(-50%); font-size: 9.5px; color: var(--text-faint); text-transform: uppercase; letter-spacing: .14em; }
.comp-label-y { position: absolute; left: 12px; top: 50%; transform: translateY(-50%) rotate(-90deg); font-size: 9.5px; color: var(--text-faint); text-transform: uppercase; letter-spacing: .14em; white-space: nowrap; }
.comp-dot { position: absolute; transform: translate(-50%,-50%); display: flex; flex-direction: column; align-items: center; gap: 5px; cursor: default; }
.comp-dot-circle { border-radius: 50%; border: 1.5px solid; transition: transform .2s; }
.comp-dot:hover .comp-dot-circle { transform: scale(1.2); }
.comp-dot-lbl { font-size: 10px; font-weight: 600; white-space: nowrap; letter-spacing: .04em; }
.roadmap-track { position: relative; padding-left: 32px; }
.roadmap-line { position: absolute; left: 10px; top: 0; bottom: 0; width: 1px; background: linear-gradient(to bottom,var(--gold-line),transparent); }
.roadmap-item { position: relative; margin-bottom: 40px; padding-left: 28px; }
.roadmap-dot { position: absolute; left: -32px; top: 4px; width: 20px; height: 20px; border-radius: 50%; border: 1.5px solid; display: flex; align-items: center; justify-content: center; }
.roadmap-dot svg { width: 9px; height: 9px; stroke: currentColor; fill: none; stroke-width: 2.5; }
.roadmap-dot.done { border-color: var(--green); background: rgba(74,222,128,.1); color: var(--green); }
.roadmap-dot.active { border-color: var(--gold); background: var(--gold-dim); color: var(--gold); }
.roadmap-dot.future { border-color: rgba(255,255,255,.15); background: transparent; color: var(--text-faint); }
.roadmap-q { font-size: 9px; font-weight: 700; letter-spacing: .18em; text-transform: uppercase; color: var(--text-faint); margin-bottom: 6px; }
.roadmap-title { font-family: var(--serif); font-size: 19px; margin-bottom: 6px; }
.roadmap-desc { font-size: 13px; color: var(--text-dim); line-height: 1.7; }
.roadmap-tags { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 10px; }
.roadmap-tag { font-size: 9.5px; font-weight: 600; letter-spacing: .1em; text-transform: uppercase; padding: 3px 9px; border-radius: 2px; border: 1px solid; }
.roadmap-cols { display: grid; grid-template-columns: 1fr 1fr; gap: 56px; }
.round-box { background: linear-gradient(135deg,rgba(200,169,110,.06),var(--bg2)); border: 1px solid rgba(200,169,110,.3); border-radius: 4px; padding: 48px; margin-bottom: 32px; display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: center; }
.round-amount { font-family: var(--serif); font-size: 68px; font-weight: 300; color: var(--gold); line-height: 1; margin-bottom: 8px; }
.round-type { font-size: 11px; font-weight: 700; letter-spacing: .2em; text-transform: uppercase; color: var(--text-dim); margin-bottom: 20px; }
.round-detail { display: flex; justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,.05); font-size: 13px; }
.round-detail:last-child { border-bottom: none; }
.round-detail-lbl { color: var(--text-faint); font-size: 10.5px; text-transform: uppercase; letter-spacing: .1em; }
.round-detail-val { color: var(--text); font-weight: 500; }
.use-of-funds { display: flex; flex-direction: column; gap: 10px; }
.fund-item { display: flex; flex-direction: column; gap: 5px; }
.fund-item-head { display: flex; justify-content: space-between; font-size: 12.5px; }
.fund-item-lbl { color: var(--text-dim); }
.fund-item-pct { font-family: var(--mono); color: var(--gold); font-size: 11.5px; }
.fund-bar { height: 4px; background: rgba(255,255,255,.06); border-radius: 2px; overflow: hidden; }
.fund-bar-fill { height: 100%; background: var(--gold); border-radius: 2px; transition: width 1.2s cubic-bezier(.22,1,.36,1); }
.milestone-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 1px; background: var(--gold-line); border: 1px solid var(--gold-line); border-radius: 4px; overflow: hidden; }
.milestone-cell { background: var(--bg2); padding: 28px 24px; text-align: center; transition: background .25s; }
.milestone-cell:hover { background: var(--bg3); }
.ms-quarter { font-size: 9px; font-weight: 700; letter-spacing: .18em; text-transform: uppercase; color: var(--gold); margin-bottom: 8px; }
.ms-val { font-family: var(--serif); font-size: 28px; color: var(--text); margin-bottom: 4px; }
.ms-desc { font-size: 11.5px; color: var(--text-dim); }
.inv-team-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 24px; }
.inv-team-card { background: var(--bg2); border: 1px solid var(--gold-line); border-radius: 4px; padding: 32px; display: flex; flex-direction: column; gap: 0; transition: border-color .25s; }
.inv-team-card:hover { border-color: rgba(200,169,110,.35); }
.inv-team-avatar { width: 64px; height: 64px; border-radius: 50%; background: var(--gold-dim); border: 1px solid var(--gold-line); display: flex; align-items: center; justify-content: center; font-family: var(--serif); font-size: 22px; color: var(--gold); margin-bottom: 16px; }
.inv-team-name { font-family: var(--serif); font-size: 20px; margin-bottom: 4px; }
.inv-team-role { font-size: 10px; color: var(--gold); text-transform: uppercase; letter-spacing: .12em; margin-bottom: 12px; }
.inv-team-bio { font-size: 13px; color: var(--text-dim); line-height: 1.7; margin-bottom: 14px; }
.inv-team-tags { display: flex; gap: 7px; flex-wrap: wrap; }
.inv-team-tag { font-size: 9.5px; color: var(--text-faint); padding: 3px 8px; border: 1px solid rgba(255,255,255,.07); border-radius: 2px; }
.advisor-row { display: flex; gap: 16px; margin-bottom: 16px; }
.advisor-card { flex: 1; background: var(--bg2); border: 1px solid var(--gold-line); border-radius: 4px; padding: 22px 24px; display: flex; gap: 16px; align-items: flex-start; transition: border-color .2s; }
.advisor-card:hover { border-color: rgba(200,169,110,.35); }
.advisor-avatar { width: 44px; height: 44px; border-radius: 50%; background: var(--gold-dim); border: 1px solid var(--gold-line); display: flex; align-items: center; justify-content: center; font-family: var(--serif); font-size: 16px; color: var(--gold); flex-shrink: 0; }
.advisor-name { font-family: var(--serif); font-size: 16px; margin-bottom: 2px; }
.advisor-role { font-size: 10px; color: var(--gold); text-transform: uppercase; letter-spacing: .1em; margin-bottom: 6px; }
.advisor-note { font-size: 12.5px; color: var(--text-dim); line-height: 1.6; }
.conf-banner { display: flex; align-items: center; gap: 10px; padding: 12px 20px; background: rgba(248,113,113,.05); border: 1px solid rgba(248,113,113,.18); border-radius: 3px; margin-bottom: 48px; }
.conf-banner svg { width: 14px; height: 14px; stroke: var(--red); fill: none; stroke-width: 2; flex-shrink: 0; }
.conf-banner span { font-size: 11.5px; color: rgba(248,113,113,.8); }
.raise-prog-wrap { background: var(--bg2); border: 1px solid var(--gold-line); border-radius: 4px; padding: 28px 32px; margin-bottom: 32px; }
.raise-prog-top { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 14px; font-size: 13px; }
.raise-prog-lbl { color: var(--text-dim); }
.raise-prog-val { font-family: var(--serif); font-size: 20px; color: var(--gold); }
.raise-bar { height: 8px; background: rgba(255,255,255,.06); border-radius: 4px; overflow: hidden; }
.raise-bar-fill { height: 100%; background: linear-gradient(90deg,var(--gold),rgba(200,169,110,.6)); border-radius: 4px; transition: width 1.4s cubic-bezier(.22,1,.36,1); }
.raise-prog-note { font-size: 11px; color: var(--text-faint); margin-top: 10px; }
.nda-box { background: linear-gradient(135deg,#0f0e0b,#13111a); border: 1px solid rgba(200,169,110,.25); border-radius: 6px; padding: 56px; text-align: center; position: relative; overflow: hidden; }
.nda-box::before { content: ''; position: absolute; inset: 0; background: radial-gradient(ellipse 60% 40% at 50% 0%,rgba(200,169,110,.07),transparent); pointer-events: none; }
.nda-glyph { width: 56px; height: 56px; border: 1px solid var(--gold-line); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 24px; background: var(--gold-dim); }
.nda-glyph svg { width: 22px; height: 22px; stroke: var(--gold); fill: none; stroke-width: 1.5; }
.nda-title { font-family: var(--serif); font-size: 36px; font-weight: 300; margin-bottom: 14px; }
.nda-sub { font-size: 14.5px; color: var(--text-dim); max-width: 520px; margin: 0 auto 36px; line-height: 1.8; }
.nda-btns { display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; }
.nda-doc-row { display: flex; gap: 16px; justify-content: center; margin-top: 32px; flex-wrap: wrap; }
.nda-doc { display: flex; align-items: center; gap: 8px; padding: 10px 18px; background: rgba(255,255,255,.03); border: 1px solid rgba(255,255,255,.07); border-radius: 3px; font-size: 12px; color: var(--text-faint); cursor: pointer; transition: all .2s; text-decoration: none; }
.nda-doc:hover { color: var(--gold); border-color: var(--gold-line); }
.nda-doc svg { width: 13px; height: 13px; stroke: currentColor; fill: none; stroke-width: 2; }

/* ── ADMIN PANEL ── */
.admin-layout { display: flex; min-height: 100vh; padding-top: 72px; }
.admin-main { flex: 1; padding: 40px 48px; overflow-x: hidden; }
.admin-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 32px; gap: 16px; flex-wrap: wrap; }
.admin-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 16px; margin-bottom: 40px; }
.admin-card { background: var(--bg2); border: 1px solid var(--gold-line); padding: 24px; border-radius: 6px; position: relative; overflow: hidden; transition: border-color .25s; }
.admin-card:hover { border-color: rgba(200,169,110,.4); }
.admin-card-icon { width: 36px; height: 36px; background: var(--gold-dim); border: 1px solid var(--gold-line); border-radius: 3px; display: flex; align-items: center; justify-content: center; margin-bottom: 16px; }
.admin-card-icon svg { width: 16px; height: 16px; stroke: var(--gold); fill: none; stroke-width: 1.75; }
.admin-card-lbl { font-size: 9.5px; color: var(--text-faint); text-transform: uppercase; letter-spacing: .15em; margin-bottom: 6px; }
.admin-card-val { font-family: var(--serif); font-size: 32px; color: var(--text); line-height: 1; margin-bottom: 4px; }
.admin-card-sub { font-size: 11px; color: rgba(200,169,110,.6); }
.admin-card-trend { position: absolute; top: 16px; right: 16px; font-size: 10px; font-weight: 700; }
.trend-up { color: var(--green); }
.trend-down { color: var(--red); }
.admin-section { background: var(--bg2); border: 1px solid var(--gold-line); border-radius: 6px; overflow: hidden; margin-bottom: 24px; }
.admin-section-head { padding: 18px 24px; border-bottom: 1px solid rgba(200,169,110,.07); display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.admin-section-title { font-family: var(--serif); font-size: 18px; }
.admin-tab-panel { display: none; }
.admin-tab-panel.active { display: block; animation: fadeIn .25s ease; }
.user-row { display: grid; grid-template-columns: 1fr auto auto auto; align-items: center; gap: 16px; padding: 14px 24px; border-bottom: 1px solid rgba(255,255,255,.04); font-size: 13px; }
.user-row:last-child { border-bottom: none; }
.user-row:hover { background: rgba(255,255,255,.02); }
.user-avatar-sm { width: 32px; height: 32px; border-radius: 50%; background: var(--gold-dim); border: 1px solid var(--gold-line); display: flex; align-items: center; justify-content: center; font-family: var(--serif); font-size: 12px; color: var(--gold); flex-shrink: 0; }
.user-info { display: flex; align-items: center; gap: 10px; }
.user-name { font-size: 13px; color: var(--text); font-weight: 500; }
.user-email { font-size: 11px; color: var(--text-faint); }
.role-pill { font-size: 9.5px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; padding: 3px 9px; border-radius: 2px; }
.role-buyer { color: var(--blue); background: rgba(96,165,250,.08); border: 1px solid rgba(96,165,250,.2); }
.role-supplier { color: var(--gold); background: var(--gold-dim); border: 1px solid var(--gold-line); }
.role-admin { color: var(--red); background: rgba(248,113,113,.08); border: 1px solid rgba(248,113,113,.2); }
.admin-action { background: none; border: 1px solid rgba(255,255,255,.08); border-radius: 3px; color: var(--text-dim); padding: 5px 10px; font-size: 10.5px; cursor: pointer; font-family: var(--sans); transition: all .15s; }
.admin-action:hover { border-color: var(--gold-line); color: var(--gold); }
.rfq-admin-row { display: grid; grid-template-columns: auto 1fr auto auto auto; align-items: center; gap: 16px; padding: 14px 24px; border-bottom: 1px solid rgba(255,255,255,.04); font-size: 12.5px; }
.rfq-admin-row:last-child { border-bottom: none; }
.rfq-admin-row:hover { background: rgba(255,255,255,.02); }
.activity-item { display: flex; gap: 14px; align-items: flex-start; padding: 14px 24px; border-bottom: 1px solid rgba(255,255,255,.04); }
.activity-item:last-child { border-bottom: none; }
.activity-dot { width: 8px; height: 8px; border-radius: 50%; margin-top: 6px; flex-shrink: 0; }
.activity-text { font-size: 13px; color: var(--text-dim); line-height: 1.5; }
.activity-time { font-size: 11px; color: var(--text-faint); margin-top: 3px; }

/* ── RESPONSIVE ── */
@media(max-width:1024px) {
  .nav-links { display: none; }
  .nav-burger { display: flex; }
  nav { padding: 18px 24px; }
  nav.scrolled { padding: 12px 24px; }
}
@media(max-width:900px) {
  .problems-grid,.ba-grid,.contact-grid,.catalog-grid,.team-grid,.about-hero { grid-template-columns: 1fr; }
  .hero-stats { flex-direction: column; }
  .hero-stat+.hero-stat { border-left: none; border-top: 1px solid var(--gold-line); }
  .overview-grid { grid-template-columns: 1fr 1fr; }
  .stat-cards,.panel-grid { grid-template-columns: 1fr; }
  .buyer-layout,.supplier-layout,.admin-layout { flex-direction: column; }
  .sidebar { width: 100%; flex-direction: row; overflow-x: auto; min-height: auto; padding: 16px; }
  .steps-row { flex-direction: column; align-items: flex-start; gap: 24px; }
  .steps-line { display: none; }
  .step-col { display: flex; align-items: flex-start; gap: 20px; text-align: left; padding: 0; }
  .step-num-wrap { flex-shrink: 0; margin: 0; }
  .step-arrow { display: none; }
  .tender-inner { flex-direction: column; }
  .tender-right { border-left: none; padding-left: 0; border-top: 1px solid rgba(200,169,110,.1); padding-top: 14px; align-items: flex-start; width: 100%; }
  .footer-inner { flex-direction: column; text-align: center; }
  .footer-links { justify-content: center; }
  .industries-grid { grid-template-columns: 1fr 1fr; }
  .buyer-main,.supplier-main,.admin-main { padding: 24px; }
  .contact-wrap,.catalog-wrap,.about-wrap,.investors-wrap,.inner-wrap { padding-left: 24px; padding-right: 24px; }
  .form-row { grid-template-columns: 1fr; }
  .trust-bar { padding: 18px 24px; }
  .inv-hero { grid-template-columns: 1fr; gap: 36px; }
  .inv-kpi-row { grid-template-columns: 1fr 1fr; }
  .traction-grid { grid-template-columns: 1fr; }
  .bizmodel-grid { grid-template-columns: 1fr; }
  .unit-econ-grid { grid-template-columns: 1fr 1fr; }
  .round-box { grid-template-columns: 1fr; gap: 32px; }
  .inv-team-grid { grid-template-columns: 1fr; }
  .tam-row { grid-template-columns: 1fr; }
  .roadmap-cols { grid-template-columns: 1fr; gap: 32px; }
  .milestone-grid { grid-template-columns: 1fr 1fr; }
  .advisor-row { flex-direction: column; }
  .admin-grid { grid-template-columns: 1fr 1fr; }
}
