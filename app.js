/* ============================================================
   2027 ARCH RECRUITMENT ARCHIVE — app.js
   Static site (GitHub Pages root). No build step, no dependencies.
   Data: ./data/firms.js (window.ARCH_FIRMS_DATA)
         ./data/ateliers.js (window.ARCH_ATELIERS_DATA)
   ============================================================ */
(function () {
  'use strict';

  /* ------------------------------------------------------------
     Storage keys
     ------------------------------------------------------------ */
  var KEY_THEME = 'arch2027:theme';
  var KEY_FAVS = 'arch2027:favorites';
  var KEY_CHECK = 'arch2027:checklist:';

  /* ------------------------------------------------------------
     Dataset registry
     Add another tab by registering one more entry here.
     A tab is rendered only when its data is present and non-empty,
     so empty tabs are never shown.
     ------------------------------------------------------------ */
  var TAB_DATASETS = {
    main: {
      id: 'main',
      label: '설계사무소',
      data: function () { return window.ARCH_FIRMS_DATA; },
      companies: function (d) {
        return (d && Array.isArray(d.companies))
          ? d.companies.filter(function (c) { return c.scale !== '아뜰리에'; })
          : [];
      },
      counters: 'scale',            // 전체 / 채용중·상시 / 채용마감 / 대형 / 중견 / 즐겨찾기
      extraGroups: ['open_state'],
      cohort: false
    },
    atelier: {
      id: 'atelier',
      label: '아뜰리에',
      data: function () { return window.ARCH_ATELIERS_DATA; },
      companies: function (d) { return d && d.companies; },
      counters: 'cohort',           // 전체 / 채용중·상시 / 채용마감 / 미확인 / 지정 / 기존 / 신규 / 현재 필터 / 즐겨찾기
      extraGroups: ['open_state', 'cohort'],
      cohort: true
    }
  };

  /* Filter groups in the order fixed by the design brief. */
  var FILTER_ORDER = [
    { key: 'scale', label: '규모' },
    { key: 'portfolio_required', label: '포트폴리오 제출' },
    { key: 'page_bucket', label: '포트폴리오 페이지 구간' },
    { key: 'max_size_mb', label: '최대 용량' },
    { key: 'orientation', label: '판형' },
    { key: 'blind_eval', label: '블라인드 평가' },
    { key: 'team_work_rule', label: '공동작품 규칙' },
    { key: 'has_pt_or_2nd_step', label: '2단계·PT 여부' },
    { key: 'submit_channel', label: '제출 방식' },
    { key: 'language_requirement_level', label: '어학 요건' },
    { key: 'certification_requirement_level', label: '자격증 요건 (BIM·기사 등)' },
    { key: 'competition_eligibility', label: '공모전 수상 요건' }
  ];

  var SORT_OPTIONS = [
    { key: 'pages_desc', label: '페이지 많은 순' },
    { key: 'pages_asc', label: '페이지 적은 순' },
    { key: 'salary_desc', label: '초봉 높은 순' },
    { key: 'emp_desc', label: '직원 수 많은 순' },
    { key: 'size_strict', label: '용량 엄격순' },
    { key: 'scale', label: '규모순' },
    { key: 'name', label: '이름순' },
    { key: 'favs', label: '즐겨찾기 우선' }
  ];

  function getExtra(id) {
    var ex = window.ARCH_EXTRA_DATA && window.ARCH_EXTRA_DATA.byId;
    return (ex && ex[id]) ? ex[id] : {};
  }

  var SCALE_ORDER = ['대형', '중견', '아뜰리에'];

  /* ------------------------------------------------------------
     State
     ------------------------------------------------------------ */
  var state = {
    tab: 'main',
    query: '',
    sort: 'pages_desc',
    favOnly: false,
    filters: {},
    items: [],
    filtered: [],
    meta: null,
    tabDef: null,
    favs: loadFavs(),
    modalId: null,
    lastFocus: null
  };
  var filterGroupsCache = [];

  /* ------------------------------------------------------------
     Helpers
     ------------------------------------------------------------ */
  function $(sel, root) { return (root || document).querySelector(sel); }

  function esc(v) {
    return String(v === null || v === undefined ? '' : v)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function tok(v) {
    if (v === null) return 'null';
    if (v === true) return 'true';
    if (v === false) return 'false';
    return String(v);
  }

  function loadFavs() {
    try {
      var a = JSON.parse(localStorage.getItem(KEY_FAVS) || '[]');
      return new Set(Array.isArray(a) ? a : []);
    } catch (e) { return new Set(); }
  }
  function saveFavs() {
    try { localStorage.setItem(KEY_FAVS, JSON.stringify(Array.from(state.favs))); } catch (e) {}
  }
  function loadChecklist(id) {
    try {
      var a = JSON.parse(localStorage.getItem(KEY_CHECK + id) || '[]');
      var s = new Set();
      if (Array.isArray(a)) a.forEach(function (i) { if (typeof i === 'number') s.add(i); });
      return s;
    } catch (e) { return new Set(); }
  }
  function saveChecklist(id, set) {
    try { localStorage.setItem(KEY_CHECK + id, JSON.stringify(Array.from(set))); } catch (e) {}
  }

  /* Ongoing / open notice detection (uses the notice_status wording of the data). */
  function openLabel(co) {
    var s = co.notice_status || '';
    if (s.indexOf('접수 중') !== -1) {
      var m = s.match(/접수 중\(([^)]*?) 마감\)/);
      return m ? '접수 중 · ' + m[1] + ' 마감' : '접수 중';
    }
    if (s.indexOf('충원 시까지 접수') !== -1) return '충원 시까지';
    if (s.indexOf('상시 접수') !== -1 || s.indexOf('상시 모집') !== -1 || s.indexOf('상시 열람') !== -1 ||
        s.indexOf('수시 모집') !== -1 || s.indexOf('Ongoing') !== -1) return '상시 채용';
    return '';
  }

  /* Notice not confirmed — official page fallback (공식 홈페이지·연락처 참고). */
  function isUnknownNotice(co) {
    return co.notice_link_type === 'official_page_fallback';
  }

  function buildHay(co) {
    var parts = [];
    function add(v) {
      if (v === null || v === undefined) return;
      if (Array.isArray(v)) { v.forEach(add); return; }
      if (typeof v === 'object') {
        Object.keys(v).forEach(function (k) { add(v[k]); });
        return;
      }
      parts.push(String(v));
    }
    ['name', 'short_name', 'aliases', 'scale', 'notice_title', 'notice_year', 'notice_period',
      'notice_status', 'recruit_season', 'stages', 'portfolio_required_note', 'page_label',
      'page_bucket', 'orientation', 'orientation_note', 'file_format', 'cover_rule', 'filename_rule',
      'team_work_rule', 'submit_channel', 'submit_method', 'required_docs', 'language_score',
      'language_requirement_level', 'certifications', 'certification_requirement_level',
      'competition_eligibility', 'competition_rule_detail', 'portfolio_competition_rule',
      'checklist', 'notes', 'spec_basis', 'source_urls', 'notable_info', 'pt_spec'
    ].forEach(function (k) { add(co[k]); });

    if (co.blind_eval === true) parts.push('블라인드');
    else if (co.blind_eval === false) parts.push('실명');
    else parts.push('미확인');
    parts.push(co.has_pt_or_2nd_step ? '2단계 PT 있음' : '2단계 PT 없음');
    parts.push(co.portfolio_required === false ? '포트폴리오 미제출' : '포트폴리오 제출');
    var ol = openLabel(co);
    if (ol) parts.push(ol + ' 접수 중 상시');
    return parts.join(' ').toLowerCase();
  }

  function detectCareerLevel(co) {
    var t = String(co.notice_title || '');
    if (!t || t.indexOf('미확인') !== -1 || t.indexOf('없음') !== -1) return '미명시';
    var hasNew = /신입|entry|공개채용|공채/i.test(t);
    var hasExp = /경력|experienced/i.test(t);
    var hasIntern = /인턴|intern/i.test(t);
    if (hasIntern && hasNew) return '신입·인턴';
    if (hasIntern && !hasNew && !hasExp) return '인턴';
    if (hasNew && hasExp) return '신입·경력';
    if (hasExp && !hasNew) return '경력';
    if (hasNew) return '신입';
    return '미명시';
  }

  function detectDegreeLevel(co) {
    // Only inspect recruitment/qualification fields (exclude founder bio mentions)
    var id = co.id || '';
    if (id === 'kunwon' || id === 'space' || id === 'aumlee' || id === 'heerim') {
      return '5년제 필수·석사';
    }
    var txt = [
      co.notice_title || '',
      co.competition_rule_detail || '',
      co.notes || '',
      (co.checklist || []).join(' ')
    ].join(' ');
    if (/5년제\s*건축학과\s*전공자만|5년제\s*학부\s*졸업|대학\(5년제\)\s*또는\s*대학원/.test(txt)) {
      return '5년제 필수·석사';
    }
    if (/4년제|4~5년제|4·5년제|학사·석사|학사\s*이상|대졸\s*이상|대졸\s*신입/.test(txt)) {
      return '4·5년제·학사 이상';
    }
    return '미명시·무관';
  }

  function buildItems(data, tabDef) {
    var meta = data.meta || {};
    var newIds = new Set(meta.new_atelier_ids || []);
    var requestedIds = new Set(meta.user_requested_ids || []);
    var companies = tabDef.companies(data) || [];
    return companies.map(function (co) {
      var isNew = tabDef.cohort ? newIds.has(co.id) : false;
      var isRequested = tabDef.cohort ? requestedIds.has(co.id) : false;
      var unknown = isUnknownNotice(co);
      var careerLevel = detectCareerLevel(co);
      var eduLevel = detectDegreeLevel(co);
      var hay = buildHay(co) + ' ' + careerLevel + ' ' + eduLevel;
      if (tabDef.cohort) hay += (isNew ? ' 신규' : ' 기존') + (isRequested ? ' 지정' : '');
      if (unknown) hay += ' 공고 미확인 공식 홈페이지';
      return { co: co, hay: hay, open: !!openLabel(co), isNew: isNew, isRequested: isRequested, unknown: unknown, careerLevel: careerLevel, eduLevel: eduLevel };
    });
  }

  /* ------------------------------------------------------------
     Filter groups
     ------------------------------------------------------------ */
  function normalizeOptions(raw, key) {
    return (raw || []).map(function (o) {
      if (o !== null && typeof o === 'object') return { value: o.value, label: String(o.label) };
      if (key === 'max_size_mb') {
        if (typeof o === 'number') return { value: o, label: o + 'MB 이하' };
        return { value: o, label: '제한 없음·미명시' };
      }
      if (o === '제한 없음/미명시') return { value: o, label: '제한 없음·미명시' };
      return { value: o, label: String(o) };
    });
  }

  function buildGroups() {
    var tabDef = state.tabDef;
    var meta = state.meta || {};
    var schemaByKey = {};
    (meta.filter_schema || []).forEach(function (g) { schemaByKey[g.key] = g; });

    var groups = [];
    var existing = state.items.filter(function (it) { return !it.isNew; }).length;
    var fresh = state.items.length - existing;
    var requested = state.items.filter(function (it) { return it.isRequested; }).length;

    if (tabDef.extraGroups.indexOf('cohort') !== -1) {
      var cohortOpts = [];
      if (requested > 0) cohortOpts.push({ value: 'requested', label: '지정 ' + requested + '곳' });
      cohortOpts.push({ value: 'existing', label: '기존 ' + existing + '곳' });
      cohortOpts.push({ value: 'new', label: '신규 ' + fresh + '곳' });
      groups.push({ key: 'cohort', label: '구분', options: cohortOpts });
    }
    if (tabDef.extraGroups.indexOf('open_state') !== -1) {
      var openOpts = [
        { value: 'open', label: '채용중·상시' },
        { value: 'closed', label: '채용마감' }
      ];
      if (state.items.some(function (it) { return it.unknown; })) {
        openOpts.push({ value: 'unknown', label: '미확인' });
      }
      groups.push({
        key: 'open_state', label: '채용 상태',
        options: openOpts
      });
    }

    var careerOrder = ['신입', '신입·경력', '신입·인턴', '인턴', '경력', '미명시'];
    var careerOpts = careerOrder.filter(function (lv) {
      return state.items.some(function (it) { return it.careerLevel === lv; });
    }).map(function (lv) { return { value: lv, label: lv }; });
    if (careerOpts.length) {
      groups.push({ key: 'career_level', label: '채용 유형', options: careerOpts });
    }

    var eduOrder = ['5년제 필수·석사', '4·5년제·학사 이상', '미명시·무관'];
    var eduOpts = eduOrder.filter(function (lv) {
      return state.items.some(function (it) { return it.eduLevel === lv; });
    }).map(function (lv) { return { value: lv, label: lv }; });
    if (eduOpts.length) {
      groups.push({ key: 'edu_level', label: '학력 요건 (4·5년제)', options: eduOpts });
    }

    FILTER_ORDER.forEach(function (def) {
      if (tabDef.cohort && def.key === 'scale') return; // atelier tab: every firm is 아뜰리에
      var sch = schemaByKey[def.key];
      if (!sch) return;
      var opts = normalizeOptions(sch.options, def.key);

      if (def.key === 'scale' && !tabDef.cohort) {
        opts = opts.filter(function (o) { return o.value !== '아뜰리에'; });
      }
      if (def.key === 'max_size_mb') {
        // Some ateliers allow 100MB — add thresholds above 50MB when the data has them.
        var extras = [];
        state.items.forEach(function (it) {
          var v = it.co.max_size_mb;
          if (typeof v === 'number' && v > 50 && extras.indexOf(v) === -1) extras.push(v);
        });
        extras.sort(function (a, b) { return a - b; });
        if (extras.length) {
          var unknownIdx = -1;
          opts.forEach(function (o, i) { if (o.value === '제한 없음/미명시') unknownIdx = i; });
          var unknown = unknownIdx !== -1 ? opts.splice(unknownIdx, 1)[0] : null;
          extras.forEach(function (v) { opts.push({ value: v, label: v + 'MB 이하' }); });
          if (unknown) opts.push(unknown);
        }
      }

      // Some ateliers have no confirmed notice: portfolio_required / has_pt_or_2nd_step are null → "미확인"
      if (def.key === 'portfolio_required' || def.key === 'has_pt_or_2nd_step') {
        var hasNull = state.items.some(function (it) { return it.co[def.key] === null || it.co[def.key] === undefined; });
        var hasNullOpt = opts.some(function (o) { return o.value === null; });
        if (hasNull && !hasNullOpt) opts.push({ value: null, label: '미확인' });
      }
      groups.push({ key: def.key, label: def.label, options: opts });
    });

    filterGroupsCache = groups;
    return groups;
  }

  function matchOption(item, key, token) {
    var co = item.co;
    if (key === 'cohort') {
      if (token === 'requested') return !!item.isRequested;
      if (token === 'existing') return !item.isNew;
      return !!item.isNew;
    }
    if (key === 'open_state') {
      var st = item.unknown ? 'unknown' : (item.open ? 'open' : 'closed');
      return st === token;
    }
    if (key === 'career_level') {
      return item.careerLevel === token;
    }
    if (key === 'edu_level') {
      return item.eduLevel === token;
    }
    if (key === 'max_size_mb') {
      if (token === '제한 없음/미명시') return co.max_size_mb === null || co.max_size_mb === undefined;
      var t = Number(token);
      return typeof co.max_size_mb === 'number' && co.max_size_mb <= t;
    }
    return tok(co[key]) === token;
  }

  /* ------------------------------------------------------------
     Filtering & sorting
     ------------------------------------------------------------ */
  function filterItems() {
    var q = state.query.trim().toLowerCase();
    var terms = q ? q.split(/\s+/).filter(Boolean) : [];
    var keys = Object.keys(state.filters);
    var out = state.items.filter(function (it) {
      if (state.favOnly && !state.favs.has(it.co.id)) return false;
      for (var i = 0; i < terms.length; i++) {
        if (it.hay.indexOf(terms[i]) === -1) return false;
      }
      for (var k = 0; k < keys.length; k++) {
        var key = keys[k];
        var set = state.filters[key];
        if (!set || !set.size) continue;
        var ok = false;
        set.forEach(function (t) { if (matchOption(it, key, t)) ok = true; });
        if (!ok) return false;
      }
      return true;
    });
    sortItems(out);
    return out;
  }

  function cmpName(a, b) { return a.co.name.localeCompare(b.co.name, 'ko'); }

  function cmpNullable(a, b, av, bv, dir) {
    var an = av === null || av === undefined;
    var bn = bv === null || bv === undefined;
    if (an && bn) return cmpName(a, b);
    if (an) return 1;
    if (bn) return -1;
    if (av !== bv) return dir === 'asc' ? av - bv : bv - av;
    return cmpName(a, b);
  }

  function sortItems(rows) {
    var s = state.sort;
    var favs = state.favs;
    rows.sort(function (a, b) {
      // Always pin favorited firms to the top regardless of chosen sort
      var fa = favs.has(a.co.id) ? 0 : 1;
      var fb = favs.has(b.co.id) ? 0 : 1;
      if (fa !== fb) return fa - fb;
      if (s === 'favs') {
        return cmpNullable(a, b, a.co.max_pages, b.co.max_pages, 'desc');
      }
      if (s === 'pages_desc') return cmpNullable(a, b, a.co.max_pages, b.co.max_pages, 'desc');
      if (s === 'pages_asc') return cmpNullable(a, b, a.co.max_pages, b.co.max_pages, 'asc');
      if (s === 'salary_desc') return cmpNullable(a, b, getExtra(a.co.id).y1_num, getExtra(b.co.id).y1_num, 'desc');
      if (s === 'emp_desc') return cmpNullable(a, b, getExtra(a.co.id).employees, getExtra(b.co.id).employees, 'desc');
      if (s === 'size_strict') return cmpNullable(a, b, a.co.max_size_mb, b.co.max_size_mb, 'asc');
      if (s === 'scale') {
        var sa = SCALE_ORDER.indexOf(a.co.scale); if (sa < 0) sa = 99;
        var sb = SCALE_ORDER.indexOf(b.co.scale); if (sb < 0) sb = 99;
        if (sa !== sb) return sa - sb;
        return cmpName(a, b);
      }
      if (s === 'name') return cmpName(a, b);
      return 0;
    });
  }

  /* ------------------------------------------------------------
     Rendering — sidebar / stats / grid
     ------------------------------------------------------------ */
  function renderSidebar() {
    var defaultOpen = { open_state: true, career_level: true, scale: true };
    var html = filterGroupsCache.map(function (g) {
      var activeCount = (state.filters[g.key] && state.filters[g.key].size) || 0;
      var isOpen = !!defaultOpen[g.key] || activeCount > 0;
      var opts = g.options.map(function (opt) {
        var t = tok(opt.value);
        var count = state.items.filter(function (it) { return matchOption(it, g.key, t); }).length;
        var checked = !!(state.filters[g.key] && state.filters[g.key].has(t));
        return '<label class="fopt' + (count === 0 ? ' is-zero' : '') + '">' +
          '<input type="checkbox" data-fkey="' + esc(g.key) + '" data-fval="' + esc(t) + '"' + (checked ? ' checked' : '') + ' />' +
          '<span class="fbox" aria-hidden="true"></span>' +
          '<span class="flabel">' + esc(opt.label) + '</span>' +
          '<span class="fcount">' + count + '</span>' +
          '</label>';
      }).join('');
      return '<details class="fgroup" data-fkey="' + esc(g.key) + '"' + (isOpen ? ' open' : '') + '>' +
        '<summary class="fgroup-summary">' +
          '<span class="fgroup-title-text">' + esc(g.label) + '</span>' +
          '<span class="fgroup-active">' + (activeCount > 0 ? activeCount : '') + '</span>' +
          '<span class="fgroup-chev" aria-hidden="true"></span>' +
        '</summary>' +
        '<div class="fopts">' + opts + '</div>' +
        '</details>';
    }).join('');
    $('#filterGroups').innerHTML = html;
    syncToggleAllBtn();
  }

  function syncToggleAllBtn() {
    var btn = $('#toggleAllFilters');
    if (!btn) return;
    var groups = document.querySelectorAll('#filterGroups details.fgroup');
    var allOpen = groups.length > 0;
    for (var i = 0; i < groups.length; i++) {
      if (!groups[i].open) { allOpen = false; break; }
    }
    btn.textContent = allOpen ? '모두 접기' : '모두 펼치기';
  }

  function syncFilterInputs() {
    var inputs = document.querySelectorAll('#filterGroups input[data-fkey]');
    for (var i = 0; i < inputs.length; i++) {
      var el = inputs[i];
      var key = el.getAttribute('data-fkey');
      var val = el.getAttribute('data-fval');
      el.checked = !!(state.filters[key] && state.filters[key].has(val));
    }
    var groups = document.querySelectorAll('#filterGroups details.fgroup');
    for (var j = 0; j < groups.length; j++) {
      var g = groups[j];
      var gkey = g.getAttribute('data-fkey');
      var cnt = (state.filters[gkey] && state.filters[gkey].size) || 0;
      var badge = g.querySelector('.fgroup-active');
      if (badge) badge.textContent = cnt > 0 ? String(cnt) : '';
    }
  }

  function statBtn(action, label, num, active, extraClass) {
    return '<button type="button" class="stat' + (extraClass ? ' ' + extraClass : '') + (active ? ' is-active' : '') + '" data-stat="' + esc(action) + '" aria-pressed="' + (active ? 'true' : 'false') + '">' +
      '<span class="stat-num">' + num + '</span>' +
      '<span class="stat-label">' + esc(label) + '</span>' +
      '</button>';
  }

  function renderStats() {
    var items = state.items;
    var favCount = items.filter(function (it) { return state.favs.has(it.co.id); }).length;
    var hasAnyFilter = Object.keys(state.filters).some(function (k) { return state.filters[k] && state.filters[k].size; });
    var allActive = !state.favOnly && !state.query.trim() && !hasAnyFilter;

    var openCnt = items.filter(function (it) { return !it.unknown && it.open; }).length;
    var closedCnt = items.filter(function (it) { return !it.unknown && !it.open; }).length;
    var unknownCnt = items.filter(function (it) { return it.unknown; }).length;
    var osf = state.filters.open_state;

    var out = [];
    out.push(statBtn('all', '전체', items.length, allActive));
    out.push(statBtn('open:open', '채용중·상시', openCnt, !!(osf && osf.size === 1 && osf.has('open')), 'stat--open'));
    out.push(statBtn('open:closed', '채용마감', closedCnt, !!(osf && osf.size === 1 && osf.has('closed')), 'stat--closed'));
    if (unknownCnt > 0) {
      out.push(statBtn('open:unknown', '미확인', unknownCnt, !!(osf && osf.size === 1 && osf.has('unknown')), 'stat--unknown'));
    }

    if (state.tabDef.counters === 'scale') {
      SCALE_ORDER.filter(function (s) { return s !== '아뜰리에'; }).forEach(function (s) {
        var cnt = items.filter(function (it) { return it.co.scale === s; }).length;
        var act = !!(state.filters.scale && state.filters.scale.size === 1 && state.filters.scale.has(s));
        out.push(statBtn('scale:' + s, s, cnt, act));
      });
    } else {
      var existing = items.filter(function (it) { return !it.isNew; }).length;
      var fresh = items.length - existing;
      var requested = items.filter(function (it) { return it.isRequested; }).length;
      var cf = state.filters.cohort;
      if (requested > 0) {
        out.push(statBtn('cohort:requested', '지정', requested, !!(cf && cf.size === 1 && cf.has('requested'))));
      }
      out.push(statBtn('cohort:existing', '기존', existing, !!(cf && cf.size === 1 && cf.has('existing'))));
      out.push(statBtn('cohort:new', '신규', fresh, !!(cf && cf.size === 1 && cf.has('new'))));
    }

    out.push(statBtn('favs', '즐겨찾기', favCount, state.favOnly));

    var statsHost = $('#stats');
    statsHost.style.setProperty('--stat-cols', String(out.length));
    statsHost.innerHTML = out.join('');
  }

  function starSvg() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 3.4 L14.66 8.9 L20.7 9.74 L16.3 13.97 L17.37 19.99 L12 17.13 L6.63 19.99 L7.7 13.97 L3.3 9.74 L9.34 8.9 Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="miter"/></svg>';
  }

  function firstSentence(text) {
    if (!text) return '';
    var t = String(text).trim();
    var idx = t.indexOf('. ');
    if (idx > 0) return t.slice(0, idx + 1);
    return t;
  }

  function highlightText(item) {
    var co = item.co;
    if (item.unknown) return firstSentence(co.notice_status);
    if (co.portfolio_required_note) return co.portfolio_required_note;
    return firstSentence(co.notes);
  }

  function cardTags(item) {
    var co = item.co;
    var tags = [];
    if (state.tabDef.cohort) tags.push({ label: item.isNew ? '신규' : '기존', cls: item.isNew ? 'tag--new' : '' });
    if (co.portfolio_required === false) tags.push({ label: '포트폴리오 미제출', cls: '' });
    else if (co.portfolio_required === null || co.portfolio_required === undefined) tags.push({ label: '포트폴리오 미확인', cls: '' });
    if (co.blind_eval === true) tags.push({ label: '블라인드', cls: '' });
    else if (co.blind_eval === false) tags.push({ label: '실명', cls: '' });
    if (co.team_work_rule && co.team_work_rule !== '미명시') tags.push({ label: '공동작품 ' + co.team_work_rule, cls: '' });
    if (co.language_requirement_level && co.language_requirement_level !== '미명시') tags.push({ label: '어학 ' + co.language_requirement_level, cls: '' });
    if (co.certification_requirement_level && co.certification_requirement_level !== '미명시') tags.push({ label: '자격증 ' + co.certification_requirement_level, cls: '' });
    if (co.competition_eligibility && co.competition_eligibility !== '미명시') tags.push({ label: '공모전 ' + co.competition_eligibility, cls: '' });
    return tags;
  }

  function cardHTML(item) {
    var co = item.co;
    var fav = state.favs.has(co.id);
    var ol = openLabel(co);
    var hasPages = co.max_pages !== null && co.max_pages !== undefined;
    var hasSize = co.max_size_mb !== null && co.max_size_mb !== undefined;
    var pagesTxt = hasPages ? (co.max_pages + 'p')
      : (co.portfolio_required === false ? '미제출'
        : (co.portfolio_required === null || co.portfolio_required === undefined ? '미확인' : '미명시'));
    var sizeTxt = hasSize ? (co.max_size_mb + 'MB') : '미명시';
    var hl = highlightText(item);
    var tags = cardTags(item).map(function (t) {
      return '<span class="tag ' + t.cls + '">' + esc(t.label) + '</span>';
    }).join('');
    var showClosed = state.tabDef.cohort && !ol && !item.unknown;
    var showUnknown = item.unknown;

    var statusBadge = item.unknown
      ? '<span class="badge badge-unknown">미확인</span>'
      : (ol
        ? '<span class="badge badge-open">' + esc(ol) + '</span>'
        : '<span class="badge badge-closed">채용마감</span>');

    var careerCls = item.careerLevel === '경력' ? 'badge-career-exp' : (item.careerLevel === '미명시' ? 'badge-career-muted' : 'badge-career');
    var careerBadge = item.careerLevel !== '미명시'
      ? '<span class="badge ' + careerCls + '">' + esc(item.careerLevel) + '</span>'
      : '';
    var ex = getExtra(co.id);
    var hireBadge = ex.hire
      ? '<span class="badge badge-hire">채용 ' + esc(ex.hire) + '</span>'
      : '';
    var badges = statusBadge +
      careerBadge +
      hireBadge +
      (item.isRequested ? '<span class="badge badge-requested">지정</span>' : '') +
      (showUnknown ? '<span class="badge badge-fallback">공식 홈페이지</span>' : '');

    var shortP = (function (p) {
      var r = parsePeriodRange(p);
      if (r.kind === 'range') {
        var yy1 = String(r.y1).slice(-2), yy2 = String(r.y2 || r.y1).slice(-2);
        var mm1 = (r.m1 < 10 ? '0' : '') + r.m1, dd1 = (r.d1 < 10 ? '0' : '') + r.d1;
        var mm2 = (r.m2 < 10 ? '0' : '') + r.m2, dd2 = (r.d2 < 10 ? '0' : '') + r.d2;
        return yy1 + '.' + mm1 + '.' + dd1 + ((r.y1 !== (r.y2 || r.y1) || r.m1 !== r.m2 || r.d1 !== r.d2) ? ' ~ ' + yy2 + '.' + mm2 + '.' + dd2 : '');
      }
      if (r.kind === 'ongoing') return openLabel(co) || '상시 채용';
      return showUnknown ? '미확인' : String(p || '');
    })(co.notice_period);

    return '<article class="card" data-id="' + esc(co.id) + '" tabindex="0" aria-label="' + esc((co.short_name || co.name) + ' 상세 보기') + '">' +
      '<div class="card-top">' +
        '<div class="card-badges">' + badges + '</div>' +
        '<button type="button" class="fav-btn" data-fav="' + esc(co.id) + '" aria-pressed="' + (fav ? 'true' : 'false') + '" aria-label="' + esc((co.short_name || co.name) + ' 즐겨찾기') + '" title="즐겨찾기">' + starSvg() + '</button>' +
      '</div>' +
      '<div class="card-title-row">' +
        '<h3 class="card-title">' + esc(co.short_name || co.name) + '</h3>' +
        (ex.y1 ? '<span class="card-sal">초봉 ' + esc(ex.y1) + '만</span>' : '') +
      '</div>' +
      '<dl class="card-metrics">' +
        '<div class="card-metric"><dt>페이지</dt><dd class="' + (hasPages ? '' : 'is-text') + '">' + esc(pagesTxt) + '</dd></div>' +
        '<div class="card-metric"><dt>용량</dt><dd class="' + (hasSize ? '' : 'is-text') + '">' + esc(sizeTxt) + '</dd></div>' +
        '<div class="card-metric"><dt>판형</dt><dd class="' + (co.orientation === '미명시' ? 'is-text' : '') + '">' + esc(co.orientation) + '</dd></div>' +
      '</dl>' +
      '<footer class="card-foot">' +
        '<span class="card-period" title="접수기간: ' + esc(co.notice_period) + '"><span class="k">' + (showUnknown ? '기간' : '접수') + '</span>' + esc(shortP) + '</span>' +
        '<span class="card-foot-links">' +
          (co.homepage_url ? '<a class="card-home-link" href="' + esc(co.homepage_url) + '" target="_blank" rel="noopener noreferrer" title="' + esc((co.short_name || co.name) + ' 공식 홈페이지') + '">홈페이지</a>' : '') +
          '<span class="card-more">상세</span>' +
        '</span>' +
      '</footer>' +
      '</article>';
  }

  function renderGrid() {
    var rows = state.filtered;
    var grid = $('#grid');
    if (!rows.length) {
      grid.innerHTML = '';
      $('#emptyState').hidden = false;
      return;
    }
    $('#emptyState').hidden = true;
    grid.innerHTML = rows.map(cardHTML).join('');
  }

  /* ------------------------------------------------------------
     update() — the single refresh path after any state change
     ------------------------------------------------------------ */
  function update() {
    state.filtered = filterItems();
    syncFilterInputs();
    renderStats();
    renderGrid();

    var hasQuery = state.query.length > 0;
    $('#searchClear').hidden = !hasQuery;
    $('#searchKbd').hidden = hasQuery;

    var activeCount = 0;
    Object.keys(state.filters).forEach(function (k) { activeCount += state.filters[k].size; });
    if (state.favOnly) activeCount += 1;
    if (state.query.trim()) activeCount += 1;
    $('#activeFilterCount').textContent = String(activeCount);
    $('#resultCount').textContent = String(state.filtered.length);
    var favBtnTop = $('#favOnlyToggle');
    if (favBtnTop) {
      favBtnTop.setAttribute('aria-pressed', state.favOnly ? 'true' : 'false');
      favBtnTop.classList.toggle('is-active', state.favOnly);
      var fSpan = favBtnTop.querySelector('span');
      if (fSpan) fSpan.textContent = String(state.favs.size);
    }
    $('#resultTotal').textContent = String(state.items.length);
  }

  /* ------------------------------------------------------------
     Tabs / dataset loading
     ------------------------------------------------------------ */
  function availableTabs() {
    var out = [];
    Object.keys(TAB_DATASETS).forEach(function (id) {
      var def = TAB_DATASETS[id];
      var d = null;
      try { d = def.data(); } catch (e) { d = null; }
      if (d && Array.isArray(def.companies(d)) && def.companies(d).length) {
        out.push({ id: id, def: def, data: d });
      }
    });
    return out;
  }

  function renderTabbar() {
    var tabs = availableTabs();
    var bar = $('#tabbar');
    if (tabs.length <= 1) {
      bar.hidden = true;
      bar.innerHTML = '';
      return;
    }
    bar.hidden = false;
    bar.innerHTML = tabs.map(function (t) {
      var n = t.def.companies(t.data).length;
      var sel = t.id === state.tab;
      return '<button type="button" class="tab" role="tab" data-tab="' + esc(t.id) + '" aria-selected="' + (sel ? 'true' : 'false') + '">' +
        esc(t.def.label) + ' <span class="tab-count">' + n + '</span></button>';
    }).join('') +
      '<button type="button" class="tab" role="tab" data-tab="timeline" aria-selected="' + (state.tab === 'timeline' ? 'true' : 'false') + '">' +
        '일정 <span class="tab-count">' + allTimelineItems().length + '</span></button>';
  }

  var tlFilter = 'all';

  function allTimelineItems() {
    var out = [];
    var seen = {};
    ['main', 'atelier'].forEach(function (tid) {
      var def = TAB_DATASETS[tid];
      var d = null;
      try { d = def.data(); } catch (e) { d = null; }
      if (!d) return;
      buildItems(d, def).forEach(function (it) {
        if (seen[it.co.id]) return;
        seen[it.co.id] = true;
        it.srcTab = tid;
        out.push(it);
      });
    });
    return out;
  }

  function parsePeriodRange(period) {
    var s = String(period || '');
    if (!s || s.indexOf('미확인') !== -1) return { kind: 'unknown' };
    if (s.indexOf('상시') !== -1 || s.indexOf('충원') !== -1) {
      var ms = s.match(/(\d{4})-(\d{2})-(\d{2})/);
      return { kind: 'ongoing', startLabel: ms ? (ms[2] + '/' + ms[3]) : null };
    }
    var mFull = s.match(/(\d{4})-(\d{2})-(\d{2})[^~]*~\s*(\d{4})-(\d{2})-(\d{2})/);
    if (mFull) {
      return {
        kind: 'range',
        y1: +mFull[1], m1: +mFull[2], d1: +mFull[3],
        y2: +mFull[4], m2: +mFull[5], d2: +mFull[6]
      };
    }
    var mShort = s.match(/(\d{4})-(\d{2})-(\d{2})[^~]*~\s*(\d{2})-(\d{2})/);
    if (mShort) {
      return {
        kind: 'range',
        y1: +mShort[1], m1: +mShort[2], d1: +mShort[3],
        y2: +mShort[1], m2: +mShort[4], d2: +mShort[5]
      };
    }
    var mOne = s.match(/(\d{4})-(\d{2})-(\d{2})/);
    if (mOne) {
      return {
        kind: 'range',
        y1: +mOne[1], m1: +mOne[2], d1: +mOne[3],
        y2: +mOne[1], m2: +mOne[2], d2: +mOne[3]
      };
    }
    return { kind: 'unknown' };
  }

  function renderTimeline() {
    var host = $('#timelineView');
    if (!host) return;
    var all = allTimelineItems();
    var filtered = all.filter(function (it) {
      if (tlFilter === 'main') return it.srcTab === 'main';
      if (tlFilter === 'atelier') return it.srcTab === 'atelier';
      if (tlFilter === 'open') return !it.unknown && it.open;
      return true;
    });

    var MIN_M = 2, MAX_M = 12; // 2월 ~ 12월
    var TOTAL_DAYS = (MAX_M - MIN_M + 1) * 30.4;
    function dayPos(m, d) {
      var clampedM = Math.max(MIN_M, Math.min(MAX_M, m));
      var clampedD = Math.max(1, Math.min(31, d));
      return (((clampedM - MIN_M) * 30.4 + (clampedD - 1)) / TOTAL_DAYS) * 100;
    }

    var dated = [], ongoing = [], unknown = [];
    filtered.forEach(function (it) {
      var r = parsePeriodRange(it.co.notice_period);
      if (r.kind === 'range') {
        var left = dayPos(r.m1, r.d1);
        var right = dayPos(r.m2, r.d2);
        var width = Math.max(1.6, right - left + 1.1);
        if (left + width > 100) width = 100 - left;
        dated.push({ it: it, r: r, left: left, width: width, sortKey: r.m1 * 100 + r.d1 });
      } else if (r.kind === 'ongoing') {
        ongoing.push({ it: it, r: r });
      } else {
        unknown.push(it);
      }
    });
    dated.sort(function (a, b) {
      if (a.sortKey !== b.sortKey) return a.sortKey - b.sortKey;
      return cmpName(a.it, b.it);
    });

    var mainCnt = all.filter(function (it) { return it.srcTab === 'main'; }).length;
    var atCnt = all.filter(function (it) { return it.srcTab === 'atelier'; }).length;
    var opCnt = all.filter(function (it) { return !it.unknown && it.open; }).length;

    var pills = '<div class="tl-toolbar">' +
      '<div class="tl-filters">' +
        '<button type="button" class="tl-pill' + (tlFilter === 'all' ? ' is-active' : '') + '" data-tl="all">전체 <span>' + all.length + '</span></button>' +
        '<button type="button" class="tl-pill' + (tlFilter === 'main' ? ' is-active' : '') + '" data-tl="main">설계사무소 <span>' + mainCnt + '</span></button>' +
        '<button type="button" class="tl-pill' + (tlFilter === 'atelier' ? ' is-active' : '') + '" data-tl="atelier">아뜰리에 <span>' + atCnt + '</span></button>' +
        '<button type="button" class="tl-pill' + (tlFilter === 'open' ? ' is-active' : '') + '" data-tl="open">채용중·상시 <span>' + opCnt + '</span></button>' +
      '</div>' +
      '<p class="tl-hint">막대 클릭 시 상세 규격·연봉·전형 단계 열기 · 참고용(2024~2026 공고 기준)</p>' +
    '</div>';

    var monthsHtml = '';
    for (var m = MIN_M; m <= MAX_M; m++) {
      monthsHtml += '<div class="tl-m">' + m + '월</div>';
    }

    var rowsHtml = dated.map(function (d) {
      var co = d.it.co;
      var lbl = (d.r.m1) + '/' + (d.r.d1) + (d.r.m1 !== d.r.m2 || d.r.d1 !== d.r.d2 ? '~' + d.r.m2 + '/' + d.r.d2 : '');
      var barCls = d.it.open ? 'tl-bar is-open' : 'tl-bar';
      return '<div class="tl-row" role="button" tabindex="0" data-tl-id="' + esc(co.id) + '" data-tl-tab="' + esc(d.it.srcTab) + '">' +
        '<div class="tl-name">' +
          '<span class="tl-firm">' + esc(co.short_name || co.name) + '</span>' +
        '</div>' +
        '<div class="tl-track">' +
          '<div class="' + barCls + '" style="left:' + d.left.toFixed(2) + '%;width:' + d.width.toFixed(2) + '%" title="' + esc(co.notice_period) + '">' +
            '<span class="tl-bar-lbl">' + esc(lbl) + '</span>' +
          '</div>' +
        '</div>' +
      '</div>';
    }).join('');

    var ongoingHtml = ongoing.length ? (
      '<div class="tl-section"><h3 class="tl-sec-title">상시 채용 · 충원 시까지 <span>' + ongoing.length + '</span></h3><div class="tl-chip-grid">' +
      ongoing.map(function (o) {
        var co = o.it.co;
        return '<button type="button" class="tl-chip" data-tl-id="' + esc(co.id) + '" data-tl-tab="' + esc(o.it.srcTab) + '">' +
          '<strong>' + esc(co.short_name || co.name) + '</strong><span>' + esc(co.scale) + ' · ' + esc(openLabel(co) || '상시') + '</span></button>';
      }).join('') + '</div></div>'
    ) : '';

    var unknownHtml = unknown.length ? (
      '<div class="tl-section"><h3 class="tl-sec-title">공고 일정 미확인 <span>' + unknown.length + '</span></h3><div class="tl-chip-grid">' +
      unknown.map(function (it) {
        var co = it.co;
        return '<button type="button" class="tl-chip is-muted" data-tl-id="' + esc(co.id) + '" data-tl-tab="' + esc(it.srcTab) + '">' +
          '<strong>' + esc(co.short_name || co.name) + '</strong><span>' + esc(co.scale) + ' · 미확인</span></button>';
      }).join('') + '</div></div>'
    ) : '';

    host.innerHTML = pills +
      '<div class="tl-scroll"><div class="tl-table">' +
        '<div class="tl-head"><div class="tl-name tl-head-name">사무소 (시작일 순)</div><div class="tl-months">' + monthsHtml + '</div></div>' +
        '<div class="tl-body">' + (rowsHtml || '<p class="tl-empty">표시할 일정이 없습니다.</p>') + '</div>' +
      '</div></div>' +
      ongoingHtml + unknownHtml;
  }

  function renderHero() {
    if (state.tab === 'timeline') {
      $('#heroSub').textContent = '설계사무소 24곳 + 아뜰리에 34곳의 원서 접수 기간을 2월~12월 가로 타임라인으로 한눈에 비교합니다.';
      return;
    }
    if (state.tab === 'main') {
      var big = state.items.filter(function (it) { return it.co.scale === '대형'; }).length;
      var mid = state.items.filter(function (it) { return it.co.scale === '중견'; }).length;
      $('#heroSub').textContent = '대형 ' + big + '곳 · 중견 ' + mid + '곳 — 2026년에 진행된 2027년도 신입공채 공고와 최신 공고 기준';
      return;
    }
    $('#heroSub').textContent = (state.meta && state.meta.subtitle) ? state.meta.subtitle : '';
  }

  function renderSortOptions() {
    var sel = $('#sortSelect');
    sel.innerHTML = SORT_OPTIONS.map(function (o) {
      return '<option value="' + esc(o.key) + '">' + esc(o.label) + '</option>';
    }).join('');
    sel.value = state.sort;
  }

  function renderFooter() {
    var meta = state.meta || {};
    var rules = (meta.data_rules || []).map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('');

    var mainCount = 0, atelierCount = 0;
    try { mainCount = TAB_DATASETS.main.companies(window.ARCH_FIRMS_DATA).length; } catch (e) {}
    try { atelierCount = (window.ARCH_ATELIERS_DATA.companies || []).length; } catch (e) {}

    $('#footerInner').innerHTML =
      '<p class="footer-mark">2027 ARCH RECRUITMENT ARCHIVE</p>' +
      (meta.disclaimer ? '<p class="footer-p">' + esc(meta.disclaimer) + '</p>' : '') +
      (meta.basis ? '<p class="footer-p">' + esc(meta.basis) + '</p>' : '') +
      '<p class="footer-p footer-copy">각 설계사무소·아뜰리에의 상호, 채용 공고 및 모집 요강의 저작권과 권리는 해당 사무소와 원 게시처에 있습니다. 본 사이트는 취업 준비 참고용 비영리 정리 아카이브이며, 최신·정확한 조건은 반드시 원문 공고를 확인하세요. 내용 정정·삭제 요청 시 즉시 반영합니다.</p>' +
      (rules ? '<details class="footer-rules"><summary>데이터 기준 및 규칙 보기</summary><ul>' + rules + '</ul></details>' : '') +
      '<p class="footer-meta">기준일 ' + esc(meta.created_at || '2026-12-19') +
        ' · 설계사무소 ' + mainCount + '곳 + 아뜰리에 ' + atelierCount + '곳 (총 ' + (mainCount + atelierCount) + '곳)' +
        ' · 각 공고 원문은 상세 모달의 출처 링크 참고</p>';
  }

  function loadDataset() {
    var statsEl = $('#stats');
    var layoutEl = document.querySelector('.layout');
    var tlEl = $('#timelineView');
    if (state.tab === 'timeline') {
      if (statsEl) statsEl.hidden = true;
      if (layoutEl) layoutEl.hidden = true;
      if (tlEl) tlEl.hidden = false;
      renderTabbar();
      renderHero();
      renderTimeline();
      renderFooter();
      return;
    }
    if (statsEl) statsEl.hidden = false;
    if (layoutEl) layoutEl.hidden = false;
    if (tlEl) tlEl.hidden = true;
    var def = TAB_DATASETS[state.tab];
    var data = def.data();
    state.tabDef = def;
    state.meta = data.meta || {};
    state.items = buildItems(data, def);
    buildGroups();
    renderTabbar();
    renderHero();
    renderSortOptions();
    renderSidebar();
    renderFooter();
    update();
  }

  function switchTab(id) {
    state.tab = id;
    state.filters = {};
    state.favOnly = false;
    state.query = '';
    state.sort = 'pages_desc';
    var si = $('#searchInput'); if (si) si.value = '';
    closeDrawer();
    loadDataset();
  }

  function toggleSingleFilter(key, value) {
    var cur = state.filters[key];
    if (cur && cur.size === 1 && cur.has(value)) delete state.filters[key];
    else state.filters[key] = new Set([value]);
    update();
  }

  function resetAll() {
    state.filters = {};
    state.favOnly = false;
    state.query = '';
    $('#searchInput').value = '';
    update();
  }

  function toggleFav(id) {
    if (state.favs.has(id)) state.favs.delete(id);
    else state.favs.add(id);
    saveFavs();
    if (!modal.hidden) {
      var mf = modalPanel.querySelector('[data-modal-fav]');
      if (mf) {
        var pressed = state.favs.has(id);
        mf.setAttribute('aria-pressed', pressed ? 'true' : 'false');
        var lbl = mf.querySelector('.fav-label');
        if (lbl) lbl.textContent = pressed ? '즐겨찾기 해제' : '즐겨찾기';
      }
    }
    update();
  }

  /* ------------------------------------------------------------
     Modal
     ------------------------------------------------------------ */
  var modal = $('#modal');
  var modalPanel = $('#modalPanel');

  function row(label, valueHtml) {
    return '<dt>' + esc(label) + '</dt><dd>' + valueHtml + '</dd>';
  }

  function modalHTML(item) {
    var co = item.co;
    var meta = state.meta || {};
    var labels = meta.notice_link_type_labels || {};
    var fav = state.favs.has(co.id);
    var ol = openLabel(co);
    var linkLabel = labels[co.notice_link_type] || '';
    var checklist = co.checklist || [];
    var checked = loadChecklist(co.id);
    var checkedCount = 0;
    checklist.forEach(function (_, i) { if (checked.has(i)) checkedCount++; });

    var blindTxt = co.blind_eval === true ? '블라인드' : co.blind_eval === false ? '실명' : '미확인';
    var ptTxt = co.has_pt_or_2nd_step === true ? '있음' : (co.has_pt_or_2nd_step === false ? '없음' : '미확인');
    var reqTxt = co.portfolio_required === true ? '제출'
      : (co.portfolio_required === false ? '미제출(PT·2차 지참)' : '미확인');
    var hasSize = co.max_size_mb !== null && co.max_size_mb !== undefined;
    var hasDpi = co.dpi_min !== null && co.dpi_min !== undefined;
    var isFallback = co.notice_link_type === 'official_page_fallback';

    var badges = '<span class="badge badge-scale">' + esc(co.scale) + '</span>' +
      '<span class="badge">' + esc(co.submit_channel) + '</span>' +
      (ol ? '<span class="badge badge-open">' + esc(ol) + '</span>' : '') +
      (state.tabDef.cohort ? '<span class="badge ' + (item.isNew ? 'badge-new' : '') + '">' + (item.isNew ? '신규 아뜰리에' : '기존 아뜰리에') + '</span>' : '') +
      (item.isRequested ? '<span class="badge badge-requested">지정 아뜰리에</span>' : '') +
      (isFallback ? '<span class="badge badge-fallback">공식 홈페이지</span> <span class="badge badge-unknown">공고 미확인</span>' : '');

    var actions;
    if (isFallback) {
      actions = '<a class="cta-primary" href="' + esc(co.notice_2026_url) + '" target="_blank" rel="noopener noreferrer">공식 홈페이지 보기 ↗</a>';
    } else {
      actions = '<a class="cta-primary" href="' + esc(co.notice_2026_url) + '" target="_blank" rel="noopener noreferrer">2026년 취업 공고 보기 ↗</a>';
    }
    if (co.homepage_url && co.homepage_url !== co.notice_2026_url) {
      actions += '<a class="btn-outline" href="' + esc(co.homepage_url) + '" target="_blank" rel="noopener noreferrer">회사 홈페이지</a>';
    }
    if (co.career_home_url && co.career_home_url !== co.notice_2026_url && co.career_home_url !== co.homepage_url) {
      actions += '<a class="btn-outline" href="' + esc(co.career_home_url) + '" target="_blank" rel="noopener noreferrer">공식 채용 페이지 ↗</a>';
    }
    if (co.official_notice_url && co.official_notice_url !== co.notice_2026_url && co.official_notice_url !== co.career_home_url && co.official_notice_url !== co.homepage_url) {
      actions += '<a class="btn-outline" href="' + esc(co.official_notice_url) + '" target="_blank" rel="noopener noreferrer">공식 공고 원문 ↗</a>';
    }
    if (isFallback) {
      actions += '<span class="m-linktype m-linktype--warn">공식 홈페이지</span>';
    } else if (linkLabel) {
      actions += '<span class="m-linktype">' + esc(linkLabel) + '</span>';
    }

    var pageShort = co.max_pages ? (co.max_pages + 'p') : (co.portfolio_required === false ? '미제출' : (co.page_label && co.page_label.length <= 10 ? co.page_label : '미명시'));
    var sizeShort = hasSize ? (co.max_size_mb + 'MB') : '미명시';
    var orientShort = co.orientation || '미명시';
    var formatShort = co.file_format ? String(co.file_format).split('(')[0].trim() : '미명시';
    if (formatShort.length > 12) formatShort = formatShort.slice(0, 12);

    var specStrip = '<div class="spec-strip">' +
      '<div class="spec-cell"><span class="spec-k">페이지</span><span class="spec-v">' + esc(pageShort) + '</span></div>' +
      '<div class="spec-cell"><span class="spec-k">최대 용량</span><span class="spec-v">' + esc(sizeShort) + '</span></div>' +
      '<div class="spec-cell"><span class="spec-k">판형</span><span class="spec-v">' + esc(orientShort) + '</span></div>' +
      '<div class="spec-cell"><span class="spec-k">형식</span><span class="spec-v">' + esc(formatShort) + '</span></div>' +
      '</div>';

    var specRows = '';
    var omittedSpecs = [];
    function addCompactRow(label, val, extraHtml) {
      var clean = String(val || '').trim();
      if (!clean || clean === '미명시' || clean === '미확인' || clean === '공고문 미명시') {
        omittedSpecs.push(label);
        return;
      }
      specRows += row(label, esc(clean) + (extraHtml || ''));
    }
    addCompactRow('제출 여부', reqTxt, co.portfolio_required_note ? '<span class="sub">' + esc(co.portfolio_required_note) + '</span>' : '');
    addCompactRow('제출 방식', co.submit_channel, co.submit_method ? '<span class="sub">' + esc(co.submit_method) + '</span>' : '');
    addCompactRow('해상도', hasDpi ? (co.dpi_min + 'dpi 이상') : '미명시');
    addCompactRow('블라인드', blindTxt);
    addCompactRow('공동작품', co.team_work_rule);
    addCompactRow('파일명', co.filename_rule);
    addCompactRow('표지', co.cover_rule);
    var omittedNote = omittedSpecs.length
      ? '<p class="spec-omitted">미명시·미확인: ' + esc(omittedSpecs.join(' · ')) + '</p>'
      : '';

    var ptSpec = '';
    if (co.pt_spec) {
      var p = co.pt_spec;
      ptSpec = '<div class="m-callout"><p class="m-callout-title">자기소개 PT 규격' + (p.basis ? ' — ' + esc(p.basis) : '') + '</p><dl class="spec">' +
        row('페이지', p.max_pages ? esc(p.max_pages + 'p 이내') + (p.cover_rule ? ' · ' + esc(p.cover_rule) : '') : '미명시') +
        row('판형·용량', esc((p.orientation || '미명시') + ' · ' + (p.max_size_mb ? p.max_size_mb + 'MB' : '미명시')) + (p.file_format ? ' · ' + esc(p.file_format) : '')) +
        (p.filename_rule ? row('파일명 규칙', esc(p.filename_rule)) : '') +
        '</dl></div>';
    }

    var stageItems = co.stages || [];
    var stageFlowHtml = '';
    if (stageItems.length) {
      stageFlowHtml = '<div class="stage-flow-wrap">' +
        '<p class="stage-flow-label">전형 단계' + (co.has_pt_or_2nd_step === true ? ' · <span class="stage-pt-pill">2차·PT 있음</span>' : '') + '</p>' +
        '<ol class="stage-flow">' +
        stageItems.map(function (st, idx) {
          var num = idx < 9 ? '0' + (idx + 1) : String(idx + 1);
          var arrow = idx > 0 ? '<li class="stage-arrow" aria-hidden="true">→</li>' : '';
          return arrow + '<li class="stage-step"><span class="stage-num">' + num + '</span><span class="stage-txt">' + esc(st) + '</span></li>';
        }).join('') +
        '</ol></div>';
    }

    var sections = '';
    sections += '<section class="m-section"><h3 class="m-sec-title"><span class="m-sec-no">01</span>포트폴리오 규격 요약</h3>' +
      specStrip +
      (specRows ? '<dl class="spec">' + specRows + '</dl>' : '') +
      omittedNote +
      ptSpec + '</section>';

    sections += '<section class="m-section"><h3 class="m-sec-title"><span class="m-sec-no">02</span>공모전 관련 규정</h3><dl class="spec">' +
      row('수상 요건', esc(co.competition_eligibility || '미명시')) +
      row('공모전 규정 상세', esc(co.competition_rule_detail || '미명시')) +
      row('포트폴리오 내 공모전 작품 규칙', esc(co.portfolio_competition_rule || '미명시')) +
      '</dl></section>';

    sections += '<section class="m-section"><h3 class="m-sec-title"><span class="m-sec-no">03</span>어학 및 자격증 (BIM·기사 등)</h3><dl class="spec">' +
      row('어학 요건', '<span class="pill-inline">' + esc(co.language_requirement_level || '미명시') + '</span>' + esc(co.language_score || '미명시')) +
      row('자격증 요건', '<span class="pill-inline">' + esc(co.certification_requirement_level || '미명시') + '</span>' + esc(co.certifications || '미명시')) +
      '</dl></section>';

    var stages = (co.stages || []).map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('');
    sections += '<section class="m-section"><h3 class="m-sec-title"><span class="m-sec-no">04</span>전형 단계 · 접수 기간</h3><dl class="spec">' +
      row('접수 기간', esc(co.notice_period || '미명시') + (co.notice_year ? '<span class="sub">' + esc(co.notice_year) + '</span>' : '')) +
      row('공채 시기', esc(co.recruit_season || '미명시')) +
      row('전형 단계', stages ? '<ol class="m-stages">' + stages + '</ol>' : '미명시') +
      '</dl></section>';

    var docs = (co.required_docs || []).map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('');
    sections += '<section class="m-section"><h3 class="m-sec-title"><span class="m-sec-no">05</span>필수 서류</h3>' +
      (docs ? '<ul class="m-list">' + docs + '</ul>' : '<p class="m-sec-note">미명시</p>') + '</section>';

    function formatChecklistItem(raw) {
      var s = String(raw || '').trim();
      var colonIdx = s.indexOf(': ');
      if (colonIdx > 0 && colonIdx <= 22) {
        var title = s.slice(0, colonIdx).trim();
        var rest = s.slice(colonIdx + 2).trim();
        var dots = rest.split('·').map(function (p) { return p.trim(); }).filter(Boolean);
        if (dots.length >= 2) {
          return '<span class="check-main">' + esc(title) + '</span>' +
            '<span class="check-chips">' + dots.map(function (d) { return '<span class="check-chip">' + esc(d) + '</span>'; }).join('') + '</span>';
        }
        return '<span class="check-main">' + esc(title) + '</span>' +
          '<span class="check-sub">' + esc(rest) + '</span>';
      }
      var commaIdx = s.indexOf(', ');
      if (commaIdx > 6 && commaIdx < s.length - 4) {
        var head = s.slice(0, commaIdx).trim();
        var tail = s.slice(commaIdx + 2).trim();
        return '<span class="check-main">' + esc(head) + '</span>' +
          '<span class="check-sub">' + esc(tail) + '</span>';
      }
      var html = esc(s).replace(/\(([^)]+)\)/g, '<span class="check-paren">($1)</span>');
      return '<span class="check-main">' + html + '</span>';
    }

    var checkRows = checklist.map(function (c, i) {
      return '<label class="check-row"><input type="checkbox" data-check="' + i + '"' + (checked.has(i) ? ' checked' : '') + ' />' +
        '<span class="check-box" aria-hidden="true"></span>' +
        '<span class="check-text">' + formatChecklistItem(c) + '</span></label>';
    }).join('');
    sections += '<section class="m-section"><h3 class="m-sec-title"><span class="m-sec-no">06</span>체크리스트 <span class="check-count" id="modalCheckCount">' + checkedCount + ' / ' + checklist.length + '</span></h3>' +
      '<p class="m-sec-note">체크한 항목은 이 브라우저에 저장됩니다.</p>' +
      (checkRows ? '<div class="checklist">' + checkRows + '</div>' : '<p class="m-sec-note">체크리스트가 제공되지 않았습니다.</p>') +
      '</section>';

    sections += '<section class="m-section"><h3 class="m-sec-title"><span class="m-sec-no">07</span>주의사항 · 근거</h3><dl class="spec">' +
      row('주의사항', esc(co.notes || '미명시')) +
      row('규격 근거', esc(co.spec_basis || '미명시')) +
      '</dl></section>';

    var src = (co.source_urls || []).map(function (s) {
      return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer"><span>' + esc(s.label || s.url) + ' ↗</span><span class="url">' + esc(s.url) + '</span></a></li>';
    }).join('');
    if (co.homepage_url) {
      src += '<li><a href="' + esc(co.homepage_url) + '" target="_blank" rel="noopener noreferrer"><span>사무소 홈페이지 ↗</span><span class="url">' + esc(co.homepage_url) + '</span></a></li>';
    }
    sections += '<section class="m-section"><h3 class="m-sec-title"><span class="m-sec-no">08</span>출처</h3><ul class="m-sources">' + src + '</ul>' +
      '<p class="m-copy">© ' + esc(co.name || co.short_name) + ' · 본 항목의 상호 및 채용 공고 내용의 저작권과 권리는 해당 사무소 및 원 게시처에 있습니다.</p>' +
      '</section>';

    var head = '<header class="m-head">' +
      '<div class="m-toprow">' +
        '<div class="m-badges">' + badges + '</div>' +
        '<div class="m-head-actions">' +
          '<button type="button" class="m-fav" data-modal-fav="' + esc(co.id) + '" aria-pressed="' + (fav ? 'true' : 'false') + '" title="즐겨찾기">' + starSvg() + '<span class="fav-label">' + (fav ? '즐겨찾기 해제' : '즐겨찾기') + '</span></button>' +
          '<button type="button" class="m-close" data-close aria-label="닫기">닫기 ✕</button>' +
        '</div>' +
      '</div>' +
      '<h2 class="m-title" id="modalTitle">' + esc(co.name) + '</h2>' +
      (co.short_name && co.short_name !== co.name ? '<p class="m-fullname">' + esc(co.short_name) + '</p>' : '') +
      (co.notable_info ? '<p class="m-notable">' + esc(co.notable_info) + '</p>' : '') +
      '<p class="m-notice">' + esc(co.notice_title) + '</p>' +
      (isFallback
        ? '<div class="m-period-bar"><span class="m-period-k">지원 기간</span><span class="m-period-v">' + esc(co.notice_year || '공고 미확인') + '</span></div>'
        : '<div class="m-period-bar"><span class="m-period-k">지원 기간</span><span class="m-period-v">' + esc(co.notice_period) + '</span>' +
          (co.notice_year ? '<span class="m-period-sub">' + esc(co.notice_year) + '</span>' : '') + '</div>') +
      '</header>';

    var ex = getExtra(co.id);
    var exSrc = (window.ARCH_EXTRA_DATA && window.ARCH_EXTRA_DATA.source) || {};
    var compHtml = '';
    if (ex.y1 || ex.employees || ex.hire) {
      compHtml = '<div class="comp-strip-wrap">' +
        '<div class="comp-strip-head">' +
          '<span class="comp-strip-title">연봉 · 채용 인원 · 규모</span>' +
          (exSrc.url ? '<a class="comp-src-link" href="' + esc(exSrc.url) + '" target="_blank" rel="noopener noreferrer">ArchivLab 연봉 DB ↗</a>' : '') +
        '</div>' +
        '<div class="comp-strip">' +
          '<div class="comp-cell"><span class="comp-k">1년차 (세전)</span><span class="comp-v">' + esc(ex.y1 ? ex.y1 + '만' : '미공개') + '</span></div>' +
          '<div class="comp-cell"><span class="comp-k">5년차</span><span class="comp-v">' + esc(ex.y5 ? ex.y5 + '만' : '미공개') + '</span></div>' +
          '<div class="comp-cell"><span class="comp-k">10년차</span><span class="comp-v">' + esc(ex.y10 ? ex.y10 + '만' : '미공개') + '</span></div>' +
          '<div class="comp-cell is-hire"><span class="comp-k">채용 인원</span><span class="comp-v">' + esc(ex.hire || '미공개') + '</span>' + (ex.hire_note ? '<span class="comp-sub">' + esc(ex.hire_note) + '</span>' : '') + '</div>' +
          '<div class="comp-cell"><span class="comp-k">재직 인원 (참고)</span><span class="comp-v">' + esc(ex.employees ? ex.employees.toLocaleString('ko-KR') + '명' : '미확인') + '</span></div>' +
        '</div>' +
        '<p class="comp-note">' + esc(ex.note ? ex.note + ' · ' : '') + '현직자 제보 기반 참고값이며 실제 수령액과 다를 수 있습니다.</p>' +
      '</div>';
    }

    return head +
      '<div class="m-actions">' + actions + '</div>' +
      stageFlowHtml +
      compHtml +
      '<p class="m-status">' + esc(co.notice_status || '') + '</p>' +
      '<div class="m-body">' + sections +
        '<div class="m-foot"><button type="button" class="btn-outline" data-close>닫기</button></div>' +
      '</div>';
  }

  function openModal(id) {
    var item = null;
    state.items.forEach(function (it) { if (it.co.id === id) item = it; });
    if (!item && state.tab === 'timeline') {
      allTimelineItems().forEach(function (it) { if (it.co.id === id) item = it; });
    }
    if (!item) return;
    state.modalId = id;
    state.lastFocus = document.activeElement;
    modalPanel.innerHTML = modalHTML(item);
    modal.hidden = false;
    document.body.classList.add('modal-open');
    modalPanel.scrollTop = 0;
    var closeBtn = modalPanel.querySelector('.m-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    modalPanel.innerHTML = '';
    state.modalId = null;
    document.body.classList.remove('modal-open');
    var lf = state.lastFocus;
    state.lastFocus = null;
    if (lf && typeof lf.focus === 'function' && document.contains(lf)) {
      try { lf.focus(); } catch (e) {}
    }
  }

  /* ------------------------------------------------------------
     Drawer (mobile filters)
     ------------------------------------------------------------ */
  function openDrawer() {
    document.body.classList.add('drawer-open');
    $('#drawerBackdrop').hidden = false;
  }
  function closeDrawer() {
    document.body.classList.remove('drawer-open');
    $('#drawerBackdrop').hidden = true;
  }

  /* ------------------------------------------------------------
     Theme
     ------------------------------------------------------------ */
  function applyThemeLabel() {
    var light = document.documentElement.getAttribute('data-theme') === 'light';
    var b = $('#themeToggle');
    if (b) b.textContent = light ? '다크 모드' : '라이트 모드';
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', light ? '#FFFFFF' : '#000000');
  }

  /* ------------------------------------------------------------
     Splash (1.6s cover motion graphic)
     ------------------------------------------------------------ */
  var splash = $('#splash');
  var splashTimers = [];
  var reduceMq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  function isReduced() { return !!(reduceMq && reduceMq.matches); }
  function clearSplashTimers() {
    splashTimers.forEach(function (t) { clearTimeout(t); });
    splashTimers = [];
  }
  function endSplash() {
    clearSplashTimers();
    if (!splash.classList.contains('is-play')) return;
    splash.classList.add('is-exit');
    splashTimers.push(setTimeout(function () {
      splash.classList.remove('is-play', 'is-exit');
      splash.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('splash-on');
    }, isReduced() ? 220 : 400));
  }
  function startSplash() {
    clearSplashTimers();
    splash.classList.remove('is-exit');
    splash.classList.remove('is-play');
    void splash.offsetWidth;
    splash.classList.add('is-play');
    splash.setAttribute('aria-hidden', 'false');
    document.body.classList.add('splash-on');
    splashTimers.push(setTimeout(endSplash, isReduced() ? 500 : 1600));
  }

  /* ------------------------------------------------------------
     Event wiring
     ------------------------------------------------------------ */
  var searchInput = $('#searchInput');

  searchInput.addEventListener('input', function () {
    state.query = searchInput.value;
    update();
  });
  $('#searchClear').addEventListener('click', function () {
    searchInput.value = '';
    state.query = '';
    update();
    searchInput.focus();
  });
  $('#sortSelect').addEventListener('change', function () {
    state.sort = $('#sortSelect').value;
    update();
  });
  var favOnlyBtn = $('#favOnlyToggle');
  if (favOnlyBtn) {
    favOnlyBtn.addEventListener('click', function () {
      state.favOnly = !state.favOnly;
      update();
    });
  }

  $('#filterGroups').addEventListener('change', function (e) {
    var input = e.target && e.target.closest ? e.target.closest('input[data-fkey]') : null;
    if (!input) return;
    var key = input.getAttribute('data-fkey');
    var val = input.getAttribute('data-fval');
    if (!state.filters[key]) state.filters[key] = new Set();
    if (input.checked) state.filters[key].add(val);
    else state.filters[key].delete(val);
    if (!state.filters[key].size) delete state.filters[key];
    update();
  });

  $('#stats').addEventListener('click', function (e) {
    var btn = e.target && e.target.closest ? e.target.closest('button[data-stat]') : null;
    if (!btn) return;
    var action = btn.getAttribute('data-stat');
    if (action === 'all') { resetAll(); return; }
    if (action === 'favs') { state.favOnly = !state.favOnly; update(); return; }
    if (action.indexOf('scale:') === 0) { toggleSingleFilter('scale', action.slice(6)); return; }
    if (action.indexOf('cohort:') === 0) { toggleSingleFilter('cohort', action.slice(7)); return; }
    if (action.indexOf('open:') === 0) { toggleSingleFilter('open_state', action.slice(5)); return; }
  });

  $('#tabbar').addEventListener('click', function (e) {
    var btn = e.target && e.target.closest ? e.target.closest('button[data-tab]') : null;
    if (!btn) return;
    var id = btn.getAttribute('data-tab');
    if (id === state.tab) return;
    switchTab(id);
  });

  var tlHostEl = document.getElementById('timelineView');
  if (tlHostEl) {
    tlHostEl.addEventListener('click', function (e) {
      var fp = e.target.closest ? e.target.closest('[data-tl]') : null;
      if (fp) {
        tlFilter = fp.getAttribute('data-tl');
        renderTimeline();
        return;
      }
      var row = e.target.closest ? e.target.closest('[data-tl-id]') : null;
      if (row) {
        openModal(row.getAttribute('data-tl-id'));
      }
    });
  }

  $('#grid').addEventListener('click', function (e) {
    var fav = e.target.closest ? e.target.closest('[data-fav]') : null;
    if (fav) {
      e.stopPropagation();
      toggleFav(fav.getAttribute('data-fav'));
      return;
    }
    if (e.target.closest && e.target.closest('a[href]')) return;
    var card = e.target.closest ? e.target.closest('.card') : null;
    if (card) openModal(card.getAttribute('data-id'));
  });
  $('#grid').addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    if (e.target.closest && e.target.closest('[data-fav]')) return;
    var card = e.target.closest ? e.target.closest('.card') : null;
    if (card) {
      e.preventDefault();
      openModal(card.getAttribute('data-id'));
    }
  });

  modal.addEventListener('click', function (e) {
    if (e.target === modal) { closeModal(); return; }
    var close = e.target.closest ? e.target.closest('[data-close]') : null;
    if (close) { closeModal(); return; }
    var fav = e.target.closest ? e.target.closest('[data-modal-fav]') : null;
    if (fav) { toggleFav(fav.getAttribute('data-modal-fav')); return; }
  });
  modal.addEventListener('change', function (e) {
    var cb = e.target;
    if (!cb || !cb.hasAttribute || !cb.hasAttribute('data-check')) return;
    var item = null;
    state.items.forEach(function (it) { if (it.co.id === state.modalId) item = it; });
    if (!item) return;
    var total = (item.co.checklist || []).length;
    var idx = Number(cb.getAttribute('data-check'));
    var set = loadChecklist(item.co.id);
    if (cb.checked) set.add(idx); else set.delete(idx);
    saveChecklist(item.co.id, set);
    var cnt = modalPanel.querySelector('#modalCheckCount');
    if (cnt) cnt.textContent = set.size + ' / ' + total;
  });

  ['resetFiltersTop', 'resetFiltersBottom', 'emptyReset'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener('click', resetAll);
  });

  var toggleAllBtn = document.getElementById('toggleAllFilters');
  if (toggleAllBtn) {
    toggleAllBtn.addEventListener('click', function () {
      var groups = document.querySelectorAll('#filterGroups details.fgroup');
      var anyClosed = false;
      for (var i = 0; i < groups.length; i++) {
        if (!groups[i].open) { anyClosed = true; break; }
      }
      for (var j = 0; j < groups.length; j++) {
        groups[j].open = anyClosed;
      }
      syncToggleAllBtn();
    });
  }
  $('#filterGroups').addEventListener('toggle', syncToggleAllBtn, true);

  $('#openDrawer').addEventListener('click', openDrawer);
  $('#closeDrawer').addEventListener('click', closeDrawer);
  $('#drawerBackdrop').addEventListener('click', closeDrawer);

  $('#replaySplash').addEventListener('click', startSplash);
  $('#splashSkip').addEventListener('click', endSplash);

  $('#themeToggle').addEventListener('click', function () {
    var light = document.documentElement.getAttribute('data-theme') === 'light';
    var next = light ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem(KEY_THEME, next); } catch (e) {}
    applyThemeLabel();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' || e.key === 'Esc') {
      if (!modal.hidden) { closeModal(); return; }
      if (document.body.classList.contains('drawer-open')) { closeDrawer(); return; }
      if (searchInput.value) {
        searchInput.value = '';
        state.query = '';
        update();
        searchInput.blur();
      }
      return;
    }
    if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      var t = e.target;
      var tag = t && t.tagName ? t.tagName : '';
      var typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable);
      if (!typing && modal.hidden) {
        e.preventDefault();
        searchInput.focus();
      }
    }
  });

  /* ------------------------------------------------------------
     Boot
     ------------------------------------------------------------ */
  function init() {
    applyThemeLabel();
    // The splash starts visible via class "is-play" in the HTML; schedule its exit.
    document.body.classList.add('splash-on');
    splashTimers.push(setTimeout(endSplash, isReduced() ? 500 : 1600));

    var tabs = availableTabs();
    if (!tabs.length) {
      $('#heroSub').textContent = '데이터를 불러오지 못했습니다.';
      return;
    }
    if (!tabs.some(function (t) { return t.id === state.tab; })) state.tab = tabs[0].id;
    loadDataset();
  }

  init();
})();
