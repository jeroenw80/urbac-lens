(function () {
  const D = window.AppData;
  const LANG_KEY = 'xdrmapper.lang';

  // ---------- LANG ----------
  const stored = localStorage.getItem(LANG_KEY);
  let lang = stored || ((navigator.language || 'nl').toLowerCase().startsWith('en') ? 'en' : 'nl');
  if (lang !== 'en' && lang !== 'nl') lang = 'nl';
  let T = D.i18n[lang];

  function setLang(newLang) {
    if (newLang !== 'nl' && newLang !== 'en') return;
    lang = newLang;
    T = D.i18n[lang];
    localStorage.setItem(LANG_KEY, lang);
    document.documentElement.lang = lang;
    renderAll();
  }

  // ---------- HELPERS ----------
  function esc(s) {
    return String(s ?? '').replace(/[&<>"']/g, (m) => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]));
  }
  function badgeYesNo(label) {
    if (label === T.yesno.yes) return `<span class="badge ja">${esc(label)}</span>`;
    if (label === T.yesno.no) return `<span class="badge nee">${esc(label)}</span>`;
    if (label === T.yesno.partial) return `<span class="badge gedeeltelijk">${esc(label)}</span>`;
    return null;
  }

  // ---------- I18N STATIC TEXT ----------
  function applyStaticI18n() {
    document.title = T.appTitle + ' · ' + T.appSubtitle;
    document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = T[el.dataset.i18n] || ''; });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => { el.innerHTML = T[el.dataset.i18nHtml] || ''; });
    document.querySelectorAll('.lang-btn').forEach((b) => b.classList.toggle('active', b.dataset.lang === lang));
  }

  // ---------- TABS ----------
  document.querySelectorAll('.tab').forEach((btn) => btn.addEventListener('click', () => switchTab(btn.dataset.tab)));
  document.querySelectorAll('[data-goto]').forEach((el) => el.addEventListener('click', () => switchTab(el.dataset.goto)));
  document.getElementById('btn-sources').addEventListener('click', () => switchTab('sources'));
  document.getElementById('btn-sources-back').addEventListener('click', () => switchTab('overview'));
  function switchTab(name) {
    document.querySelectorAll('.tab').forEach((t) => t.classList.toggle('active', t.dataset.tab === name));
    document.querySelectorAll('.panel').forEach((p) => p.classList.toggle('active', p.id === 'panel-' + name));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ---------- SOURCES ----------
  function renderSources() {
    const wrap = document.getElementById('sources-body');
    if (!wrap) return;
    wrap.innerHTML = T.sourcesGroups.map((g) => `
      <div class="sources-group">
        <h3>${esc(g.title)}</h3>
        <div class="table-wrap"><table class="sources-table">
          <thead><tr>${T.sourcesHeaders.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
          <tbody>${g.items.map((it) => {
            const name = it.url
              ? `<a href="${esc(it.url)}" target="_blank" rel="noopener noreferrer">${esc(it.name)}</a><span class="src-url">${esc(it.url)}</span>`
              : `<strong>${esc(it.name)}</strong>`;
            return `<tr><td>${name}</td><td class="used">${esc(it.used)}</td><td>${esc(it.for)}</td></tr>`;
          }).join('')}</tbody>
        </table></div>
      </div>`).join('');
  }

  // ---------- LANG BUTTONS ----------
  document.querySelectorAll('.lang-btn').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));

  // ---------- TABLE BUILDER ----------
  function buildSimpleTable(tableEl, headers, rows) {
    if (!tableEl) return;
    const html = [
      '<thead><tr>', headers.map((h) => `<th>${esc(h)}</th>`).join(''), '</tr></thead>',
      '<tbody>',
      rows.map((row) => '<tr>' + row.map((cell) => `<td>${badgeYesNo(cell) || decorateRoleCell(cell)}</td>`).join('') + '</tr>').join(''),
      '</tbody>',
    ].join('');
    tableEl.innerHTML = html;
  }

  // Adds a (?) tooltip icon next to known Sentinel/Defender role names
  function decorateRoleCell(cell) {
    if (typeof cell !== 'string') return esc(cell);
    const norm = cell.replace(/^Microsoft\s+/i, '').trim();
    let info = null;
    Object.keys(T.sentinelRoles).forEach((k) => {
      if (T.sentinelRoles[k] === norm || T.sentinelRoles[k] === cell) info = T.roleInfo && T.roleInfo[k];
    });
    if (!info && T.defenderRoleInfo) {
      info = T.defenderRoleInfo[cell] || T.defenderRoleInfo[norm];
    }
    // Fuzzy fallback: match if a known Defender role name is a substring of the cell
    if (!info && T.defenderRoleInfo) {
      const keys = Object.keys(T.defenderRoleInfo).sort((a, b) => b.length - a.length);
      for (const k of keys) {
        if (norm.toLowerCase().includes(k.toLowerCase())) { info = T.defenderRoleInfo[k]; break; }
      }
    }
    // Custom Role / Custom-rol catch-all
    if (!info && /^custom\b/i.test(norm) && T.defenderRoleInfo) {
      info = T.defenderRoleInfo['Custom Unified RBAC role'];
    }
    if (!info) return esc(cell);
    return `<span class="role-label">${esc(cell)}<span class="info-icon" tabindex="0" data-tip-title="${esc(cell)}" data-tip-purpose="${esc(info.purpose)}" data-tip-notes="${esc(info.notes)}" aria-label="${esc(T.tooltipReadMore)}">i</span></span>`;
  }

  // ---------- SCOPE ----------
  // The block is already headed "cannot", so drop a leading "No "/"Geen " from each item.
  function negText(s) {
    const r = String(s).replace(/^(Geen|No) /, '');
    return r.charAt(0).toUpperCase() + r.slice(1);
  }
  function renderScope() {
    document.getElementById('scope-concepts').innerHTML = T.scopeConcepts.map((c) => `
      <div class="concept-card">
        <h4>${esc(c.title)}</h4>
        <p>${esc(c.text)}</p>
      </div>
    `).join('');

    document.getElementById('persona-list').innerHTML = T.scopePersonas.map((p, i) => `
      <details class="persona" ${i === 0 ? 'open' : ''}>
        <summary>
          <div class="persona-summary">
            <div>
              <span class="persona-title">${esc(p.title)}</span>
              <span class="persona-role">${esc(p.role)}</span>
            </div>
            <span class="persona-tagline">${esc(p.tagline)}</span>
          </div>
        </summary>
        <div class="persona-body">
          <div class="persona-grid">
            <div class="persona-block"><h5>${esc(p.labels.who)}</h5><p>${esc(p.who)}</p></div>
            <div class="persona-block good"><h5>${esc(p.labels.sees)}</h5><ul>${p.sees.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div>
            <div class="persona-block bad"><h5>${esc(p.labels.doesNot)}</h5><ul>${p.doesNot.map((s) => `<li>${esc(negText(s))}</li>`).join('')}</ul></div>
            <div class="persona-block why"><h5>${esc(p.labels.why)}</h5><p>${esc(p.why)}</p></div>
          </div>
          <h5 style="margin-top:14px">${esc(p.labels.steps)}</h5>
          <ol class="persona-steps">${p.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
        </div>
      </details>
    `).join('');

    document.getElementById('scope-rules').innerHTML = T.scopeRules.map((r) => `<li>${esc(r)}</li>`).join('');
  }


  // ---------- ROLE ANALYSIS (CSV) + DIAGNOSIS ----------
  let loaded = null;          // { parsed, result } - kept in memory only, never persisted
  let loadError = '';
  let dxAction = 'assignSentinelIncident';
  const X = window.XdrAnalyze;

  function fmt(tpl, p) {
    return esc(tpl).replace(/\{(\w+)\}/g, (_, k) => esc(p && p[k] != null ? p[k] : ''));
  }
  // Parameters for a finding text. An empty role list is shown as "None" in the current language.
  function fparams(f) {
    const o = Object.assign({ role: f.role }, f.params);
    if (f.key === 'sentinelInactive' && !o.roles) o.roles = T.an.none;
    return o;
  }
  function plain(tpl, f) {
    const o = fparams(f);
    return String(tpl).replace(/\{(\w+)\}/g, (_, k) => (o[k] != null ? o[k] : ''));
  }
  function reasonText(cap) { return fmt(T.an.reasons[cap.r] || cap.r, { p: cap.p }); }
  function symBadge(cap) {
    const cls = cap.s === 'yes' ? 'ja' : cap.s === 'partial' ? 'gedeeltelijk' : 'nee';
    const txt = reasonText(cap).replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
    return `<span class="badge ${cls}" title="${esc(txt)}">${T.an.statusSym[cap.s]}</span>`;
  }

  function handleFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const parsed = X.parseExport(String(reader.result || ''));
      if (parsed.error || !parsed.roles.length) {
        loaded = null; loadError = T.an.errNoHeader;
      } else {
        loadError = ''; mapSel = null; loaded = { parsed, result: X.analyze(parsed), fileName: file.name, at: new Date() };
      }
      renderAnalyze(); renderDiagnose();
    };
    reader.readAsText(file);
  }

  // ---------- ACCESS MAP ----------
  // Three columns (user groups, roles, data sources and workspaces) drawn as inline SVG, no external library.
  let mapSel = null; // id of the selected node (g0, r0, s0, c0)
  const MAP = { W: 1000, h: 38, gap: 10, top: 34, x: [10, 350, 700], w: [270, 300, 290], chars: [36, 40, 39] };

  function accessModel() {
    if (!loaded.access) loaded.access = X.buildAccess(loaded.parsed);
    return loaded.access;
  }
  function wrapLabel(name, max) {
    if (name.length <= max) return [name];
    let cut = name.lastIndexOf(' ', max);
    if (cut < max * 0.4) cut = max;
    const first = name.slice(0, cut).trim();
    const rest = name.slice(cut).trim();
    return [first, rest.length > max ? rest.slice(0, max - 1) + '…' : rest];
  }
  function roleRisk() {
    const risk = {};
    loaded.result.findings.forEach((f) => {
      if (!f.role) return;
      if (f.sev === 'high') risk[f.role] = 'high';
      else if (f.sev === 'med' && risk[f.role] !== 'high') risk[f.role] = 'med';
    });
    return risk;
  }
  function nodeKind(id) { return id[0] === 'g' ? 'group' : id[0] === 'r' ? 'role' : id[0] === 'c' ? 'coll' : 'source'; }
  function touches(a, id) {
    const k = nodeKind(id);
    return k === 'group' ? a.groups.includes(id) : k === 'role' ? a.role === id : a.items.includes(id);
  }

  function renderAccessMap() {
    const M = T.an.map; const A = accessModel(); const risk = roleRisk();
    const head = `<h3 style="margin-top:22px">${esc(M.title)}</h3><p class="muted">${esc(M.intro)}</p>`;
    if (!A.assignments.length) return head + `<p class="muted">${esc(M.empty)}</p>`;
    const cols = [A.groups, A.roles, A.sources];
    const maxN = Math.max(cols[0].length, cols[1].length, cols[2].length);
    const colH = (n) => n * (MAP.h + MAP.gap) - MAP.gap;
    const H = MAP.top + colH(maxN) + 10;
    const pos = {};
    cols.forEach((list, c) => {
      const off = (colH(maxN) - colH(list.length)) / 2;
      list.forEach((n, i) => { pos[n.id] = { c, x: MAP.x[c], y: MAP.top + off + i * (MAP.h + MAP.gap) }; });
    });
    const edges = A.edges.map((e) => {
      const a = pos[e.from], b = pos[e.to];
      const x1 = a.x + MAP.w[a.c], y1 = a.y + MAP.h / 2, x2 = b.x, y2 = b.y + MAP.h / 2, dx = (x2 - x1) / 2;
      return `<path class="map-edge" data-a="${e.asg.join(',')}" d="M${x1} ${y1} C${x1 + dx} ${y1} ${x2 - dx} ${y2} ${x2} ${y2}"/>`;
    }).join('');
    const node = (n, c) => {
      const p = pos[n.id]; const kind = nodeKind(n.id);
      const lines = wrapLabel(n.name, MAP.chars[c]);
      const ty = lines.length === 1 ? [MAP.h / 2 + 4] : [MAP.h / 2 - 4, MAP.h / 2 + 9];
      const cls = ['map-node', 'kind-' + kind];
      if (kind === 'role' && risk[n.name]) cls.push('risk-' + risk[n.name]);
      const txt = lines.map((l, i) => `<text x="14" y="${ty[i]}">${esc(l)}</text>`).join('');
      return `<g class="${cls.join(' ')}" data-id="${n.id}" tabindex="0" role="button" aria-label="${esc(M.types[kind] + ': ' + n.name)}" transform="translate(${p.x} ${p.y})">` +
        `<title>${esc(n.name)}</title><rect class="box" width="${MAP.w[c]}" height="${MAP.h}" rx="6"/>` +
        `<rect class="bar" width="4" height="${MAP.h}" rx="2"/>${txt}</g>`;
    };
    const heads = [M.colGroups, M.colRoles, M.colSources].map((h, c) =>
      `<text class="map-colhead" x="${MAP.x[c]}" y="16">${esc(h)}</text>`).join('');
    const nodes = cols.map((list, c) => list.map((n) => node(n, c)).join('')).join('');
    const legend = `<div class="map-legend"><span><i class="lg-high"></i>${esc(M.legendHigh)}</span>` +
      `<span><i class="lg-med"></i>${esc(M.legendMed)}</span><span><i class="lg-src"></i>${esc(M.legendSource)}</span>` +
      `<span><i class="lg-coll"></i>${esc(M.legendColl)}</span></div>`;
    const stats = fmt(M.stats, { g: A.groups.length, r: A.roles.length, a: A.assignments.length });
    return head + `<p class="muted map-stats">${stats}</p>${legend}` +
      `<div class="map-wrap"><svg class="map-svg" viewBox="0 0 ${MAP.W} ${H}" role="group" aria-label="${esc(M.title)}">${heads}${edges}${nodes}</svg></div>` +
      `<p class="muted map-hint">${esc(M.hint)}</p><div id="map-detail" class="map-detail" aria-live="polite"></div>` +
      `<p class="muted">${esc(M.note)}</p>`;
  }

  function mapDetailHtml(id) {
    const M = T.an.map; const A = accessModel(); const { parsed, result } = loaded;
    const byId = {};
    A.groups.concat(A.roles, A.sources).forEach((n) => { byId[n.id] = n; });
    const node = byId[id]; if (!node) return '';
    const kind = nodeKind(id);
    const asg = A.assignments.filter((a) => touches(a, id));
    const uniq = (arr) => Array.from(new Set(arr));
    const btn = (nid) => `<button type="button" class="link-btn" data-sel="${nid}">${esc(byId[nid].name)}</button>`;
    const list = (title, ids) => `<div class="map-list"><h4>${esc(title)}</h4>` +
      (ids.length ? '<ul>' + ids.map((i) => `<li>${btn(i)}</li>`).join('') + '</ul>' : `<p class="muted">${esc(T.an.none)}</p>`) + '</div>';
    const caps = (title, c, note) => `<h4 style="margin-top:12px">${esc(title)}</h4>` +
      `<div class="cap-grid">${X.ACTIONS.map((a) => `<div class="cap-item">${symBadge(c[a])}<span>${esc(T.an.actions[a].label)}</span></div>`).join('')}</div>` +
      (note ? `<p class="muted">${esc(note)}</p>` : '');
    let body = '';
    if (kind === 'group') {
      body = '<div class="map-lists">' + list(M.groupRoles, uniq(asg.map((a) => a.role))) +
        list(M.items, uniq([].concat(...asg.map((a) => a.items)))) + '</div>' +
        caps(M.canDoGroup, X.groupCaps(parsed, A, id), M.combined);
    } else if (kind === 'role') {
      const fl = result.findings.filter((f) => f.role === node.name);
      const fHtml = fl.length ? '<ul>' + fl.map((f) => `<li><span class="sev sev-${f.sev}">${esc(T.an.sevLabels[f.sev])}</span> ` +
        `${fmt(T.an.findings[f.key].m, fparams(f))} ` +
        `<button type="button" class="fix-btn" data-fi="${result.findings.indexOf(f)}">${esc(T.an.fixLabels.fixBtn)} →</button></li>`).join('') + '</ul>' : `<p class="muted">${esc(M.noFindings)}</p>`;
      body = (asg.length ? '' : `<p class="muted">${esc(M.noAssignment)}</p>`) +
        '<div class="map-lists">' + list(M.roleGroups, uniq([].concat(...asg.map((a) => a.groups)))) +
        list(M.items, uniq([].concat(...asg.map((a) => a.items)))) + '</div>' +
        `<h4 style="margin-top:12px">${esc(M.findingsFor)}</h4>${fHtml}` +
        caps(M.canDoRole, result.matrix[Number(id.slice(1))].caps, '');
    } else {
      const lines = uniq(asg.map((a) => (a.groups.length ? a.groups.map(btn).join(', ') : esc(T.an.none)) + ' → ' + btn(a.role)));
      body = `<div class="map-list"><h4>${esc(M.reach)}</h4><ul>${lines.map((l) => `<li>${l}</li>`).join('')}</ul></div>`;
    }
    return `<div class="map-detail-head"><span class="map-type">${esc(M.types[kind])}</span> <strong>${esc(node.name)}</strong></div>${body}`;
  }

  function applyMapSel() {
    const svg = document.querySelector('.map-svg'); const det = document.getElementById('map-detail');
    if (!svg || !det) return;
    const A = accessModel();
    if (mapSel && !svg.querySelector(`.map-node[data-id="${mapSel}"]`)) mapSel = null;
    const act = mapSel ? A.assignments.filter((a) => touches(a, mapSel)) : [];
    const actIds = new Set(act.map((a) => a.id));
    const nodes = new Set(mapSel ? [mapSel] : []);
    act.forEach((a) => { nodes.add(a.role); a.groups.forEach((g) => nodes.add(g)); a.items.forEach((s) => nodes.add(s)); });
    svg.classList.toggle('has-sel', !!mapSel);
    svg.querySelectorAll('.map-node').forEach((el) => {
      el.classList.toggle('on', nodes.has(el.dataset.id));
      el.classList.toggle('sel', el.dataset.id === mapSel);
    });
    svg.querySelectorAll('.map-edge').forEach((el) => {
      el.classList.toggle('on', el.dataset.a.split(',').some((x) => actIds.has(Number(x))));
    });
    det.innerHTML = mapSel ? mapDetailHtml(mapSel) : '';
  }
  function setMapSel(id) { mapSel = id; applyMapSel(); }

  function renderAnalyze() {
    const pick = document.getElementById('an-pick');
    if (!pick) return;
    pick.textContent = T.an.pick;
    document.getElementById('an-drophint').textContent = T.an.drop;
    const clr = document.getElementById('an-clear');
    clr.textContent = T.an.clear; clr.hidden = !loaded;
    const exp = document.getElementById('an-export');
    exp.textContent = T.an.exportBtn; exp.hidden = !loaded;
    const msg = document.getElementById('an-msg');
    msg.textContent = loadError || (loaded ? T.an.loaded.replace('{n}', loaded.parsed.roles.length) : T.an.noData);
    const body = document.getElementById('an-body');
    if (!loaded) { body.innerHTML = ''; return; }
    const { parsed, result } = loaded;

    const act = Object.keys(parsed.activation).map((k) => {
      const on = /^active$/i.test(parsed.activation[k]);
      return `<span class="badge ${on ? 'ja' : 'nee'}">${esc(k)}: ${esc(on ? T.an.active : T.an.inactive)}</span>`;
    }).join(' ');
    const nums = [parsed.roles.length, result.counts.high, result.counts.med, result.counts.info];
    const cards = T.an.sumLabels.map((l, i) =>
      `<div class="card"><div class="num">${nums[i]}</div><div class="label">${esc(l)}</div></div>`).join('');

    const findRows = result.findings.map((f, i) => {
      const t = T.an.findings[f.key];
      return `<tr class="fix-row" data-fi="${i}" tabindex="0" role="button" aria-label="${esc(T.an.fixLabels.fixBtn)}">` +
        `<td><span class="sev sev-${f.sev}">${esc(T.an.sevLabels[f.sev])}</span></td>` +
        `<td>${esc(f.role || T.an.general)}</td>` +
        `<td>${fmt(t.m, fparams(f))}</td>` +
        `<td>${fmt(t.f, fparams(f))}</td>` +
        `<td><button type="button" class="fix-btn" data-fi="${i}">${esc(T.an.fixLabels.fixBtn)} →</button></td></tr>`;
    }).join('');

    const head = '<th>' + esc(T.an.matrixRole) + '</th>' +
      X.ACTIONS.map((a) => `<th class="rot" title="${esc(T.an.actions[a].label)}"><div>${esc(T.an.actions[a].label)}</div></th>`).join('');
    const matRows = result.matrix.map((m) =>
      `<tr><td class="role-name">${esc(m.role.name)}</td>` +
      X.ACTIONS.map((a) => `<td class="cell">${symBadge(m.caps[a])}</td>`).join('') + '</tr>').join('');

    body.innerHTML = `
      <h3 style="margin-top:14px">${esc(T.an.activation)}</h3><div class="act-row">${act}</div>
      <div class="cards" style="margin-top:12px">${cards}</div>
      ${renderAccessMap()}
      <h3 style="margin-top:22px">${esc(T.an.findTitle)}</h3>
      <p class="muted">${esc(T.an.fixLabels.fixHint)}</p>
      <div class="table-wrap"><table><thead><tr>${T.an.findHeaders.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${findRows}</tbody></table></div>
      <h3 style="margin-top:22px">${esc(T.an.matrixTitle)}</h3>
      <p class="muted">${esc(T.an.matrixLegend)}</p>
      <div class="table-wrap"><table class="matrix"><thead><tr>${head}</tr></thead><tbody>${matRows}</tbody></table></div>`;
    applyMapSel();
  }


  // ---------- FIX PLAN DIALOG ----------
  function openFix(i) {
    if (!loaded) return;
    const f = loaded.result.findings[i]; if (!f) return;
    const L = T.an.fixLabels; const fx = T.an.fixes[f.key]; const t = T.an.findings[f.key];
    if (!fx) return;
    let dlg = document.getElementById('fix-dialog');
    if (!dlg) {
      dlg = document.createElement('dialog'); dlg.id = 'fix-dialog'; dlg.className = 'fix-dialog';
      dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); });
      document.body.appendChild(dlg);
    }
    const steps = fx.steps.map((s) => `<li>${esc(s)}</li>`).join('');
    const src = (fx.src || []).map((s) => `<li><a href="${esc(s.u)}" target="_blank" rel="noopener noreferrer">${esc(s.t)}</a></li>`).join('');
    dlg.innerHTML =
      `<div class="fix-head"><span class="sev sev-${f.sev}">${esc(T.an.sevLabels[f.sev])}</span> ` +
      `<strong>${esc(f.role || T.an.general)}</strong><button type="button" class="fix-x" data-close aria-label="${esc(L.fixClose)}">×</button></div>` +
      `<h3>${esc(L.fixWhat)}</h3><p>${fmt(t.m, fparams(f))}</p>` +
      `<h3>${esc(L.fixHow)}</h3><ol class="fix-steps">${steps}</ol>` +
      `<h3>${esc(L.fixVerify)}</h3><p>${esc(fx.verify)}</p>` +
      (src ? `<h3>${esc(L.fixSources)}</h3><ul class="fix-src">${src}</ul>` : '') +
      `<p class="muted fix-note">${esc(L.fixNote)}</p>` +
      `<div class="fix-foot"><button type="button" class="fix-btn" data-close>${esc(L.fixClose)}</button></div>`;
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  }

  function faqHtml() {
    return (T.an.faq || []).map((q) => {
      const st = (q.steps || []).map((s) => `<li>${esc(s)}</li>`).join('');
      const sr = (q.src || []).map((s) => `<li><a href="${esc(s.u)}" target="_blank" rel="noopener noreferrer">${esc(s.t)}</a></li>`).join('');
      return `<details class="faq"><summary>${esc(q.q)}</summary><p>${esc(q.a)}</p>` +
        (st ? `<ol class="fix-steps">${st}</ol>` : '') + (sr ? `<ul class="fix-src">${sr}</ul>` : '') + '</details>';
    }).join('');
  }

  function renderDiagnose() {
    const sel = document.getElementById('dx-action');
    if (!sel) return;
    sel.innerHTML = X.ACTIONS.map((a) => `<option value="${a}" ${a === dxAction ? 'selected' : ''}>${esc(T.an.actions[a].label)}</option>`).join('');
    const A = T.an.actions[dxAction];
    const li = (arr) => '<ul>' + arr.map((s) => `<li>${esc(s)}</li>`).join('') + '</ul>';
    let roleTbl = `<p class="muted">${esc(T.an.noDataDx)}</p>`;
    if (loaded) {
      const rows = loaded.result.matrix.map((m) => {
        const c = m.caps[dxAction];
        return `<tr><td>${esc(m.role.name)}</td><td>${symBadge(c)}</td><td>${reasonText(c)}</td></tr>`;
      }).join('');
      roleTbl = `<h3 style="margin-top:18px">${esc(T.an.perRole)}</h3><div class="table-wrap"><table><thead><tr>${T.an.verdictHeaders.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>`;
    }
    document.getElementById('dx-body').innerHTML = `
      <div class="callout good"><h4>${esc(T.an.needsTitle)}</h4>
        <p style="margin:4px 0"><strong>${esc(T.an.urbacLabel)}</strong></p>${li(A.urbac)}
        <p style="margin:8px 0 4px"><strong>${esc(T.an.azureLabel)}</strong></p><p style="margin:0">${esc(A.azure)}</p></div>
      <div class="callout warn"><h4>${esc(T.an.causesTitle)}</h4>${li(A.causes)}</div>
      ${roleTbl}
      <h3 style="margin-top:26px">${esc(T.an.faqTitle)}</h3><p class="muted">${esc(T.an.faqIntro)}</p>${faqHtml()}`;
    sel.onchange = () => { dxAction = sel.value; renderDiagnose(); };
  }

  ['dragover', 'drop'].forEach((ev) => window.addEventListener(ev, (e) => { if (!e.target.closest || !e.target.closest('#an-drop')) e.preventDefault(); }));

  (function wireAnalyze() {
    const f = document.getElementById('an-file');
    const drop = document.getElementById('an-drop');
    if (!f || !drop) return;
    f.addEventListener('change', () => { handleFile(f.files[0]); f.value = ''; });
    ['dragover', 'dragenter'].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add('over'); }));
    ['dragleave', 'drop'].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove('over'); }));
    drop.addEventListener('drop', (e) => handleFile(e.dataTransfer && e.dataTransfer.files[0]));
    document.getElementById('an-clear').addEventListener('click', () => { loaded = null; loadError = ''; mapSel = null; renderAnalyze(); renderDiagnose(); });
    // Access map: click or keyboard on a node, a link in the detail panel, or an empty spot to clear.
    const body = document.getElementById('an-body');
    body.addEventListener('click', (e) => {
      const fix = e.target.closest('[data-fi]');
      if (fix) { openFix(Number(fix.dataset.fi)); return; }
      const link = e.target.closest('[data-sel]');
      const nd = e.target.closest('.map-node');
      if (link) setMapSel(link.dataset.sel);
      else if (nd) setMapSel(nd.dataset.id === mapSel ? null : nd.dataset.id);
      else if (e.target.closest('.map-wrap')) setMapSel(null);
    });
    body.addEventListener('keydown', (e) => {
      const fr = e.target.closest && e.target.closest('tr.fix-row');
      if (fr && e.target === fr && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openFix(Number(fr.dataset.fi)); return; }
      const nd = e.target.closest && e.target.closest('.map-node');
      if (nd && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); setMapSel(nd.dataset.id === mapSel ? null : nd.dataset.id); }
      else if (e.key === 'Escape' && mapSel) setMapSel(null);
    });
  })();

  // ---------- MULTI-TENANT BLOCK (tab 4) ----------
  function renderXdrMulti() {
    const el = document.getElementById('xdrplus-multi');
    const M = T.xdrPlusMulti;
    if (!el || !M) return;
    el.innerHTML =
      `<h2>${esc(M.title)}</h2>` +
      `<p class="muted">${M.intro}</p>` +
      `<div class="callout good"><h4>${esc(M.decideTitle)}</h4><ul>${M.decide.map((s) => `<li>${s}</li>`).join('')}</ul></div>` +
      `<div class="cards">${M.cards.map((c) => `<div class="concept-card"><h4>${esc(c.title)}</h4><p>${esc(c.text)}</p><p class="card-note"><strong>${esc(M.noteLabel)}:</strong> ${esc(c.note)}</p></div>`).join('')}</div>` +
      `<h3 style="margin-top:22px">${esc(M.stepsTitle)}</h3>` +
      `<ol class="steps">${M.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>` +
      `<div class="callout warn"><h4>${esc(M.openTitle)}</h4><ul>${M.open.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div>` +
      `<p class="muted">${esc(M.note)}</p>`;
  }

  // ---------- RENDER ALL ----------
  function renderAll() {
    applyStaticI18n();
    buildSimpleTable(document.getElementById('tbl-mapping'),      T.mappingHeaders,      T.mapping);
    buildSimpleTable(document.getElementById('tbl-desc'),         T.descriptionsHeaders, T.descriptions);
    renderSources();
    buildSimpleTable(document.getElementById('tbl-playbooks'),    T.playbookHeaders,     T.playbookRoles);
    buildSimpleTable(document.getElementById('tbl-defender'),     T.defenderHeaders,     T.defenderBuiltIn);
    buildSimpleTable(document.getElementById('tbl-scope'),        T.scopeHeaders,        T.scope);
    buildSimpleTable(document.getElementById('tbl-xdrplus'),      T.xdrPlusHeaders,      T.xdrPlusRows);
    document.getElementById('path-steps').innerHTML = T.migrationPath.map((s) => `<li>${esc(s)}</li>`).join('');
    document.getElementById('xdrplus-steps').innerHTML = T.xdrPlusSteps.map((s) => `<li>${esc(s)}</li>`).join('');
    document.getElementById('xdrplus-automatic').innerHTML =
      `<h4>${esc(T.xdrPlusAutomaticTitle)}</h4><ul>` +
      T.xdrPlusAutomatic.map((s) => `<li>${s}</li>`).join('') + '</ul>';
    document.getElementById('xdrplus-still').innerHTML =
      `<h4>${esc(T.xdrPlusStillTitle)}</h4><ul>` +
      T.xdrPlusStill.map((s) => `<li>${s}</li>`).join('') + '</ul>';
    renderXdrMulti();
    const banner = document.getElementById('status-banner');
    if (banner) {
      banner.innerHTML = `<h4>${esc(T.statusBannerTitle)}</h4><ul>` + T.statusBanner.map((s) => `<li>${s}</li>`).join('') + '</ul>';
    }
    renderScope();
    renderCatalog();
    renderAnalyze();
    renderDiagnose();
    setupTooltips();
  }

  // ---------- TOOLTIPS ----------
  let tipEl = null;
  function ensureTipEl() {
    if (tipEl) return tipEl;
    tipEl = document.createElement('div');
    tipEl.className = 'role-tooltip';
    tipEl.style.display = 'none';
    document.body.appendChild(tipEl);
    return tipEl;
  }
  function setupTooltips() {
    document.querySelectorAll('.info-icon').forEach((el) => {
      el.addEventListener('mouseenter', showTip);
      el.addEventListener('mouseleave', hideTip);
      el.addEventListener('focus', showTip);
      el.addEventListener('blur', hideTip);
    });
  }
  function showTip(e) {
    const el = e.currentTarget;
    const tip = ensureTipEl();
    tip.innerHTML = `
      <div class="rt-title">${esc(el.getAttribute('data-tip-title'))}</div>
      <div class="rt-purpose">${esc(el.getAttribute('data-tip-purpose'))}</div>
      <div class="rt-notes">${esc(el.getAttribute('data-tip-notes'))}</div>
    `;
    tip.style.display = 'block';
    const rect = el.getBoundingClientRect();
    const top = window.scrollY + rect.bottom + 8;
    const left = Math.max(8, Math.min(window.innerWidth - 340, window.scrollX + rect.left));
    tip.style.top = top + 'px';
    tip.style.left = left + 'px';
  }
  function hideTip() { if (tipEl) tipEl.style.display = 'none'; }

  // ---------- PERMISSION CATALOG ----------
  let catalogFilter = 'all';
  function renderCatalog() {
    const search = document.getElementById('catalog-search');
    if (search) search.placeholder = T.catalogSearchPlaceholder;

    // Role filter pills
    const filters = document.getElementById('catalog-filters');
    const labels = T.catalogRoleLabels;
    const pills = [{ key: 'all', label: T.catalogFilterAll }]
      .concat(Object.keys(labels).map((k) => ({ key: k, label: labels[k] })));
    filters.innerHTML = pills.map((p) => `<button class="pill ${p.key === catalogFilter ? 'active' : ''}" data-filter="${p.key}">${esc(p.label)}</button>`).join('');
    filters.querySelectorAll('.pill').forEach((b) => b.addEventListener('click', () => {
      catalogFilter = b.dataset.filter; renderCatalog();
    }));

    // Legend
    document.getElementById('catalog-legend').innerHTML = Object.keys(labels)
      .map((k) => `<span class="role-chip role-${k}">${esc(labels[k])}</span>`).join('');

    // Body
    const q = (search ? search.value : '').toLowerCase().trim();
    const body = document.getElementById('catalog-body');
    let any = false;
    body.innerHTML = T.catalogCategories.map((cat) => {
      const items = cat.permissions.filter((p) => {
        const matchesQuery = !q || p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q);
        const matchesFilter = catalogFilter === 'all' || p.roles.includes(catalogFilter);
        return matchesQuery && matchesFilter;
      });
      if (!items.length) return '';
      any = true;
      return `
        <section class="catalog-cat">
          <h3>${esc(cat.name)}</h3>
          <div class="catalog-rows">
            ${items.map((p) => `
              <div class="catalog-row">
                <div class="cr-name">${esc(p.name)}</div>
                <div class="cr-desc">${esc(p.desc)}</div>
                <div class="cr-roles">${p.roles.map((r) => `<span class="role-chip role-${r}">${esc(labels[r] || r)}</span>`).join('')}</div>
              </div>
            `).join('')}
          </div>
        </section>
      `;
    }).join('');
    if (!any) body.innerHTML = `<p class="muted">${esc(T.catalogEmpty)}</p>`;
    const src = document.getElementById('catalog-source');
    if (src) src.textContent = T.catalogSource || '';
  }
  document.getElementById('catalog-search').addEventListener('input', renderCatalog);

  // ---------- BUTTONS ----------
  // ---------- EXPORT (result of the role analysis) ----------
  document.getElementById('an-export').addEventListener('click', exportAnalysis);
  async function exportAnalysis() {
    if (!loaded) return;
    if (typeof ExcelJS === 'undefined') { alert(T.excelLoading); return; }
    const { parsed, result, fileName, at } = loaded;
    const A = T.an;
    const wb = new ExcelJS.Workbook();
    wb.creator = 'URBAC Lens';
    wb.created = new Date();

    const day = at.toISOString().slice(0, 10);
    const summary = [
      [A.exportFile, fileName || ''],
      [A.exportDate, day],
      [A.sumLabels[0], parsed.roles.length],
      [A.sumLabels[1], result.counts.high],
      [A.sumLabels[2], result.counts.med],
      [A.sumLabels[3], result.counts.info],
    ];
    Object.keys(parsed.activation).forEach((k) => {
      summary.push([A.activation + ': ' + k, /^active$/i.test(parsed.activation[k]) ? A.active : A.inactive]);
    });
    summary.push([A.exportNoteLabel, A.exportNote]);
    addSheet(wb, T.sheetNames.summary, [A.exportItem, A.exportValue], summary);

    addSheet(wb, T.sheetNames.findings, A.findHeaders, result.findings.map((f) => {
      const t = A.findings[f.key];
      return [A.sevLabels[f.sev], f.role || A.general, plain(t.m, f), plain(t.f, f),
        (A.fixes[f.key] ? A.fixes[f.key].steps.map((s, n) => (n + 1) + '. ' + s).join('\n') : '')];
    }));

    addSheet(wb, T.sheetNames.matrix, [A.matrixRole].concat(X.ACTIONS.map((a) => A.actions[a].label)),
      result.matrix.map((m) => [m.role.name].concat(X.ACTIONS.map((a) => A.statusSym[m.caps[a].s]))));

    const detail = [];
    result.matrix.forEach((m) => X.ACTIONS.forEach((a) => {
      const c = m.caps[a];
      detail.push([m.role.name, A.actions[a].label, A.statusSym[c.s], plain(A.reasons[c.r] || c.r, { role: m.role.name, params: { p: c.p } })]);
    }));
    addSheet(wb, T.sheetNames.matrixDetail, [A.matrixRole, A.exportAction, A.exportVerdict, A.exportReason], detail);

    const buf = await wb.xlsx.writeBuffer();
    const blob = new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `URBAC-Lens-${lang === 'nl' ? 'Analyse' : 'Analysis'}-${lang.toUpperCase()}-${day}.xlsx`;
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
  }

  // Cells that start with = + @ would be read as formulas by Excel (text from an uploaded export).
  const safeCell = (v) => (typeof v === 'string' && /^[=+@]/.test(v) ? "'" + v : v);

  function addSheet(wb, name, headers, rows) {
    const ws = wb.addWorksheet(name);
    rows = rows.map((r) => r.map(safeCell));
    ws.addRow(headers);
    ws.getRow(1).eachCell((c) => {
      c.font = { bold: true, color: { argb: 'FFFFFFFF' }, name: 'Calibri', size: 10 };
      c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF1F4E78' } };
      c.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
      c.border = { top:{style:'thin',color:{argb:'FF9DBAD5'}}, left:{style:'thin',color:{argb:'FF9DBAD5'}}, bottom:{style:'thin',color:{argb:'FF9DBAD5'}}, right:{style:'thin',color:{argb:'FF9DBAD5'}} };
    });
    rows.forEach((r, i) => {
      const row = ws.addRow(r);
      row.height = 28;
      row.eachCell((c) => {
        c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: i % 2 === 0 ? 'FFF4F8FC' : 'FFFFFFFF' } };
        c.font = { name: 'Calibri', size: 10 };
        c.alignment = { vertical: 'top', horizontal: 'left', wrapText: true };
        c.border = { top:{style:'thin',color:{argb:'FFD6E0EA'}}, left:{style:'thin',color:{argb:'FFD6E0EA'}}, bottom:{style:'thin',color:{argb:'FFD6E0EA'}}, right:{style:'thin',color:{argb:'FFD6E0EA'}} };
      });
    });
    ws.columns.forEach((col) => {
      let max = 12;
      col.eachCell({ includeEmpty: false }, (c) => {
        const v = c.value ? String(c.value) : '';
        max = Math.max(max, Math.min(60, v.length + 2));
      });
      col.width = max;
    });
    ws.views = [{ state: 'frozen', ySplit: 1 }];
    ws.autoFilter = { from: { row: 1, column: 1 }, to: { row: 1, column: headers.length } };
  }

  // ---------- INIT ----------
  document.documentElement.lang = lang;
  renderAll();
})();
