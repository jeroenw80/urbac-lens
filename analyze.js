// URBAC role export analysis. Pure logic (no DOM) so it can be tested in Node.
// Exposes window.XdrAnalyze (browser) / module.exports (Node).
(function (root) {
  'use strict';

  // ---------- CSV parsing ----------
  function splitCsvLine(line) {
    const out = []; let cur = ''; let inQ = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (inQ) {
        if (ch === '"') { if (line[i + 1] === '"') { cur += '"'; i++; } else inQ = false; }
        else cur += ch;
      } else if (ch === '"') inQ = true;
      else if (ch === ',') { out.push(cur); cur = ''; }
      else cur += ch;
    }
    out.push(cur);
    return out.map((s) => s.trim());
  }
  const list = (s) => (s || '').split(';').map((x) => x.trim()).filter(Boolean);

  function parseExport(text) {
    text = String(text || '').replace(/^﻿/, '');
    // Records can contain line breaks inside quoted fields: glue lines until the quotes balance.
    const raw = text.split(/\r?\n/);
    const lines = [];
    for (let k = 0; k < raw.length; k++) {
      let cur = raw[k];
      while (((cur.match(/"/g) || []).length % 2) === 1 && k + 1 < raw.length) { k++; cur += ' ' + raw[k]; }
      lines.push(cur);
    }
    const hi = lines.findIndex((l) => /unique id/i.test(l) && /role name/i.test(l));
    if (hi < 0) return { error: 'noHeader', roles: [], activation: {}, sentinelActive: null };
    const byId = new Map();
    let i = hi + 1;
    for (; i < lines.length; i++) {
      const line = lines[i];
      if (!line.trim()) break;
      let f = splitCsvLine(line);
      let id, name, desc, perms, assign, groups, sources, colls;
      if (f.length >= 9) {
        // Unquoted commas in free text shift columns: anchor from the right.
        const n = f.length;
        colls = f[n - 1]; sources = f[n - 2]; groups = f[n - 3]; assign = f[n - 4]; perms = f[n - 5];
        id = f[0]; name = f[1]; desc = f.slice(2, n - 6).join(', ');
      } else continue;
      if (!id) continue;
      let r = byId.get(id);
      if (!r) {
        r = { id, name, description: desc, perms: [], permsRaw: [], assignments: [] };
        byId.set(id, r);
      }
      const p = list(perms);
      if (!r.permsRaw.length) { r.permsRaw = p; }
      p.forEach((x) => { if (!r.perms.includes(x)) r.perms.push(x); });
      if (assign || groups || sources || colls) {
        r.assignments.push({ name: assign, groups: list(groups), sources: list(sources), collections: list(colls) });
      }
    }
    const activation = {};
    for (; i < lines.length; i++) {
      if (/activation status/i.test(lines[i])) {
        for (let j = i + 1; j < lines.length; j++) {
          const l = lines[j].trim(); if (!l) continue;
          const k = l.lastIndexOf(',');
          if (k > 0) activation[l.slice(0, k).trim()] = l.slice(k + 1).trim();
        }
        break;
      }
    }
    let sentinelActive = null;
    const sk = Object.keys(activation).find((k) => /sentinel/i.test(k));
    if (sk) sentinelActive = /^active$/i.test(activation[sk]);
    return { roles: Array.from(byId.values()), activation, sentinelActive };
  }

  // ---------- permission helpers ----------
  const norm = (s) => String(s).toLowerCase().replace(/\s+/g, ' ').trim();
  // A "(Select all permissions)" entry stands for every permission in that group.
  // Group names other than "Security settings" are not confirmed in an export yet; they are matched leniently.
  const GROUPS = [
    { re: /^security operations \(select all/, perms: ['Security data basics (read)', 'Alerts (manage)', 'Response (manage)',
      'Basic live response (manage)', 'Advanced live response (manage)', 'File collection (manage)', 'Detection tuning (manage)',
      'Playbooks (manage)', 'Automation rules (manage)', 'Integrations (manage)', 'Content Hub (manage)', 'Workbooks (manage)'] },
    { re: /^security settings \(select all/, perms: ['Core security settings (manage)', 'Core security settings (read)'] },
    { re: /^authorization and settings \(select all/, perms: ['Authorization (Read and manage)', 'Authorization (manage)',
      'System settings (Read and manage)', 'Core security settings (manage)'] },
  ];
  function has(role, perm) {
    const p = norm(perm);
    if (role.perms.some((x) => norm(x) === p)) return true;
    return role.perms.some((x) => GROUPS.some((g) => g.re.test(norm(x)) && g.perms.some((q) => norm(q) === p)));
  }
  const hasAny = (role, arr) => arr.some((p) => has(role, p));
  const hasLike = (role, frag) => role.perms.some((x) => norm(x).includes(norm(frag)));
  const authManage = (r) => hasAny(r, ['Authorization (Read and manage)', 'Authorization (manage)']);
  const sentinelColl = (r) => r.assignments.some((a) => a.collections.some((c) => /sentinel/i.test(c)));
  const SENTINEL_PERMS = ['Playbooks', 'Automation rules', 'Integrations', 'Content Hub', 'Workbooks'];
  const usesSentinelPerms = (r) => SENTINEL_PERMS.some((p) => hasLike(r, p));

  // ---------- capabilities ----------
  const ACTIONS = ['viewIncidents', 'assignIncident', 'assignSentinelIncident', 'responseActions', 'liveResponse',
    'liveResponseAdv', 'huntingXdr', 'huntingSentinel', 'detectionTuning', 'automationRules', 'runPlaybook',
    'managePlaybooks', 'manageRoles', 'emailQuarantine', 'emailHunting', 'emailContent', 'vmHandling', 'fileCollection'];

  function sentinelGate(r, ctx) {
    if (ctx.sentinelActive === false) return { s: 'partial', r: 'sentinelInactive' };
    if (ctx.sentinelActive === null) return { s: 'partial', r: 'unknownActivation' };
    if (!sentinelColl(r)) return { s: 'no', r: 'noSentinelColl' };
    return null;
  }
  const need = (r, perm) => has(r, perm) ? null : { s: 'no', r: 'missingPerm', p: perm };

  function capability(r, action, ctx) {
    const ok = { s: 'yes', r: 'ok' };
    switch (action) {
      case 'viewIncidents': return need(r, 'Security data basics (read)') || ok;
      case 'huntingXdr': return need(r, 'Security data basics (read)') || ok;
      case 'assignIncident':
        return need(r, 'Security data basics (read)') || need(r, 'Alerts (manage)') || ok;
      case 'assignSentinelIncident': {
        const base = capability(r, 'assignIncident', ctx); if (base.s === 'no') return base;
        return sentinelGate(r, ctx) || ok;
      }
      case 'responseActions': return need(r, 'Response (manage)') || ok;
      case 'liveResponse':
        return (hasAny(r, ['Basic live response (manage)', 'Advanced live response (manage)']) ? ok : { s: 'no', r: 'missingPerm', p: 'Basic live response (manage)' });
      case 'liveResponseAdv': return need(r, 'Advanced live response (manage)') || ok;
      case 'huntingSentinel':
        return need(r, 'Security data basics (read)') || sentinelGate(r, ctx) || ok;
      case 'detectionTuning': return need(r, 'Detection tuning (manage)') || ok;
      case 'automationRules':
        return need(r, 'Automation rules (manage)') || sentinelGate(r, ctx) || ok;
      case 'managePlaybooks':
        return need(r, 'Playbooks (manage)') || sentinelGate(r, ctx) || { s: 'partial', r: 'logicAppAzure' };
      case 'runPlaybook':
        return has(r, 'Playbooks (manage)') ? { s: 'partial', r: 'playbookAzure' } : { s: 'partial', r: 'playbookNoPerm' };
      case 'emailQuarantine': return need(r, 'Security data basics (read)') || need(r, 'Email & collaboration quarantine (manage)') || ok;
      case 'emailHunting': return need(r, 'Security data basics (read)') || need(r, 'Email & collaboration metadata (read)') || ok;
      case 'emailContent':
        return need(r, 'Security data basics (read)') || need(r, 'Email & collaboration metadata (read)') ||
          (hasLike(r, 'collaboration content') ? ok : { s: 'no', r: 'missingPerm', p: 'Email & collaboration content (read)' });
      case 'vmHandling':
        return need(r, 'Vulnerability management (read)') ||
          (hasAny(r, ['Exception handling (manage)', 'Remediation handling (manage)']) ? ok : { s: 'no', r: 'missingPerm', p: 'Exception handling (manage) / Remediation handling (manage)' });
      case 'fileCollection': return need(r, 'File collection (manage)') || ok;
      case 'manageRoles': return authManage(r) ? ok : { s: 'no', r: 'missingPerm', p: 'Authorization (Read and manage)' };
      default: return { s: 'no', r: 'missingPerm', p: action };
    }
  }

  // ---------- findings ----------
  function analyze(parsed) {
    const ctx = { sentinelActive: parsed.sentinelActive };
    const roles = parsed.roles;
    const F = [];
    const add = (sev, key, role, params) => F.push({ sev, key, role: role ? role.name : '', params: params || {} });

    const anySentinelRef = roles.some((r) => sentinelColl(r) || usesSentinelPerms(r));
    if (parsed.sentinelActive === false) {
      add(anySentinelRef ? 'high' : 'info', 'sentinelInactive', null, {
        n: roles.filter((r) => sentinelColl(r) || usesSentinelPerms(r)).length, total: roles.length,
        roles: roles.filter(usesSentinelPerms).map((r) => r.name).join(', ') });
    }
    if (parsed.sentinelActive === null) add('info', 'activationUnknown', null);
    const anyColl = roles.some(sentinelColl);

    roles.forEach((r) => {
      if (!has(r, 'Security data basics (read)')) add('med', 'noDataBasics', r);
      const onlyRead = !r.perms.some((p) => /\(manage\)|read and manage|select all|execute|approve/i.test(p));
      if (has(r, 'Security data basics (read)') && !has(r, 'Alerts (manage)') && !onlyRead &&
          hasAny(r, ['Response (manage)', 'Basic live response (manage)', 'Playbooks (manage)']))
        add('med', 'noAlertsManage', r);
      if (authManage(r)) add(/analyst|reader|viewer|vendor|cti|\bvm\b|\bdet/i.test(r.name) ? 'high' : 'med', 'authManage', r);
      if (hasAny(r, ['Security settings (Select all permissions)', 'Core security settings (manage)', 'System settings (Read and manage)']))
        add('med', 'settingsManage', r);
      if (has(r, 'Advanced live response (manage)')) add('info', 'advLive', r);
      if (/reader|viewer|lezer|read-?only/i.test(r.name) && r.perms.some((p) => /\(manage\)|read and manage|select all|execute|approve/i.test(p)))
        add('high', 'readerWithManage', r);
      if (hasLike(r, 'collaboration content: all emails')) add('info', 'emailContent', r);
      const who = r.name + ' ' + r.assignments.map((x) => x.name + ' ' + x.groups.join(' ')).join(' ');
      if (/\b(automation|service|svc|bot|connector|integration|api)\b/i.test(who)) add('med', 'serviceAccount', r);
      if (/\b(vendor|vendors|external|extern\w*|leverancier\w*|supplier|mssp|partner)\b/i.test(r.name + ' ' + (r.description || ''))) add('info', 'vendorExternal', r);
      if (has(r, 'Execute hard actions')) add('info', 'execHard', r);
      if (!sentinelColl(r) && (anyColl || parsed.sentinelActive === true) &&
          (has(r, 'Alerts (manage)') || usesSentinelPerms(r)))
        add('med', 'noSentinelColl', r);
      if (!r.assignments.length) add('info', 'noAssignment', r);
      const priv = authManage(r) || has(r, 'Advanced live response (manage)') || has(r, 'Execute hard actions') ||
        hasAny(r, ['Security settings (Select all permissions)', 'Core security settings (manage)']);
      if (priv) {
        const g = [].concat(...r.assignments.map((a) => a.groups));
        if (g.length && g.every((x) => !/pim/i.test(x))) add('info', 'noPim', r, { groups: g.join('; ') });
      }
    });
    const allS = roles.filter((r) => r.assignments.some((x) => x.sources.some((s) => /^all data sources$/i.test(s))));
    if (allS.length) add('info', 'allSources', null, { n: allS.length, total: roles.length, roles: allS.map((r) => r.name).join(', ') });
    const dup = roles.filter((r) => new Set(r.permsRaw).size !== r.permsRaw.length);
    if (dup.length) add('info', 'duplicates', null, { n: dup.length });
    if (roles.some((r) => hasLike(r, 'Playbooks'))) add('info', 'playbookOperator', null);

    const order = { high: 0, med: 1, info: 2 };
    F.sort((a, b) => order[a.sev] - order[b.sev]);

    const matrix = roles.map((r) => ({
      role: r,
      caps: ACTIONS.reduce((o, a) => { o[a] = capability(r, a, ctx); return o; }, {}),
    }));
    const counts = { high: 0, med: 0, info: 0 };
    F.forEach((f) => counts[f.sev]++);
    return { findings: F, matrix, counts, ctx };
  }

  // ---------- access map: who gets access to what, through which role ----------
  // One assignment ties user groups to a role and to the data sources / Sentinel workspaces it applies to.
  function buildAccess(parsed) {
    const roles = parsed.roles.map((r, i) => ({ id: 'r' + i, name: r.name, idx: i }));
    const groups = [], sources = [], asg = [];
    const gMap = new Map(), sMap = new Map();
    const grp = (n) => {
      if (!gMap.has(n)) { const o = { id: 'g' + groups.length, name: n }; gMap.set(n, o); groups.push(o); }
      return gMap.get(n).id;
    };
    const src = (kind, n) => {
      const k = kind + '|' + n;
      if (!sMap.has(k)) {
        const o = { id: kind + sources.length, name: n, kind: kind === 'c' ? 'coll' : 'source' };
        sMap.set(k, o); sources.push(o);
      }
      return sMap.get(k).id;
    };
    parsed.roles.forEach((r, ri) => r.assignments.forEach((a) => {
      asg.push({
        id: asg.length, role: 'r' + ri, name: a.name, raw: a,
        groups: a.groups.map(grp),
        items: a.sources.map((n) => src('s', n)).concat(a.collections.map((n) => src('c', n))),
      });
    }));
    // Order groups and sources by the mean position of the roles they touch: fewer crossing lines.
    const order = (list, key) => {
      const sum = new Map(), cnt = new Map();
      asg.forEach((a) => a[key].forEach((id) => {
        sum.set(id, (sum.get(id) || 0) + Number(a.role.slice(1)));
        cnt.set(id, (cnt.get(id) || 0) + 1);
      }));
      const first = new Map(list.map((n, i) => [n.id, i]));
      list.sort((x, y) => {
        const bx = cnt.has(x.id) ? sum.get(x.id) / cnt.get(x.id) : 1e9;
        const by = cnt.has(y.id) ? sum.get(y.id) / cnt.get(y.id) : 1e9;
        return bx - by || first.get(x.id) - first.get(y.id);
      });
    };
    order(groups, 'groups'); order(sources, 'items');
    const edges = new Map();
    const addEdge = (from, to, aid) => {
      const k = from + '>' + to;
      if (!edges.has(k)) edges.set(k, { from, to, asg: [] });
      edges.get(k).asg.push(aid);
    };
    asg.forEach((a) => { a.groups.forEach((g) => addEdge(g, a.role, a.id)); a.items.forEach((s) => addEdge(a.role, s, a.id)); });
    return { groups, roles, sources, assignments: asg, edges: Array.from(edges.values()) };
  }

  // What a group can do: permissions are additive over all roles it holds, limited to the group's own assignments.
  function groupCaps(parsed, access, groupId) {
    const perms = [], assignments = [];
    access.assignments.filter((a) => a.groups.includes(groupId)).forEach((a) => {
      parsed.roles[Number(a.role.slice(1))].perms.forEach((p) => { if (!perms.includes(p)) perms.push(p); });
      assignments.push(a.raw);
    });
    const merged = { name: '', perms, permsRaw: perms, assignments };
    const ctx = { sentinelActive: parsed.sentinelActive };
    return ACTIONS.reduce((o, act) => { o[act] = capability(merged, act, ctx); return o; }, {});
  }

  const api = { parseExport, analyze, capability, ACTIONS, buildAccess, groupCaps };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.XdrAnalyze = api;
})(typeof window !== 'undefined' ? window : globalThis);
