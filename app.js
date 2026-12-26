(function () {
  'use strict';

  var state = {
    trials: [],
    defs: [],
    outcomes: [],
    filters: { q: '', trial: 'all', endpoint: 'all', subgroup: 'all', claim: 'all' },
    activeView: 'map',
    docsLoaded: false,
    docsLoading: false,
    gapsMd: '',
    ledgerMd: ''
  };

  var TRIAL_SLUG = { 'PERSEUS': 'perseus', 'GMMG-HD7': 'hd7', 'GMMG-CONCEPT': 'concept', 'MUKnine OPTIMUM': 'muknine', 'EMN24 IsKia': 'iskia', 'CEPHEUS': 'cepheus' };
  var TRIAL_ORDER = { 'PERSEUS': 0, 'GMMG-HD7': 1, 'GMMG-CONCEPT': 2, 'MUKnine OPTIMUM': 3, 'EMN24 IsKia': 4, 'CEPHEUS': 5 };

  var ENDPOINT_LABEL = {
    PFS: 'Progression-free survival (PFS)',
    PFS2: 'Progression-free survival 2 (PFS2)',
    OS: 'Overall survival (OS)',
    ORR: 'Overall response rate (ORR)',
    CR_or_better: 'Complete response or better (CR+)',
    CR_plus_MRD_negative: 'CR plus MRD negativity',
    MRD_negative: 'MRD negativity',
    MRD_negative_any_time: 'MRD negativity (any time)',
    sustained_MRD_negative_12m: 'Sustained MRD negativity (≥12 months)',
    grade_3_4_neutropenia: 'Grade 3/4 neutropenia',
    grade_3_4_thrombocytopenia: 'Grade 3/4 thrombocytopenia',
    grade_3_4_infection: 'Grade 3/4 infection',
    serious_AE: 'Serious adverse events',
    safety_composite: 'Safety composite',
    treatment_discontinuation_AE: 'Treatment discontinuation due to AE',
    response_composite: 'Response composite',
    survival_benefit: 'Survival benefit (subgroup consistency)'
  };

  var CLAIM_LABEL = {
    treatment_effect_randomized: 'Randomized treatment effect (overall)',
    treatment_effect_subgroup: 'Randomized subgroup analysis',
    prognostic_association: 'Prognostic association',
    descriptive: 'Descriptive',
    externally_controlled_comparison: 'Externally controlled comparison (not randomized)',
    externally_controlled_subgroup: 'Subgroup analysis (external control)'
  };

  var SUBGROUP_LABEL = {
    overall: 'Overall population',
    cgs_high_risk: 'CGS high-risk',
    cgs_standard_risk: 'CGS standard-risk',
    modified_high_risk: 'Modified IMS/IMWG high-risk (not full CGS)',
    high_risk: 'High-risk subgroup (trial definition)',
    ultra_high_risk: 'Ultra-high-risk (≥2 aberrations)',
    high_risk_feature: 'Single high-risk feature',
    cohort_TE: 'Transplant-eligible cohort',
    cohort_TNE: 'Transplant-ineligible cohort',
    sustained_mrd_negative: 'Sustained MRD negativity'
  };

  var DIRECTION_LABEL = {
    favors_experimental: 'Favors experimental arm (within trial)',
    no_significant_difference: 'No significant difference',
    not_demonstrated: 'Benefit not demonstrated',
    not_estimable: 'Not estimable',
    descriptive_only: 'Descriptive only'
  };

  var SUBGROUP_ORDER = ['overall', 'cgs_high_risk', 'cgs_standard_risk', 'modified_high_risk', 'high_risk', 'ultra_high_risk', 'high_risk_feature', 'cohort_TE', 'cohort_TNE', 'sustained_mrd_negative'];

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function fmtNum(value) {
    if (value == null || value === '') return '';
    var n = Number(value);
    if (Number.isNaN(n)) return String(value);
    if (Number.isInteger(n)) return String(n);
    return String(Math.round(n * 100) / 100);
  }

  function pText(p) {
    var s = String(p).trim();
    if (s.charAt(0) === '<') return 'P < ' + s.slice(1).trim();
    if (s.charAt(0) === '=') return 'P = ' + s.slice(1).trim();
    return 'P ' + s;
  }

  function slugFor(trialId) {
    return TRIAL_SLUG[trialId] || 'other';
  }

  function trialRank(trialId) {
    return Object.prototype.hasOwnProperty.call(TRIAL_ORDER, trialId) ? TRIAL_ORDER[trialId] : 99;
  }

  function effectSummary(o) {
    var m = o.effect_measure;
    if (!m) return '';
    var out = '';
    if (m.value != null) {
      out = (m.measure || 'Effect') + ' ' + fmtNum(m.value);
      if (m.ci_low != null && m.ci_high != null) {
        out += ' (95% CI ' + fmtNum(m.ci_low) + '–' + fmtNum(m.ci_high) + ')';
      }
      if (m.p) out += ', ' + pText(m.p);
    } else if (m.p) {
      out = pText(m.p);
    } else if (m.measure) {
      out = String(m.measure);
    }
    return out;
  }

  function groupsHTML(o) {
    var gs = Array.isArray(o.groups) ? o.groups : [];
    var hasBars = gs.some(function (g) { return g.value_pct != null || g.numerator != null; });
    if (!hasBars) return '';
    var vals = gs.map(function (g) {
      var val = null;
      var text = '';
      if (g.value_pct != null) {
        val = Number(g.value_pct);
        text = fmtNum(val) + '%';
        if (g.numerator != null && g.n != null) {
          text = g.numerator + '/' + g.n + ' (' + fmtNum(val) + '%)';
        }
      } else if (g.numerator != null) {
        text = g.n != null ? (g.numerator + '/' + g.n) : String(g.numerator);
        if (g.n != null && Number(g.n) > 0) val = (Number(g.numerator) / Number(g.n)) * 100;
      }
      return { label: g.label || g.id || '', text: text, val: val };
    });
    var max = 0;
    vals.forEach(function (v) { if (v.val != null && v.val > max) max = v.val; });
    var html = '<div class="bars">';
    vals.forEach(function (v) {
      if (!v.text) return;
      var width = v.val != null && max > 0 ? Math.max(2, Math.min(100, (v.val / max) * 100)) : 0;
      html += '<div class="bar-row">' +
        '<div class="bar-label"><span>' + esc(v.label) + '</span><span class="bar-val">' + esc(v.text) + '</span></div>' +
        (width ? '<div class="bar-track"><div class="bar-fill" style="width:' + width.toFixed(1) + '%"></div></div>' : '') +
        '</div>';
    });
    html += '</div>';
    return html;
  }

  function reviewBadge(o) {
    var reviewed = o.review_status === 'reviewed';
    return '<span class="review-badge ' + (reviewed ? 'reviewed' : 'pending') + '">' +
      (reviewed ? '✓ reviewed' : '● pending review') + '</span>';
  }

  function outcomeCard(o) {
    var slug = slugFor(o.trial_id);
    var effect = effectSummary(o);
    var endpoint = ENDPOINT_LABEL[o.endpoint] || o.endpoint;
    var claim = CLAIM_LABEL[o.claim_type] || o.claim_type;
    var subgroup = o.subgroup && o.subgroup.label ? o.subgroup.label : '';
    var html = '<article class="card outcome-card">';
    html += '<div class="card-top">' +
      '<span class="chip trial-' + slug + '">' + esc(o.trial_id) + '</span>' +
      '<span class="card-id">' + esc(o.outcome_id) + '</span>' +
      '<span class="chip chip-tier">Tier ' + esc(o.evidence_tier) + ' · ' + esc(String(o.evidence_class || '').replace(/_/g, ' ')) + '</span>' +
      '</div>';
    html += '<h3>' + esc(endpoint) + '</h3>';
    if (subgroup) html += '<p class="subgroup-line">' + esc(subgroup) + '</p>';
    if (effect) html += '<div class="effect-line">' + esc(effect) + '</div>';
    html += groupsHTML(o);
    html += '<div class="meta-row"><span class="chip claim-chip">' + esc(claim) + '</span>' + reviewBadge(o) + '</div>';
    html += '<details class="source-details"><summary>Source quote &amp; caveats</summary>';
    if (o.verbatim_quote) {
      html += '<blockquote>“' + esc(o.verbatim_quote) + '”</blockquote>';
      if (o.locator) html += '<p class="locator">' + esc(o.locator) + '</p>';
    } else {
      html += '<p class="muted">No quote in source.</p>';
    }
    if (o.notes) html += '<p class="notes">' + esc(o.notes) + '</p>';
    html += '<p class="detail-line"><strong>Snapshot:</strong> ' + esc(o.snapshot_id || '');
    if (o.timepoint_context) html += ' · <strong>Context:</strong> ' + esc(o.timepoint_context);
    html += '</p>';
    html += '</details></article>';
    return html;
  }

  function trialCard(trial) {
    var slug = slugFor(trial.trial_id);
    var trialOut = state.outcomes.filter(function (o) { return o.trial_id === trial.trial_id; });
    var pending = trialOut.filter(function (o) { return o.review_status !== 'reviewed'; }).length;
    var sources = Array.isArray(trial.sources) ? trial.sources : [];
    var headline = trialOut.find(function (o) {
      return o.subgroup && o.subgroup.type === 'overall' && o.endpoint === 'PFS' && o.effect_measure && o.effect_measure.value != null;
    });
    if (!headline) {
      headline = trialOut.find(function (o) {
        return o.endpoint === 'PFS' && o.effect_measure && o.effect_measure.value != null;
      });
    }
    var headlineLabel = headline && headline.subgroup && headline.subgroup.type === 'overall' ? 'Overall PFS' : 'PFS';
    var mrd = trialOut.find(function (o) {
      return o.subgroup && o.subgroup.type === 'overall' && o.endpoint === 'MRD_negative' &&
        o.groups && o.groups.some(function (g) { return g.value_pct != null; });
    });
    var html = '<article class="card trial-card">';
    html += '<div class="card-top"><span class="chip trial-' + slug + '">' + esc(trial.trial_id) + '</span>' +
      '<span class="card-id">' + esc(trial.nct_id || '') + '</span></div>';
    html += '<h3>' + esc(trial.trial_id) + '</h3>';
    html += '<p class="trial-design">' + esc(trial.design || '') + '</p>';
    html += '<dl class="trial-facts">' +
      '<div><dt>Phase</dt><dd>' + esc(String(trial.phase || '').replace('PHASE', 'Phase ')) + '</dd></div>' +
      '<div><dt>Population</dt><dd>' + esc(trial.setting || '') + '</dd></div>' +
      '<div><dt>Enrollment</dt><dd>' + esc(trial.registry_enrollment || '—') + '</dd></div>' +
      '<div><dt>Seed rows</dt><dd>' + trialOut.length + ' · ' + pending + ' pending</dd></div>' +
      '</dl>';
    if (headline) {
      html += '<div class="trial-headline"><span>' + esc(headlineLabel) + '</span>' + esc(effectSummary(headline)) + '</div>';
    }
    if (mrd) {
      var parts = mrd.groups.filter(function (g) { return g.value_pct != null; }).map(function (g) {
        return fmtNum(g.value_pct) + '%';
      });
      html += '<div class="trial-headline"><span>Overall MRD negativity</span>' + esc(parts.join(' vs ')) + '</div>';
    }
    html += '<p class="muted small">Sources: ' + (sources.length ? esc(sources.map(function (s) { return String(s.type || '').replace(/_/g, ' '); }).join(' · ')) : '—') + '</p>';
    html += '</article>';
    return html;
  }

  function renderMap() {
    var el = document.getElementById('view-map');
    if (!el) return;
    var pending = state.outcomes.filter(function (o) { return o.review_status !== 'reviewed'; }).length;
    var cgsRows = state.outcomes.filter(function (o) { return o.subgroup && ['cgs_high_risk', 'cgs_standard_risk', 'modified_high_risk', 'high_risk', 'ultra_high_risk', 'high_risk_feature'].indexOf(o.subgroup.type) !== -1; }).length;
    var focus = state.outcomes.filter(function (o) {
      return o.subgroup && ['cgs_high_risk', 'cgs_standard_risk', 'modified_high_risk', 'high_risk', 'ultra_high_risk', 'high_risk_feature'].indexOf(o.subgroup.type) !== -1;
    });

    var html = '<div class="stat-grid">' +
      '<div class="stat"><div class="stat-n">' + state.trials.length + '</div><div class="stat-l">trials curated</div></div>' +
      '<div class="stat"><div class="stat-n">' + state.outcomes.length + '</div><div class="stat-l">outcome rows</div></div>' +
      '<div class="stat"><div class="stat-n">' + cgsRows + '</div><div class="stat-l">high-risk / CGS rows</div></div>' +
      '<div class="stat"><div class="stat-n">' + pending + '</div><div class="stat-l">pending clinical review</div></div>' +
      '</div>';

    html += '<div class="callout">' +
      '<p><strong>What this is.</strong> A provenance-first map of what modern first-line trials report for high-risk newly diagnosed multiple myeloma. Every row is <strong>Tier B — observed aggregate</strong>: no individual-patient data, no reconstructed curves, no modelled estimates.</p>' +
      '<p><strong>Read it carefully.</strong> High-risk definitions differ across trials, and only one report (a post-hoc ASCO 2026 abstract of PERSEUS, 434/709 patients NGS-evaluable) assigns patients to the 2025 IMS–IMWG CGS. Cross-trial comparisons are invalid, and no row has been clinically or statistically reviewed yet.</p>' +
      '</div>';

    html += '<div class="section-head"><h2>Trials in the seed</h2><span class="aside">' + state.trials.length + ' trials · click a row in the explorer for its quote</span></div>';
    html += '<div class="grid trial-grid">' + state.trials.map(trialCard).join('') + '</div>';

    html += '<div class="section-head"><h2>High-risk evidence at a glance</h2><span class="aside">' + focus.length + ' rows touching high-risk status</span></div>';
    if (!focus.length) {
      html += '<div class="empty-state">No high-risk rows loaded.</div>';
    } else {
      html += '<div class="grid focus-grid">';
      focus.forEach(function (o) {
        var eff = effectSummary(o) || (DIRECTION_LABEL[o.direction] || '');
        var sub = o.subgroup && o.subgroup.label ? o.subgroup.label : '';
        html += '<article class="focus-item">' +
          '<div class="card-top"><span class="chip trial-' + slugFor(o.trial_id) + '">' + esc(o.trial_id) + '</span>' +
          '<span class="card-id">' + esc(o.outcome_id) + '</span></div>' +
          '<div class="focus-title">' + esc((ENDPOINT_LABEL[o.endpoint] || o.endpoint) + ' — ' + sub) + '</div>' +
          '<div class="focus-effect">' + esc(eff) + '</div>' +
          '<button type="button" class="btn-link" data-jump="' + esc(o.outcome_id) + '">Open row in explorer →</button>' +
          '</article>';
      });
      html += '</div>';
    }

    html += '<p class="muted small">Not medical advice. Research use only. Full quotes, locators and caveats are in the Outcome explorer; gaps and the claims ledger are in their own tab.</p>';
    el.innerHTML = html;

    el.querySelectorAll('[data-jump]').forEach(function (btn) {
      btn.addEventListener('click', function () { applyJump(btn.getAttribute('data-jump')); });
    });
  }

  function populateSelect(id, options) {
    var el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = options.map(function (opt) {
      return '<option value="' + esc(opt.value) + '">' + esc(opt.label) + '</option>';
    }).join('');
  }

  function populateFilters() {
    populateSelect('f-trial', [{ value: 'all', label: 'All trials' }].concat(
      state.trials.map(function (t) { return { value: t.trial_id, label: t.trial_id }; })
    ));

    var endpoints = [];
    state.outcomes.forEach(function (o) { if (endpoints.indexOf(o.endpoint) === -1) endpoints.push(o.endpoint); });
    endpoints.sort(function (a, b) {
      return (ENDPOINT_LABEL[a] || a).localeCompare(ENDPOINT_LABEL[b] || b);
    });
    populateSelect('f-endpoint', [{ value: 'all', label: 'All endpoints' }].concat(
      endpoints.map(function (e) { return { value: e, label: ENDPOINT_LABEL[e] || e }; })
    ));

    var subs = [];
    state.outcomes.forEach(function (o) {
      var t = o.subgroup && o.subgroup.type;
      if (t && subs.indexOf(t) === -1) subs.push(t);
    });
    subs.sort(function (a, b) {
      var ia = SUBGROUP_ORDER.indexOf(a); var ib = SUBGROUP_ORDER.indexOf(b);
      if (ia === -1) ia = 99; if (ib === -1) ib = 99;
      return ia - ib || String(a).localeCompare(String(b));
    });
    populateSelect('f-subgroup', [{ value: 'all', label: 'All subgroups' }].concat(
      subs.map(function (s) { return { value: s, label: SUBGROUP_LABEL[s] || s }; })
    ));

    var claims = [];
    state.outcomes.forEach(function (o) { if (claims.indexOf(o.claim_type) === -1) claims.push(o.claim_type); });
    populateSelect('f-claim', [{ value: 'all', label: 'All claim types' }].concat(
      claims.map(function (c) { return { value: c, label: CLAIM_LABEL[c] || c }; })
    ));
  }

  function filteredOutcomes() {
    var f = state.filters;
    var q = f.q.trim().toLowerCase();
    return state.outcomes.filter(function (o) {
      if (f.trial !== 'all' && o.trial_id !== f.trial) return false;
      if (f.endpoint !== 'all' && o.endpoint !== f.endpoint) return false;
      if (f.subgroup !== 'all' && (!o.subgroup || o.subgroup.type !== f.subgroup)) return false;
      if (f.claim !== 'all' && o.claim_type !== f.claim) return false;
      if (q) {
        var hay = [o.outcome_id, o.trial_id, o.endpoint, o.subgroup && o.subgroup.label, o.claim_type, o.verbatim_quote, o.notes].join(' ').toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
  }

  function renderExplorer() {
    var list = document.getElementById('outcome-list');
    var count = document.getElementById('result-count');
    if (!list) return;
    var rows = filteredOutcomes();
    if (count) count.textContent = 'Showing ' + rows.length + ' of ' + state.outcomes.length + ' outcome rows';
    if (!rows.length) {
      list.innerHTML = '<div class="empty-state">No rows match these filters. This is where missing evidence is supposed to become visible — try Reset, or check the Gaps &amp; ledger tab.</div>';
      return;
    }
    list.innerHTML = rows.map(outcomeCard).join('');
  }

  function applyJump(id) {
    state.filters = { q: id, trial: 'all', endpoint: 'all', subgroup: 'all', claim: 'all' };
    ['f-search', 'f-trial', 'f-endpoint', 'f-subgroup', 'f-claim'].forEach(function (fid) {
      var el = document.getElementById(fid);
      if (!el) return;
      el.value = fid === 'f-search' ? id : 'all';
    });
    setView('explorer');
  }

  function flagsTable(flags) {
    if (!flags) return '';
    var keys = Object.keys(flags).filter(function (k) { return flags[k] !== null && flags[k] !== undefined; });
    if (!keys.length) return '';
    var rows = keys.map(function (k) {
      var v = flags[k];
      var val;
      if (Array.isArray(v)) val = v.join(', ');
      else if (v === true) val = 'yes';
      else if (v === false) val = 'no';
      else val = String(v);
      return '<tr><th>' + esc(k.replace(/_/g, ' ')) + '</th><td>' + esc(val) + '</td></tr>';
    }).join('');
    return '<table class="flags-table"><tbody>' + rows + '</tbody></table>';
  }

  function renderDefs() {
    var el = document.getElementById('defs-list');
    if (!el) return;
    if (!state.defs.length) {
      el.innerHTML = '<div class="empty-state">No definitions loaded.</div>';
      return;
    }
    el.innerHTML = state.defs.map(function (d) {
      var html = '<article class="card def-card">';
      html += '<div class="card-top"><span class="chip trial-' + slugFor(d.trial_id) + '">' + esc(d.trial_id) + '</span>' +
        '<span class="card-id">' + esc(d.def_id) + '</span>' +
        '<span class="chip chip-tier">' + esc(d.definition_status || '') + '</span></div>';
      html += '<h3>' + esc(d.trial_id) + ' — high-risk definition</h3>';
      if (d.verbatim_definition) {
        html += '<blockquote>“' + esc(d.verbatim_definition) + '”</blockquote>';
        if (d.locator) html += '<p class="locator">' + esc(d.locator) + '</p>';
      } else {
        html += '<p class="muted">Definition not retrieved.</p>';
      }
      if (d.cgs_criteria_as_reported) {
        html += '<h4>CGS criteria as reported</h4><blockquote>“' + esc(d.cgs_criteria_as_reported.verbatim_definition || '') + '”</blockquote>';
        if (d.cgs_criteria_as_reported.locator) html += '<p class="locator">' + esc(d.cgs_criteria_as_reported.locator) + '</p>';
        if (d.cgs_criteria_as_reported.note) html += '<p class="notes">' + esc(d.cgs_criteria_as_reported.note) + '</p>';
      }
      if (d.table_criteria) {
        html += '<h4>Criteria table</h4><blockquote>“' + esc(d.table_criteria.verbatim_definition || '') + '”</blockquote>';
        if (d.table_criteria.footnotes) html += '<p class="notes">' + esc(d.table_criteria.footnotes) + '</p>';
        if (d.table_criteria.locator) html += '<p class="locator">' + esc(d.table_criteria.locator) + '</p>';
      }
      if (d.additional_definition_quote) {
        html += '<h4>Additional definition quote</h4><blockquote>“' + esc(d.additional_definition_quote.verbatim_definition || '') + '”</blockquote>';
        if (d.additional_definition_quote.locator) html += '<p class="locator">' + esc(d.additional_definition_quote.locator) + '</p>';
      }
      if (d.structured_flags) {
        html += '<h4>Structured flags</h4>' + flagsTable(d.structured_flags);
      }
      if (d.baseline_counts && d.baseline_counts.quote) {
        html += '<h4>Baseline counts</h4><blockquote>“' + esc(d.baseline_counts.quote) + '”</blockquote>';
        if (d.baseline_counts.locator) html += '<p class="locator">' + esc(d.baseline_counts.locator) + '</p>';
      }
      if (d.cgs_mapping) {
        var cm = d.cgs_mapping;
        var extra = cm.missing_information || cm.note || '';
        html += '<p class="detail-line"><strong>CGS mapping:</strong> ' + esc(String(cm.status || '').replace(/_/g, ' ')) +
          (extra ? ' — ' + esc(extra) : '') + '</p>';
      }
      if (d.notes) html += '<p class="notes">' + esc(d.notes) + '</p>';
      html += '</article>';
      return html;
    }).join('');
  }

  function inlineMd(s) {
    return esc(s)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code>$1</code>');
  }

  function mdLite(md) {
    var lines = String(md || '').replace(/\r/g, '').split('\n');
    var html = '';
    var para = [];
    var inList = false;
    var inTable = false;

    function flushPara() {
      if (para.length) { html += '<p>' + para.join(' ') + '</p>'; para = []; }
    }
    function closeList() {
      if (inList) { html += '</ul>'; inList = false; }
    }
    function closeTable() {
      if (inTable) { html += '</tbody></table>'; inTable = false; }
    }

    for (var i = 0; i < lines.length; i++) {
      var raw = lines[i];
      var t = raw.trim();
      if (!t) { flushPara(); closeList(); closeTable(); continue; }
      if (t.indexOf('### ') === 0) {
        flushPara(); closeList(); closeTable();
        html += '<h4>' + inlineMd(t.slice(4)) + '</h4>'; continue;
      }
      if (t.indexOf('## ') === 0) {
        flushPara(); closeList(); closeTable();
        html += '<h3>' + inlineMd(t.slice(3)) + '</h3>'; continue;
      }
      if (t.indexOf('# ') === 0) {
        flushPara(); closeList(); closeTable();
        html += '<h2>' + inlineMd(t.slice(2)) + '</h2>'; continue;
      }
      if (t.charAt(0) === '|') {
        flushPara(); closeList();
        if (/^\|[\s\-:|]+\|?$/.test(t)) continue;
        var stripped = t.replace(/^\|/, '').replace(/\|$/, '');
        var cells = stripped.split('|').map(function (c) { return c.trim(); });
        if (!inTable) {
          html += '<table class="md-table"><thead><tr>' + cells.map(function (c) { return '<th>' + inlineMd(c) + '</th>'; }).join('') + '</tr></thead><tbody>';
          inTable = true;
        } else {
          html += '<tr>' + cells.map(function (c) { return '<td>' + inlineMd(c) + '</td>'; }).join('') + '</tr>';
        }
        continue;
      }
      if (t.indexOf('- ') === 0) {
        flushPara(); closeTable();
        if (!inList) { html += '<ul>'; inList = true; }
        html += '<li>' + inlineMd(t.slice(2)) + '</li>';
        continue;
      }
      closeList(); closeTable();
      para.push(inlineMd(t));
    }
    flushPara(); closeList(); closeTable();
    return html;
  }

  function renderDocs() {
    var gaps = document.getElementById('gaps-rendered');
    var ledger = document.getElementById('ledger-rendered');
    var loading = document.getElementById('docs-loading');
    if (!gaps || !ledger) return;
    if (state.gapsMd) gaps.innerHTML = mdLite(state.gapsMd);
    if (state.ledgerMd) ledger.innerHTML = mdLite(state.ledgerMd);
    if (loading) loading.hidden = true;
  }

  function ensureDocs() {
    if (state.docsLoaded || state.docsLoading) return;
    state.docsLoading = true;
    Promise.all([
      fetch('./data/evidence_gaps.md').then(function (r) { if (!r.ok) throw new Error('evidence_gaps.md (' + r.status + ')'); return r.text(); }),
      fetch('./data/discrepancies.md').then(function (r) { if (!r.ok) throw new Error('discrepancies.md (' + r.status + ')'); return r.text(); })
    ]).then(function (texts) {
      state.gapsMd = texts[0];
      state.ledgerMd = texts[1];
      state.docsLoaded = true;
      state.docsLoading = false;
      renderDocs();
    }).catch(function (err) {
      state.docsLoading = false;
      var loading = document.getElementById('docs-loading');
      if (loading) loading.textContent = 'Could not load the documents: ' + err.message;
    });
  }

  function setView(view) {
    state.activeView = view;
    document.querySelectorAll('#tabs .tab').forEach(function (btn) {
      var on = btn.getAttribute('data-view') === view;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    var map = { map: 'view-map', explorer: 'view-explorer', defs: 'view-defs', docs: 'view-docs' };
    Object.keys(map).forEach(function (key) {
      var el = document.getElementById(map[key]);
      if (el) el.hidden = key !== view;
    });
    if (view === 'docs') ensureDocs();
    if (view === 'explorer') renderExplorer();
    if (window.scrollTo) window.scrollTo(0, 0);
  }

  function bindEvents() {
    document.querySelectorAll('#tabs .tab').forEach(function (btn) {
      btn.addEventListener('click', function () { setView(btn.getAttribute('data-view')); });
    });

    var search = document.getElementById('f-search');
    if (search) search.addEventListener('input', function () {
      state.filters.q = search.value;
      renderExplorer();
    });

    [['f-trial', 'trial'], ['f-endpoint', 'endpoint'], ['f-subgroup', 'subgroup'], ['f-claim', 'claim']].forEach(function (pair) {
      var el = document.getElementById(pair[0]);
      if (el) el.addEventListener('change', function () {
        state.filters[pair[1]] = el.value;
        renderExplorer();
      });
    });

    var reset = document.getElementById('f-reset');
    if (reset) reset.addEventListener('click', function () {
      state.filters = { q: '', trial: 'all', endpoint: 'all', subgroup: 'all', claim: 'all' };
      ['f-search', 'f-trial', 'f-endpoint', 'f-subgroup', 'f-claim'].forEach(function (fid) {
        var el = document.getElementById(fid);
        if (el) el.value = fid === 'f-search' ? '' : 'all';
      });
      renderExplorer();
    });
  }

  function init() {
    Promise.all([
      fetch('./data/trials.json').then(function (r) { if (!r.ok) throw new Error('trials.json (' + r.status + ')'); return r.json(); }),
      fetch('./data/high_risk_definitions.json').then(function (r) { if (!r.ok) throw new Error('high_risk_definitions.json (' + r.status + ')'); return r.json(); }),
      fetch('./data/outcomes.json').then(function (r) { if (!r.ok) throw new Error('outcomes.json (' + r.status + ')'); return r.json(); })
    ]).then(function (data) {
      state.trials = data[0].trials || [];
      state.defs = data[1].definitions || [];
      state.outcomes = data[2].outcomes || [];
      state.outcomes.sort(function (a, b) {
        return trialRank(a.trial_id) - trialRank(b.trial_id) || String(a.outcome_id).localeCompare(String(b.outcome_id));
      });
      populateFilters();
      bindEvents();
      renderMap();
      renderDefs();
      renderExplorer();
      var footer = document.getElementById('footer-data');
      if (footer) {
        footer.textContent = 'Data: ' + state.trials.length + ' trials · ' + state.outcomes.length + ' outcome rows, all observed aggregate. Every value traces to a quote and locator in the seed files under data/.';
      }
    }).catch(function (err) {
      var banner = document.getElementById('load-error');
      if (banner) {
        banner.hidden = false;
        banner.textContent = 'Could not load the data files: ' + err.message + '. Open this app through the preview (served over HTTP) rather than as a local file.';
      }
      var map = document.getElementById('view-map');
      if (map) map.innerHTML = '<div class="card"><h3>Data not loaded</h3><p class="muted">The seed files could not be fetched. If you opened index.html directly from disk, the browser blocks fetch; use the app preview instead.</p></div>';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
