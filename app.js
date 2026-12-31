/* ==========================================================================
 * MITRA — Report-Centric Linear Flow Edition
 * Screens: Splash · 홈 · 리포트(주간 리듬 + 보관함) · 1분 확인 · 흐름도 1→2→3 → 종합 리포트
 * Zero circles/dots in cards · Zero nested boxes · Slim 48px/88px chrome
 * ========================================================================== */

(function () {
  const DATA = window.MITRA_DATA;
  if (!DATA || !Array.isArray(DATA.conversations) || !DATA.conversations.length) {
    document.getElementById('mitra-shell').innerHTML =
      '<p class="load-error" role="alert">대화를 불러오지 못했어요. 인터넷 연결을 확인하고 새로고침해 주세요.</p>';
    return;
  }

  const ICONS = {
    back: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>`,
    chevronRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>`,
    chevronLeft: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>`,
    chevronDown: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`,
    chevronUp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 15l-6-6-6 6"/></svg>`,
    close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg>`,
    sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
    moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
    home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/></svg>`,
    report: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19h16M7 15v-4M12 15V7M17 15v-6"/></svg>`,
    copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 9l-4 3 4 3M16 9l4 3-4 3M13 6l-2 12"/></svg>`,
    arrowRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`
  };

  const GRAPH_STORAGE_KEY = 'mitra_graph_personal_v1';

  function loadGraphPersonalScripts() {
    try {
      const raw = localStorage.getItem(GRAPH_STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function saveGraphPersonalScripts(map) {
    try {
      localStorage.setItem(GRAPH_STORAGE_KEY, JSON.stringify(map));
    } catch (_) {}
  }

  function loadTheme() {
    try { return localStorage.getItem('mitra_theme') === 'dark' ? 'dark' : 'light'; } catch (_) { return 'light'; }
  }

  // 840px 이상이면 그래프와 상세를 나란히 둔다 (Android 의 expanded 너비 기준)
  const wideQuery = window.matchMedia('(min-width: 840px)');
  function isWide() { return wideQuery.matches; }

  const state = {
    screen: 'splash',          // 'splash' | 'home' | 'reports' | 'verify' | 'review'
    returnScreen: 'home',      // 'home' | 'reports'
    theme: loadTheme(),
    conversations: [
      ...DATA.conversations,
      ...(window.MITRA_CORPUS_CONVERSATIONS || [])
    ].map(c => ({
      ...c,
      allScenes: c.scenes,       // 분석 원본. scenes 는 화자 확인 결과로 다시 만든다
      speakerAssign: {},         // { [utteranceId]: 'me' | 'other' | 'unsure' }
      intentText: c.defaultIntent
    })),
    activeConvId: null,
    corpusOpen: false,
    corpusTopicFilter: '전체',
    reportListFilter: 'showcase', // 'showcase' | 'all'

    // Optional 1-min Verify
    deIdRevealed: false,
    verifyShowAll: false,
    verifyDetailsOpen: false,

    // Review (3-Step Flow Deck | Report)
    reviewMode: 'flow',        // 'flow' | 'report'
    sceneIdx: 0,
    deckPage: 0,               // 0: graph | 1: principles | 2: examples
    deckEditing: false,
    deckSaveNotice: '',
    deckOrigin: 'graph',       // 원칙 화면을 연 곳: 'graph' | 'report'
    drafts: {},                // 저장하지 않은 문장 { [sceneId]: text }
    verifyNext: 'flow',        // 화자 확인 뒤 갈 곳: 'flow' | 'report'
    verifyFrom: null,          // 'report' 면 다시 확인하러 온 것
    visitedByConv: {},         // { [convId]: { [sceneId]: true } }
    graphPersonalByScene: loadGraphPersonalScripts(),
    reviewedScenesThisSession: {},
    selectedArcIdx: 0,
    reportSections: { intent: false, export: false },

    // Weekly Rhythm (shown inside Root 리포트 hub)
    weeklyRhythm: (DATA.weeklyRhythm || []).map(w => ({
      ...w,
      days: w.days.map(d => ({ ...d }))
    })),
    rhythmWeekIdx: 0,
    selectedRhythmDayIdx: 3,

    // JSON Drawer & Toast
    jsonOpen: false,
    jsonTab: 'payload'
  };

  let toastTimer = null;
  let lastDeckScrollTops = [0, 0, 0];

  // 'blocked': 상대의 방어·중단이 뒤따른 지점 / 'look': 말 겹침·침묵만 감지된 순간
  function isBlocked(sc) { return sc.severity !== 'look'; }
  function hasBlocked(conv) { return conv.scenes.some(isBlocked); }
  function pointName(conv) { return hasBlocked(conv) ? '막힌 지점' : '살펴볼 순간'; }
  function anchorLineFor(sc) {
    const g = sc.graph || {};
    if (g.anchorText) return g.anchorText.replace(/^지점 \d+/, `지점 ${sc.index}`);
    return `지점 ${sc.index} · ${sc.stamp} — ${sc.mineText}`;
  }
  function pendingSpeakers(conv) {
    return conv.utterances.filter(u => u.speaker === 'unknown' && !conv.speakerAssign[u.id]);
  }
  function resolvedSpeaker(conv, u) {
    return u.speaker === 'unknown' ? (conv.speakerAssign[u.id] || 'unconfirmed') : u.speaker;
  }
  // '상대'·'모름'으로 지정한 발화는 내 막힌 지점에서 뺀다
  function applySpeakerAssignments(conv) {
    const notMine = new Set(conv.utterances
      .filter(u => u.speaker === 'unknown' && conv.speakerAssign[u.id] !== 'me')
      .map(u => u.at));
    conv.speakerChanged = notMine.size > 0;
    conv.scenes = conv.allScenes.filter(s => !notMine.has(s.stamp)).map((s, i) => ({ ...s, index: i + 1 }));
    conv.dialogueTurns = conv.dialogueTurns.map(t => {
      const n = conv.scenes.findIndex(s => s.stamp === t.at);
      const { sceneIdx, ...turn } = t;
      return n >= 0 ? { ...turn, sceneIdx: n } : turn;
    });
  }
  function getSourceList(conv) {
    const all = conv.scenes.flatMap(s => getScenePrinciples(s).map(x => x.source));
    return Array.from(new Set(all));
  }
  function isReviewDone(conv) {
    return conv.scenes.length > 0 && getVisitedCount(conv) >= conv.scenes.length;
  }

  function fmtLength(d) {
    const [m, s] = String(d).split(':').map(Number);
    return s ? `${m}분 ${s}초` : `${m}분`;
  }
  function fmtWhen(at) {
    const m = /^(\d{1,2}):(\d{2})$/.exec(at);
    if (!m) return at.replace(/^(\d+)\.(\d+)$/, (_, a, b) => `${+a}월 ${+b}일`);
    const h = Number(m[1]);
    return `${h < 12 ? '오전' : '오후'} ${h % 12 || 12}:${m[2]}`;
  }

  function activeConv() {
    return state.conversations.find(c => c.id === state.activeConvId) || state.conversations[0];
  }

  function activeScene(conv) {
    const c = conv || activeConv();
    return c.scenes[state.sceneIdx] || c.scenes[0];
  }

  // 화면을 다시 그리지 않아야 입력 중인 글이 지워지지 않는다
  function showToast(msg, ms = 1800) {
    let el = document.getElementById('app-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'app-toast';
      el.setAttribute('role', 'status');
      document.body.appendChild(el);
    }
    el.className = 'app-toast';
    el.textContent = msg;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.className = 'is-hidden'; el.textContent = ''; }, ms);
  }

  function escHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function escapeRegExp(s) {
    return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function stripQuotes(str) {
    return String(str || '').trim().replace(/^[“"]+|[”"]+$/g, '');
  }

  function cleanEstTag(str) {
    return String(str || '').replace(/\s*[\(\[]추정[\)\]]\s*/g, '').trim();
  }

  function getSceneStandardScript(sc) {
    if (sc.graph && sc.graph.standardScript) return sc.graph.standardScript;
    return stripQuotes(sc.suggestText);
  }

  function getScenePersonalScript(sc) {
    const saved = (state.graphPersonalByScene && state.graphPersonalByScene[sc.id]) || '';
    if (saved.trim()) return saved.trim();
    if (sc.graph && sc.graph.friendlyScript) return sc.graph.friendlyScript;
    return getSceneStandardScript(sc);
  }

  function draftOrSaved(sc) {
    const draft = state.drafts[sc.id];
    return draft === undefined ? getScenePersonalScript(sc) : draft;
  }

  function getSavedCustomForConv(conv) {
    const found = [];
    (conv.scenes || []).forEach(sc => {
      const txt = (state.graphPersonalByScene && state.graphPersonalByScene[sc.id]) || '';
      if (txt.trim()) found.push({ scene: sc, text: txt.trim() });
    });
    return found;
  }

  function getTotalSavedCustomCount() {
    return Object.values(state.graphPersonalByScene || {}).filter(v => String(v || '').trim()).length;
  }

  function getScenePrinciples(sc) {
    const g = sc.graph || {};
    if (Array.isArray(g.principles) && g.principles.length) return g.principles;
    return [{ title: sc.suggestLabel, source: sc.sourceFull, why: sc.sourceSummary }];
  }

  function renderHighlightedQuote(text, phrase) {
    const raw = String(text || '');
    const target = String(phrase || '').trim();
    if (!target || !raw.includes(target)) return escHtml(raw);
    const idx = raw.indexOf(target);
    const before = raw.slice(0, idx);
    const match = raw.slice(idx, idx + target.length);
    const after = raw.slice(idx + target.length);
    return `${escHtml(before)}<span class="flow-quote-mark">${escHtml(match)}</span>${escHtml(after)}`;
  }

  function renderRedHighlightedQuote(text, phrase) {
    const raw = String(text || '');
    const target = String(phrase || '').trim();
    if (!target || !raw.includes(target)) return escHtml(raw);
    const idx = raw.indexOf(target);
    const before = raw.slice(0, idx);
    const match = raw.slice(idx, idx + target.length);
    const after = raw.slice(idx + target.length);
    return `${escHtml(before)}<span class="v2-quote-mark-red">${escHtml(match)}</span>${escHtml(after)}`;
  }

  function getVisitedMap(convId) {
    if (!state.visitedByConv[convId]) state.visitedByConv[convId] = {};
    return state.visitedByConv[convId];
  }

  function getVisitedCount(conv) {
    const map = getVisitedMap(conv.id);
    return (conv.scenes || []).filter(sc => !!map[sc.id]).length;
  }

  function markProblemVisited(convId, sceneId) {
    const map = getVisitedMap(convId);
    map[sceneId] = true;
    const conv = state.conversations.find(c => c.id === convId);
    if (conv) countReviewIfDone(conv);
  }

  function getSurroundingTurns(conv, sc) {
    const turns = conv.dialogueTurns || [];
    const targetIdx = turns.findIndex(t => t.sceneIdx === sc.index - 1);
    if (targetIdx < 0) return [];
    const start = Math.max(0, targetIdx - 1);
    const end = Math.min(turns.length, targetIdx + 2);
    return turns.slice(start, end).map((t, offset) => ({
      ...t,
      isCurrent: start + offset === targetIdx
    }));
  }

  function highlightMasked(conv, text, isRevealed) {
    const tokens = [];
    let working = String(text);
    conv.redactions.forEach((r, idx) => {
      const marker = `__MITRA_TOK_${idx}__`;
      if (isRevealed) {
        const re = new RegExp(escapeRegExp(r.raw), 'g');
        if (re.test(working)) {
          working = working.replace(re, marker);
          tokens.push({ marker, html: `<span class="raw-token-exposed">${escHtml(r.raw)}</span>` });
        }
      } else {
        const bracketed = r.masked.startsWith('[') ? r.masked : `[${r.masked}]`;
        const reB = new RegExp(escapeRegExp(bracketed), 'g');
        if (reB.test(working)) {
          working = working.replace(reB, marker);
          tokens.push({ marker, html: `<span class="redacted-token">${escHtml(bracketed)}</span>` });
        } else if (!r.masked.startsWith('[')) {
          const reBare = new RegExp(escapeRegExp(r.masked), 'g');
          if (reBare.test(working)) {
            working = working.replace(reBare, marker);
            tokens.push({ marker, html: `<span class="redacted-token">[${escHtml(r.masked)}]</span>` });
          }
        }
      }
    });
    let safe = escHtml(working);
    tokens.forEach(t => { safe = safe.split(t.marker).join(t.html); });
    return safe;
  }

  function getRedactionSummary(conv) {
    const counts = {};
    conv.redactions.forEach(r => { counts[r.kind] = (counts[r.kind] || 0) + 1; });
    return Object.entries(counts).map(([k, n]) => `${k} ${n}`).join(' · ');
  }

  function buildServerPayload(conv) {
    return {
      sessionHash: `sha256:${conv.sessionId}_anon`,
      duration: conv.duration,
      chapterCount: conv.chapters.length,
      redactedUtterances: conv.utterances.map(u => {
        const who = resolvedSpeaker(conv, u);
        const match = (u.speakerLabel || '').match(/([A-Z])$/);
        return {
          speaker: who === 'other' ? `person_${match ? match[1] : 'B'}` : who,
          startMs: u.startMs,
          text: u.maskedText
        };
      }),
      prosody: {
        pauseMs: conv.prosody.pauseMs,
        speechRateSylPerSec: conv.prosody.speechRateSylPerSec,
        overlapCount: conv.prosody.overlapCount
      },
      candidates: conv.scenes.map(sc => ({
        id: sc.id, at: sc.title, mine: sc.mineLabel, suggest: sc.suggestLabel, source: sc.sourceShort
      }))
    };
  }

  function buildReportPayload(conv) {
    const rep = conv.report || {};
    const savedCustom = getSavedCustomForConv(conv).map(x => ({
      scene: x.scene.index,
      at: x.scene.stamp,
      text: x.text
    }));
    return {
      sessionHash: `sha256:${conv.sessionId}_anon`,
      ...(conv.corpusId ? { corpusId: conv.corpusId } : {}),
      label: conv.label,
      duration: conv.duration,
      relation: conv.relation,
      chapterCount: conv.chapters.length,
      totalTurnCount: conv.totalTurnCount || conv.dialogueTurns.length,
      speakingShare: conv.speakerChanged ? null : (rep.speakingShare || null),
      prosody: {
        pauseMs: conv.prosody.pauseMs,
        speechRateSylPerSec: conv.prosody.speechRateSylPerSec,
        overlapCount: conv.prosody.overlapCount
      },
      intentText: conv.intentText,
      headline: rep.headline || '',
      perceivedImpact: rep.perceivedImpact || '',
      keyAlternative: rep.keyAlternative || '',
      savedAlternatives: savedCustom,
      strengths: rep.strengths || [],
      turningPoints: conv.scenes.map(s => ({
        index: s.index, kind: isBlocked(s) ? 'blocked' : 'look', at: s.stamp, title: s.title, mine: s.mineLabel, suggest: s.suggestLabel, source: s.sourceShort
      })),
      nextExperiment: rep.nextExperiment || '',
      sources: getSourceList(conv)
    };
  }

  function copyReportSummary(conv) {
    const rep = conv.report;
    if (!rep) return;
    const savedCustom = getSavedCustomForConv(conv);
    const altLine = savedCustom.length
      ? `내가 저장한 대안 표현: “${savedCustom[0].text}”`
      : `다르게 열어볼 한 문장: ${rep.keyAlternative}`;
    const text = [
      `[MITRA 대화 종합 리포트] ${conv.label} (${conv.duration} · ${conv.relation})`,
      '',
      `요약: ${rep.headline}`,
      conv.speakerChanged ? '발화 균형: 화자 지정이 바뀌어 다시 분석 필요' : `발화 균형: 나 ${rep.speakingShare.mePct}% / 상대 ${rep.speakingShare.otherPct}%`,
      `대화 호흡: 최대 침묵 ${conv.prosody.pauseLabel} · 말 속도 ${conv.prosody.rateLabel} · 말 겹침 ${conv.prosody.overlapLabel}`,
      '',
      `내 의도: ${conv.intentText || '아직 적지 않음'}`,
      `[추정] 상대에게 들렸을 인상: ${rep.perceivedImpact}`,
      altLine,
      '',
      '잘 이어진 점:',
      ...(rep.strengths || []).map(st => `- (${st.at}) ${st.text}`),
      '',
      `다음 대화 실험: ${rep.nextExperiment}`
    ].join('\n');
    const fallback = () => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (_) {}
      document.body.removeChild(ta);
      showToast('리포트 요약을 복사했어요.');
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast('리포트 요약을 복사했어요.'), fallback);
    } else {
      fallback();
    }
  }

  // 내 대화 하나의 지점을 모두 보면 오늘 복기 1회로 센다
  function countReviewIfDone(conv) {
    if (conv.isCorpus || !isReviewDone(conv) || state.reviewedScenesThisSession[conv.id]) return;
    state.reviewedScenesThisSession[conv.id] = true;
    const week = state.weeklyRhythm[0];
    const today = week && week.days.find(d => d.isToday);
    if (!today) return;
    if (today.count === 0) week.streakDays += 1;
    today.count += 1;
    today.note = `오늘 · ${conv.label} 복기 완료`;
    week.avgLabel = `이번 주 ${week.days.reduce((n, d) => n + d.count, 0)}회 복기`;
  }

  function openConversation(convId, initialMode, fromScreen = 'home') {
    const conv = state.conversations.find(c => c.id === convId);
    if (!conv) return;
    ['verify:' + conv.id, `review:${conv.id}:flow`, `review:${conv.id}:report`].forEach(k => delete scrollMemory[k]);
    if ((lastViewKey || '').includes(conv.id)) lastViewKey = null;
    state.activeConvId = conv.id;
    state.returnScreen = fromScreen || 'home';
    state.sceneIdx = 0;
    state.deckPage = 0;
    state.deckEditing = false;
    state.deckSaveNotice = '';
    lastDeckScrollTops = [0, 0, 0];
    const arc = (conv.report && conv.report.chapterArc) || [];
    const peakIdx = arc.findIndex(item => item.level === 3);
    state.selectedArcIdx = peakIdx >= 0 ? peakIdx : 0;
    state.verifyShowAll = false;
    state.verifyDetailsOpen = false;
    state.verifyNext = initialMode === 'report' ? 'report' : 'flow';
    state.verifyFrom = null;
    state.deckOrigin = 'graph';
    state.reportSections = { intent: false, export: false };
    state.deIdRevealed = false;
    if (initialMode === 'report' && conv.status !== 'needs_verify') {
      state.reviewMode = 'report';
      state.screen = 'review';
    } else if (conv.status === 'needs_verify') {
      state.reviewMode = 'flow';
      state.screen = 'verify';
    } else if (conv.status === 'done') {
      state.reviewMode = initialMode || 'report';
      state.screen = 'review';
    } else {
      state.reviewMode = initialMode || 'flow';
      state.screen = 'review';
    }
    render();
  }

  /* ---------------- 뒤로 가기: 화면의 뒤로 버튼과 휴대폰의 뒤로 가기가 같은 길을 쓴다 ---------------- */
  function canGoBack() {
    return state.jsonOpen || ['reports', 'verify', 'review'].includes(state.screen);
  }

  function goBack() {
    if (state.jsonOpen) { closeJson(); return; }
    if (state.screen === 'review' && state.reviewMode === 'flow' && state.deckPage === 2) { goToDeckPage(1); return; }
    if (state.screen === 'review' && state.reviewMode === 'flow' && state.deckPage === 1) {
      if (state.deckOrigin !== 'report' && !isWide()) { goToDeckPage(0); return; }
      state.deckPage = 0;
      state.deckEditing = false;
      if (state.deckOrigin === 'report') state.reviewMode = 'report';
      else state.screen = state.returnScreen || 'home';
    } else if (state.screen === 'verify' && state.verifyFrom === 'report') {
      state.verifyFrom = null;
      state.reviewMode = 'report';
      state.screen = 'review';
    } else if (state.screen === 'reports') {
      state.screen = 'home';
    } else {
      state.deckEditing = false;
      state.screen = state.returnScreen || 'home';
    }
    render();
  }

  // 앱 안에서 돌아갈 곳이 있을 때만 방문 기록을 하나 쌓아 둔다
  let hasEntry = !!(window.history.state && window.history.state.mitra);
  let leavingEntry = false;
  function syncHistory() {
    if (leavingEntry) return;
    try {
      if (canGoBack() && !hasEntry) {
        window.history.pushState({ mitra: true }, '');
        hasEntry = true;
      } else if (!canGoBack() && hasEntry) {
        leavingEntry = true;
        window.history.back();
      }
    } catch (_) {}
  }
  window.addEventListener('popstate', () => {
    hasEntry = false;
    if (leavingEntry) leavingEntry = false;
    else if (canGoBack()) goBack();
    syncHistory();
  });

  function closeJson() {
    state.jsonOpen = false;
    render();
    const opener = document.querySelector(`[data-act="open-json"][data-tab="${state.jsonTab}"]`);
    if (opener) opener.focus({ preventScroll: true });
  }

  function getV2StatusLabel(sc, page) {
    if (page === 0) return '대화 그래프';
    return `지점 ${sc.index} · ${page === 1 ? '원칙' : '표현 예시'}`;
  }

  function getProgressPct() {
    if (state.screen === 'verify') return 25;
    if (state.reviewMode === 'report') return 100;
    return state.deckPage === 0 ? 33 : (state.deckPage === 1 ? 66 : 100);
  }

  function guideMessage(conv) {
    if (isReviewDone(conv)) return '모두 확인했어요';
    return hasBlocked(conv) ? '빨간 테두리 발화를 눌러 원칙과 표현 보기' : '표시된 발화를 눌러 원칙과 표현 보기';
  }

  function updateVisitedDOM(conv) {
    const msg = document.getElementById('v2-guide-msg');
    if (msg) msg.textContent = guideMessage(conv);
    const badge = document.getElementById('v2-visited-badge');
    const reportBtn = document.getElementById('v2-all-done-report');
    const count = getVisitedCount(conv);
    const total = conv.scenes.length;
    if (badge) badge.textContent = `${count} / ${total} 확인`;
    if (reportBtn) reportBtn.classList.toggle('is-hidden', count < total);
    const map = getVisitedMap(conv.id);
    document.querySelectorAll('.v2-problem-card').forEach(card => {
      const idx = Number(card.dataset.idx);
      const sc = conv.scenes[idx];
      if (!sc) return;
      const isVis = !!map[sc.id];
      card.classList.toggle('is-visited', isVis);
      const cta = card.querySelector('.v2-problem-cta');
      if (cta) cta.textContent = isVis ? '확인함 ✓' : '원칙 보기 →';
    });
  }

  function populateV2Problem(conv, idx) {
    const safeIdx = Math.max(0, Math.min(idx, conv.scenes.length - 1));
    state.sceneIdx = safeIdx;
    const sc = conv.scenes[safeIdx];
    const g = sc.graph || {};
    const principles = getScenePrinciples(sc);
    const standardText = getSceneStandardScript(sc);
    const personalText = getScenePersonalScript(sc);
    const anchorLine = anchorLineFor(sc);

    const titleEl = document.getElementById('v2-principles-title');
    const anchorEl = document.getElementById('v2-anchor-quote');
    const listEl = document.getElementById('v2-principles-list');
    const tipEl = document.getElementById('v2-principles-tip');
    const subEl = document.getElementById('v2-examples-sub');
    const stdLabelEl = document.getElementById('v2-standard-label');
    const stdQuoteEl = document.getElementById('v2-standard-quote');
    const perLabelEl = document.getElementById('v2-personal-label');
    const expQuoteEl = document.getElementById('v2-expected-quote');
    const quoteView = document.getElementById('deck-friend-view');
    const saveNotice = document.getElementById('deck-save-notice');

    if (titleEl) titleEl.innerHTML = `이 지점에서 적용할 원칙 ${principles.length}가지`;
    if (anchorEl) {
      anchorEl.textContent = anchorLine;
      anchorEl.classList.toggle('is-look', !isBlocked(sc));
    }
    const reasonEl = document.getElementById('v2-reason');
    if (reasonEl) reasonEl.textContent = `왜 골랐나 [추정] · ${g.takeawayNote || ''}`;
    if (listEl) {
      listEl.innerHTML = principles.map((p, i) => `
        <article class="v2-paper-card">
          <div class="v2-card-source">${escHtml(p.source)}</div>
          <h3 class="v2-card-heading">${i + 1}. ${escHtml(p.title)}</h3>
          <p class="v2-card-body">${escHtml(p.why)}</p>
        </article>
      `).join('');
    }
    if (tipEl) tipEl.textContent = g.actionTips || '';
    if (subEl) subEl.textContent = g.structureLine || sc.suggestLabel;
    const saidEl = document.getElementById('v2-said-quote');
    if (saidEl) saidEl.innerHTML = renderRedHighlightedQuote(sc.mineText, g.highlightPhrase);
    if (stdLabelEl) stdLabelEl.textContent = g.standardLabel || '차분한 표현';
    if (stdQuoteEl) stdQuoteEl.textContent = `“${standardText}”`;
    if (perLabelEl) perLabelEl.textContent = g.personalLabel || '내 말투 표현';
    if (expQuoteEl) expQuoteEl.textContent = g.principleExpected || g.principleExpectedCard || '';

    state.deckEditing = false;
    state.deckSaveNotice = '';
    setDeckEditing(false);
    if (saveNotice) saveNotice.classList.add('is-hidden');
    if (quoteView) quoteView.textContent = `“${personalText}”`;

    const pPage = document.getElementById('principlesPage');
    const ePage = document.getElementById('examplesPage');
    if (pPage) pPage.scrollTop = 0;
    if (ePage) ePage.scrollTop = 0;
    lastDeckScrollTops[1] = 0;
    lastDeckScrollTops[2] = 0;
  }

  function syncDeckInert() {
    document.querySelectorAll('.v2-deck-page').forEach((el, i) => { el.inert = i !== state.deckPage && !(i === 0 && isWide()); });
    const shell = document.getElementById('flow-shell');
    if (shell) shell.dataset.page = state.deckPage;
    document.querySelectorAll('#graphPage .v2-problem-card').forEach((el, i) => {
      const on = isWide() && state.deckPage > 0 && i === state.sceneIdx;
      el.classList.toggle('is-current', on);
      if (on) el.setAttribute('aria-current', 'true'); else el.removeAttribute('aria-current');
    });
  }

  // 넓은 화면에서는 그래프가 늘 보이므로, 표현 예시 다음은 '다음 지점'이다
  function afterExamples() {
    const conv = activeConv();
    if (!isWide()) return { label: '그래프 ↺', name: '대화 그래프로 돌아가기', go: () => goToDeckPage(0) };
    const map = getVisitedMap(conv.id);
    const next = conv.scenes.findIndex(s => !map[s.id]);
    if (next < 0) return { label: '리포트 →', name: '대화 리포트 보기', go: () => { state.reviewMode = 'report'; state.deckPage = 0; render(); } };
    return { label: '다음 지점 →', name: `${pointName(conv)} ${next + 1} 보기`, go: () => openProblem(next) };
  }

  function openProblem(idx) {
    const conv = activeConv();
    state.deckOrigin = 'graph';
    populateV2Problem(conv, idx);
    markProblemVisited(conv.id, conv.scenes[idx].id);
    updateVisitedDOM(conv);
    goToDeckPage(1, true);
    const card = document.getElementById(`problem-${idx + 1}`);
    if (isWide() && card) card.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }

  function goToDeckPage(targetPage, animateSheen = true) {
    const conv = activeConv();
    const sc = activeScene(conv);
    const target = Math.max(0, Math.min(2, targetPage));
    const prev = state.deckPage;
    if (target !== 2 && state.deckEditing) setDeckEditing(false);
    if (target === 0) state.deckOrigin = 'graph';
    const dir = target - prev;
    state.deckPage = target;

    const track = document.getElementById('deck-track');
    if (!track) {
      render();
      return;
    }

    track.style.transform = `translateX(-${target * 33.333333}%)`;
    syncDeckInert();

    if (animateSheen && dir !== 0) {
      const sheen = document.getElementById('deck-turn-sheen');
      if (sheen) {
        sheen.classList.remove('sweep-forward', 'sweep-back');
        void sheen.offsetWidth;
        sheen.classList.add(dir > 0 ? 'sweep-forward' : 'sweep-back');
      }
    }

    const fill = document.getElementById('review-progress-fill');
    if (fill) fill.style.width = `${getProgressPct()}%`;

    const topStatus = document.getElementById('v2-top-status');
    const guideBar = document.getElementById('v2-graph-guide');
    const detailBar = document.getElementById('v2-detail-nav');
    const prevBtn = document.getElementById('deck-prev-btn');
    const nextBtn = document.getElementById('deck-next-btn');
    const nextIconArrow = document.getElementById('next-icon-arrow');
    const nextTextGraph = document.getElementById('next-text-graph');
    const dotPrinciples = document.getElementById('dot-principles');
    const dotExamples = document.getElementById('dot-examples');
    const hint = document.getElementById('deck-next-hint');

    if (topStatus) topStatus.textContent = getV2StatusLabel(sc, target);

    if (target === 0) {
      if (guideBar) guideBar.classList.remove('is-hidden');
      if (detailBar) detailBar.classList.add('is-hidden');
    } else {
      if (guideBar) guideBar.classList.add('is-hidden');
      if (detailBar) detailBar.classList.remove('is-hidden');

      const isPrinciples = target === 1;
      const after = afterExamples();
      if (nextTextGraph) nextTextGraph.textContent = after.label;
      if (dotPrinciples) dotPrinciples.classList.toggle('is-active', isPrinciples);
      if (dotExamples) dotExamples.classList.toggle('is-active', !isPrinciples);
      if (hint) hint.textContent = isPrinciples ? '다음: 구체적인 표현 예시' : after.name;
      if (prevBtn) {
        prevBtn.disabled = false;
        prevBtn.setAttribute('aria-label', isPrinciples ? '대화 그래프로 돌아가기' : '적용할 원칙으로 돌아가기');
      }
      if (nextIconArrow) nextIconArrow.classList.toggle('is-hidden', !isPrinciples);
      if (nextTextGraph) nextTextGraph.classList.toggle('is-hidden', isPrinciples);
      if (nextBtn) {
        nextBtn.setAttribute('aria-label', isPrinciples ? '구체적인 표현 예시 보기' : after.name);
      }
    }
    focusDeckPage();
  }

  function focusDeckPage() {
    const page = document.querySelectorAll('.v2-deck-page')[state.deckPage];
    const el = state.deckPage === 0
      ? document.getElementById(`problem-${state.sceneIdx + 1}`)
      : page && page.querySelector('.v2-page-title');
    if (!el) return;
    if (state.deckPage !== 0) el.tabIndex = -1;
    el.focus({ preventScroll: true });
  }

  function themeGhostBtn() {
    const isLight = state.theme === 'light';
    return `
      <button type="button" class="ghost-icon-btn" data-act="toggle-theme" aria-label="${isLight ? '야간 모드로 전환' : '주간 모드로 전환'}" title="${isLight ? '야간 모드' : '주간 모드'}">
        ${isLight ? ICONS.moon : ICONS.sun}
      </button>
    `;
  }

  /* ---------------- Screen 01: Splash ---------------- */
  function viewSplash() {
    return `
      <div class="splash-view">
        <div class="splash-top">${themeGhostBtn()}</div>
        <div class="splash-center">
          <h1 class="splash-wordmark">MITRA</h1>
          <p class="splash-tagline m-keep">
            오늘의 대화를 흐름으로 돌아보고<br />
            나만의 대화 리포트를 차곡차곡 쌓아요
          </p>
          <span class="splash-privacy-line">원본 음성은 기기에만 보관됩니다</span>
        </div>
        <div class="splash-actions">
          <button type="button" class="btn-primary-pill" data-act="go-root" data-screen="home">시작하기</button>
          <button type="button" class="quiet-link-btn" data-act="go-root" data-screen="reports">대화 리포트 보기</button>
        </div>
      </div>
    `;
  }

  /* ---------------- Root Screen 1: Home ---------------- */
  function viewHome() {
    const showcase = state.conversations.filter(c => !c.isCorpus);
    const corpusAll = state.conversations.filter(c => c.isCorpus);
    const corpusTopics = ['전체', '건강·교육', '스포츠', '엔터테인먼트', '금융·과학·환경'];
    const filteredCorpus = state.corpusTopicFilter === '전체'
      ? corpusAll
      : corpusAll.filter(c => c.topicGroup === state.corpusTopicFilter);

    const hero = showcase.find(c => c.status === 'ready')
              || showcase.find(c => c.status === 'needs_verify')
              || showcase[0]
              || null;
    const rest = hero ? showcase.filter(c => c.id !== hero.id) : showcase;
    const nudgeNote = hero
      ? (hero.status === 'needs_verify'
          ? '약 1분 확인 후 대화 그래프로 이동'
          : isReviewDone(hero) ? '오늘은 여기까지 해도 충분해요'
          : `빨간 테두리 발화 ${hero.scenes.length}곳 · 원칙 + 표현 예시 + 리포트`)
      : '';

    return `
      <div class="app-view">
        <div class="app-scroll-area">
          <div class="screen-pad pane-grid is-home">
            ${hero ? `
              <section class="editorial-card hero-card" aria-label="오늘 돌아볼 대화">
                <div class="row-between">
                  <span class="m-label-accent">${isReviewDone(hero) ? '오늘 복기 완료 ✓' : '오늘 돌아볼 대화'}</span>
                  <span class="m-micro tnum" style="color: var(--ink-muted);">${fmtWhen(hero.recordedAt)} · ${fmtLength(hero.duration)}</span>
                </div>
                <div class="stack-xs" style="gap: 5px;">
                  <h1 class="m-display m-keep">${escHtml(hero.label)}</h1>
                  <p class="m-ui m-keep" style="color: var(--ink-secondary); margin: 0;">${escHtml(hero.relation)} · ${escHtml(hero.statusDetail.replace(`${hero.duration} · `, ''))}</p>
                </div>
                <button type="button" class="btn-primary-pill" data-act="open-conv" data-id="${hero.id}">
                  ${hero.status === 'needs_verify' ? '1분 확인하고 그래프 보기' : (isReviewDone(hero) ? '다시 보기' : '대화 그래프 보기')}
                </button>
                <p class="hero-nudge">${escHtml(nudgeNote)}</p>
              </section>
            ` : ''}

            <div class="pane-col">
            <section class="stack-xs" style="gap: 8px;" aria-label="지난 대화">
              <div class="row-between" style="padding: 0 2px;">
                <h2 class="m-section-title" style="color: var(--ink-secondary); font-weight: 600;">지난 대화</h2>
                <span class="m-mono" style="color: var(--ink-muted);">${rest.length}</span>
              </div>
              <div class="log-sheet">
                ${rest.map(c => {
                  const isVerify = c.status === 'needs_verify';
                  const isReady = c.status === 'ready';
                  const actionLabel = isReviewDone(c) ? '완료 ✓' : isVerify ? '1분 확인' : (isReady ? '복기' : '리포트');
                  return `
                    <button type="button" class="log-entry" data-act="open-conv" data-id="${c.id}">
                      <div class="stack-xs" style="min-width: 0; gap: 2px;">
                        <span class="log-title">${escHtml(c.label)}</span>
                        <span class="log-meta">${fmtWhen(c.recordedAt)} · ${escHtml(c.relation)} · ${fmtLength(c.duration)}</span>
                      </div>
                      <span class="log-action ${isReady || isVerify ? 'is-ready' : ''}">
                        ${actionLabel} ${ICONS.chevronRight}
                      </span>
                    </button>
                  `;
                }).join('')}
              </div>
            </section>

            ${corpusAll.length ? `
              <section class="stack-xs" style="gap: 8px;" aria-label="실제 대화 데이터셋">
                <button type="button" class="accordion-trigger" style="padding: 12px 2px; border-top: 1px solid var(--border-soft); border-bottom: 1px solid var(--border-soft);" data-act="toggle-corpus" aria-expanded="${state.corpusOpen}">
                  <div class="accordion-trigger-meta">
                    <span class="accordion-title" style="font-size: 0.875rem; color: var(--ink-secondary);">실제 대화 데이터셋 · ${corpusAll.length}건</span>
                    <span class="accordion-sub">비식별 한국어 일상 대화 코퍼스</span>
                  </div>
                  <span class="accordion-chevron">${state.corpusOpen ? ICONS.chevronUp : ICONS.chevronDown}</span>
                </button>
                ${state.corpusOpen ? `
                  <div class="stack-sm" style="gap: 10px;">
                    <div class="filter-bar-plain">
                      <div class="filter-scroll" role="tablist" aria-label="주제 필터">
                        ${corpusTopics.map(tp => `
                          <button type="button" role="tab" aria-selected="${state.corpusTopicFilter === tp}" class="filter-underline-tab ${state.corpusTopicFilter === tp ? 'is-active' : ''}" data-act="corpus-topic" data-val="${escHtml(tp)}">${escHtml(tp)}</button>
                        `).join('')}
                      </div>
                    </div>
                    <div class="log-sheet" style="border-top: 0;">
                      ${filteredCorpus.map(c => `
                        <button type="button" class="log-entry" data-act="open-conv" data-id="${c.id}">
                          <div class="stack-xs" style="min-width: 0; gap: 2px;">
                            <span class="log-title">${escHtml(c.label)}</span>
                            <span class="log-meta">${escHtml(c.topicLabel)} · ${fmtLength(c.duration)} · ${c.totalTurnCount}발화 · 겹침 ${escHtml(c.prosody.overlapLabel)}</span>
                          </div>
                          <span class="log-action is-ready">복기 ${ICONS.chevronRight}</span>
                        </button>
                      `).join('')}
                    </div>
                  </div>
                ` : ''}
              </section>
            ` : ''}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /* ---------------- Root Screen 2: Reports Hub ---------------- */
  function viewReports() {
    const currentWeek = state.weeklyRhythm[0];
    const week = state.weeklyRhythm[state.rhythmWeekIdx] || currentWeek;
    const maxCount = week ? Math.max(2, ...week.days.map(d => d.count)) : 2;
    const maxCurrentCount = currentWeek ? Math.max(2, ...currentWeek.days.map(d => d.count)) : 2;
    const goalPx = Math.round(((week ? week.goalPerDay : 1) / maxCount) * 104);
    const goalLineBottomPx = 30 + goalPx;
    const selectedDay = week ? (week.days[state.selectedRhythmDayIdx] || week.days[0]) : null;
    const canPrev = state.rhythmWeekIdx < state.weeklyRhythm.length - 1;
    const canNext = state.rhythmWeekIdx > 0;

    const featured = DATA.featuredReportInsight || {
      eyebrow: '반복된 패턴',
      title: '공감·질문 전 해결책이 먼저 나감',
      countLabel: '최근 4건 중 3건'
    };
    const savedCustomCount = getTotalSavedCustomCount();
    const rhythmOpen = state.rhythmOpen === undefined ? isWide() : state.rhythmOpen;
    const showcase = state.conversations.filter(c => !c.isCorpus);
    const listConvs = state.reportListFilter === 'all' ? state.conversations : showcase;

    return `
      <div class="app-view">
        <div class="app-scroll-area">
          <div class="screen-pad pane-grid">
            <div class="pane-col">
            <section class="insight-grid" aria-label="복기 요약">
              <div class="insight-card is-sand">
                <div class="stack-xs">
                  <span class="insight-eyebrow">주간 연속</span>
                  <span class="insight-value">${currentWeek ? currentWeek.streakDays : 0}일 연속</span>
                </div>
                <div class="insight-mini-bars" aria-hidden="true">
                  ${(currentWeek ? currentWeek.days : []).map(d => {
                    const pct = d.count > 0 ? Math.max(34, Math.round((d.count / maxCurrentCount) * 100)) : 20;
                    return `<span class="insight-mini-bar ${d.count > 0 ? 'is-filled' : ''}" style="height:${pct}%;"></span>`;
                  }).join('')}
                </div>
                <span class="insight-footer">${currentWeek ? escHtml(currentWeek.avgLabel) : ''}</span>
              </div>

              <div class="insight-card is-stone">
                <div class="stack-xs">
                  <span class="insight-eyebrow">${escHtml(featured.eyebrow)}</span>
                  <span class="insight-title">${escHtml(featured.title)}</span>
                </div>
                <div class="row-between" style="width:100%;flex-wrap:wrap;gap:0 8px;">
                  <span class="insight-footer">${escHtml(featured.countLabel)}</span>
                  <span class="m-micro" style="color:var(--ink-secondary);">저장 ${savedCustomCount}건</span>
                </div>
              </div>
            </section>

            ${week ? `
              <section class="editorial-card is-flush" aria-label="주간 복기 리듬">
                <button type="button" class="accordion-trigger" data-act="toggle-rhythm" aria-expanded="${rhythmOpen}">
                  <div class="accordion-trigger-meta">
                    <span class="accordion-title">요일별 복기</span>
                    <span class="accordion-sub">${escHtml(currentWeek.avgLabel)}</span>
                  </div>
                  <span class="accordion-chevron">${rhythmOpen ? ICONS.chevronUp : ICONS.chevronDown}</span>
                </button>
                ${rhythmOpen ? `<div class="rhythm-body">
                <div class="week-switcher">
                  <button type="button" class="ghost-icon-btn" data-act="rhythm-prev" aria-label="이전 주" ${!canPrev ? 'disabled' : ''}>${ICONS.chevronLeft}</button>
                  <div class="stack-xs" style="align-items:center;gap:0;">
                    <span class="week-range-text">${escHtml(week.range)}</span>
                    <span class="m-micro" style="color:var(--ink-muted);">${escHtml(week.label)} · ${escHtml(week.avgLabel.replace(week.label + ' ', ''))}</span>
                  </div>
                  <button type="button" class="ghost-icon-btn" data-act="rhythm-next" aria-label="다음 주" ${!canNext ? 'disabled' : ''}>${ICONS.chevronRight}</button>
                </div>
                <div class="rhythm-chart">
                  <div class="rhythm-goal-line" style="bottom:${goalLineBottomPx}px;">
                    <span class="rhythm-goal-label">목표 ${week.goalPerDay}회</span>
                  </div>
                  <div class="rhythm-bars">
                    ${week.days.map((d, i) => {
                      const heightPx = d.count > 0 ? Math.max(22, Math.round((d.count / maxCount) * 104)) : 12;
                      const isSelected = i === state.selectedRhythmDayIdx;
                      return `
                        <button type="button" class="rhythm-day-btn ${d.isToday ? 'is-today' : ''} ${isSelected ? 'is-selected' : ''}"
                          data-act="select-rhythm-day" data-idx="${i}" aria-label="${d.date} ${d.day}요일 ${d.count}회">
                          <span class="rhythm-bar-track">
                            <span class="rhythm-bar ${d.count > 0 ? 'is-filled' : ''} ${isSelected ? 'is-selected' : ''}" style="height:${heightPx}px;"></span>
                          </span>
                          <span class="rhythm-day-label">${d.day}</span>
                        </button>
                      `;
                    }).join('')}
                  </div>
                </div>
                ${selectedDay ? `
                  <div class="rhythm-readout-plain">
                    <span class="m-keep">${selectedDay.date}(${selectedDay.day}) · ${escHtml(selectedDay.note)}</span>
                    <span class="m-mono" style="color:var(--accent-forest);font-weight:700;white-space:nowrap;">${selectedDay.count}회</span>
                  </div>
                ` : ''}
                </div>` : ''}
              </section>
            ` : ''}
            </div>

            <section class="stack-xs" style="gap: 8px;" aria-label="대화별 종합 리포트">
              <div class="filter-bar-plain">
                <div class="filter-scroll" role="tablist" aria-label="리포트 필터">
                  <button type="button" role="tab" aria-selected="${state.reportListFilter === 'showcase'}" class="filter-underline-tab ${state.reportListFilter === 'showcase' ? 'is-active' : ''}" data-act="report-list-filter" data-val="showcase">내 대화 (${showcase.length})</button>
                  <button type="button" role="tab" aria-selected="${state.reportListFilter === 'all'}" class="filter-underline-tab ${state.reportListFilter === 'all' ? 'is-active' : ''}" data-act="report-list-filter" data-val="all">전체 (${state.conversations.length})</button>
                </div>
                <button type="button" class="text-action-btn" data-act="open-json" data-tab="all-reports">${ICONS.code} JSON</button>
              </div>
              <div class="log-sheet" style="border-top: 0;">
                ${listConvs.map(c => {
                  const rep = c.report || {};
                  const share = rep.speakingShare || { mePct: 50, otherPct: 50 };
                  return `
                    <button type="button" class="report-log-entry" data-act="open-conv-report" data-id="${c.id}">
                      <div class="row-between" style="width:100%;">
                        <span class="log-title">${escHtml(c.label)}</span>
                        <span class="log-action is-ready">리포트 ${ICONS.chevronRight}</span>
                      </div>
                      <span class="report-log-headline">${escHtml(rep.headline || c.summary)}</span>
                      <span class="log-meta">나 ${share.mePct}% · 상대 ${share.otherPct}% · 침묵 ${escHtml(c.prosody.pauseLabel)} · 겹침 ${escHtml(c.prosody.overlapLabel)}</span>
                    </button>
                  `;
                }).join('')}
              </div>
            </section>
          </div>
        </div>
      </div>
    `;
  }

  /* ---------------- Optional Verify Screen (S2) ---------------- */
  function viewVerify() {
    const conv = activeConv();
    const unknownCount = pendingSpeakers(conv).length;
    const showRaw = state.deIdRevealed;
    const visibleRows = state.verifyShowAll
      ? conv.utterances
      : conv.utterances.filter(u => u.speaker === 'unknown' || u.hasRedaction);

    return `
      <div class="app-view">
        <div class="app-scroll-area">
          <div class="screen-pad is-single">
            <section class="editorial-card is-flush" aria-label="비식별 보호 상태">
              <div class="accordion-row" style="border-bottom: 0;">
                <button type="button" class="accordion-trigger" data-act="toggle-verify-details" aria-expanded="${state.verifyDetailsOpen}">
                  <div class="accordion-trigger-meta">
                    <span class="accordion-title">${escHtml(getRedactionSummary(conv))} 가림 · 음성 0 KB</span>
                    <span class="accordion-sub">원본 음성은 기기 밖으로 나가지 않아요</span>
                  </div>
                  <span class="accordion-chevron">${state.verifyDetailsOpen ? ICONS.chevronUp : ICONS.chevronDown}</span>
                </button>
                ${state.verifyDetailsOpen ? `
                  <div class="accordion-body">
                    <div class="row-between" style="padding-top: 8px; border-top: 1px solid var(--border-soft); font-size: 0.8125rem;">
                      <span style="color: var(--ink-muted);">폰 보관</span>
                      <span style="font-weight: 600;">원본 음성 · 실명 맵</span>
                    </div>
                    <div class="row-between" style="font-size: 0.8125rem;">
                      <span style="color: var(--accent-forest); font-weight: 600;">분석 요청</span>
                      <span style="color: var(--accent-forest); font-weight: 600;">비식별 텍스트만</span>
                    </div>
                    <div class="row-between" style="padding-top: 8px; border-top: 1px solid var(--border-soft);">
                      <button type="button" class="text-action-btn" data-act="toggle-verify-all">
                        ${state.verifyShowAll ? '확인 필요만 보기' : `전체 ${conv.utterances.length}줄 보기`}
                      </button>
                      <button type="button" class="text-action-btn is-accent" data-act="open-json" data-tab="payload">
                        ${ICONS.code} 전송 JSON
                      </button>
                    </div>
                  </div>
                ` : ''}
              </div>
            </section>

            <section class="editorial-card" style="padding: 16px 18px 8px; gap: 6px;" aria-label="화자 확인 목록">
              <div class="row-between" style="padding-bottom: 6px;">
                <span class="m-label" style="color: ${unknownCount > 0 ? 'var(--accent-forest)' : 'var(--ink-muted)'};">
                  ${unknownCount > 0 ? `누가 한 말인가요? ${unknownCount}건 남음` : '모두 확인됨'}
                </span>
                <button type="button" class="text-action-btn" id="hold-reveal-btn">
                  ${showRaw ? '손 떼면 가림' : '길게 눌러 원문 대조'}
                </button>
              </div>
              <div>
                ${visibleRows.map(u => {
                  const picked = conv.speakerAssign[u.id];
                  const isUnknown = u.speaker === 'unknown' && !picked;
                  const spkLabel = u.speaker === 'other' && showRaw ? '상대' : u.speakerLabel;
                  return `
                    <article id="utt-${u.id}" class="triage-item ${isUnknown ? 'is-unknown' : ''}">
                      <div class="row-between">
                        ${u.speaker === 'unknown' ? `
                          <div class="speaker-pick" role="group" aria-label="${u.at} 발화의 화자">
                            ${[['me', '나'], ['other', '상대'], ['unsure', '모름']].map(([v, l]) => `
                              <button type="button" class="speaker-opt" data-act="fix-speaker" data-uid="${u.id}" data-val="${v}" aria-pressed="${picked === v}">${l}</button>
                            `).join('')}
                          </div>
                        ` : `<span class="speaker-text ${u.speaker === 'me' ? 'is-me' : ''}">${escHtml(spkLabel)}</span>`}
                        <span class="m-mono" style="color: var(--ink-muted);">${u.at}</span>
                      </div>
                      <p class="m-body">${highlightMasked(conv, showRaw ? u.rawText : u.maskedText, showRaw)}</p>
                    </article>
                  `;
                }).join('')}
              </div>
            </section>

            <section class="editorial-card" style="gap: 8px;" aria-label="그때의 내 의도">
              <label for="intent-box" class="m-label">그때의 내 의도 (한 줄)</label>
              <input id="intent-box" type="text" maxlength="120" class="mitra-input" value="${escHtml(conv.intentText)}" />
            </section>
          </div>
        </div>

        <div class="slim-footer">
          <button type="button" class="btn-primary-pill" data-act="finish-verify">${unknownCount > 0 ? `화자 ${unknownCount}건 확인하기` : (state.verifyNext === 'report' ? '확인 완료 · 리포트 보기' : '확인 완료 · 흐름도 보기')}</button>
        </div>
      </div>
    `;
  }

  /* ---------------- Archival Paper Conversation Graph v2 ---------------- */
  function buildV2GraphNodes(conv) {
    if (Array.isArray(conv.graphNodes) && conv.graphNodes.length) {
      return { nodes: conv.graphNodes, endLabel: conv.graphEndLabel || '설득 실패 · 대화 종료' };
    }
    const nodes = [];
    let lastEnd = '대화 종료';
    (conv.scenes || []).forEach((sc, i) => {
      const g = sc.graph || {};
      nodes.push({
        kind: 'paper',
        kicker: g.sceneSpeaker || '상대의 발언',
        time: g.sceneAt || sc.stamp,
        quote: g.sceneQuote || '',
        meta: '상태 (추정): ' + (g.sceneState || (sc.mdp && sc.mdp.stateLabel) || '')
      });
      nodes.push({ kind: 'problem', sceneIdx: i });
      nodes.push({
        kind: 'muted',
        kicker: g.actualReactionSpeaker || '상대 반응',
        time: g.actualReactionAt || sc.stamp,
        quote: g.actualReaction || '',
        meta: g.actualReactionCue || g.actualEndTag || ''
      });
      if (g.actualEndTag) lastEnd = g.actualEndTag;
    });
    return { nodes, endLabel: lastEnd };
  }

  function renderV2ConnSvg(prevKind, nextKind) {
    let topFill = 'var(--v2-paper-bg)';
    let topStroke = 'var(--v2-ink)';
    if (prevKind === 'problem') {
      topFill = 'var(--v2-alert-bg)';
      topStroke = 'var(--v2-alert-red)';
    } else if (prevKind === 'muted') {
      topFill = 'var(--v2-paper-muted)';
      topStroke = 'var(--v2-ink)';
    }
    let botAttrs = 'r="2.3" fill="var(--v2-paper-muted)" stroke="var(--v2-ink)" stroke-width="1.3"';
    if (nextKind === 'problem') {
      botAttrs = 'r="2.5" fill="var(--v2-alert-red)"';
    } else if (nextKind === 'paper') {
      botAttrs = 'r="2.3" fill="var(--v2-paper-card)" stroke="var(--v2-ink)" stroke-width="1.3"';
    }
    return `
      <svg class="v2-conn-svg" height="22" viewBox="0 0 340 22" fill="none" aria-hidden="true">
        <line x1="170" y1="3" x2="170" y2="19" stroke="var(--v2-ink)" stroke-width="1.5" stroke-dasharray="2 4"/>
        <circle cx="170" cy="3.5" r="2.3" fill="${topFill}" stroke="${topStroke}" stroke-width="1.3"/>
        <circle cx="170" cy="18.5" ${botAttrs}/>
      </svg>
    `;
  }

  function renderV2EndSvg(label) {
    return `
      <svg class="v2-conn-svg" height="26" viewBox="0 0 340 26" fill="none" aria-hidden="true">
        <line x1="170" y1="2" x2="170" y2="10" stroke="var(--v2-ink)" stroke-width="1.4" stroke-dasharray="2 3"/>
        <line x1="160" y1="10" x2="180" y2="10" stroke="var(--v2-ink)" stroke-width="1.8"/>
        <text x="170" y="23" text-anchor="middle" font-size="12" font-weight="600" fill="var(--v2-ink-body)">${escHtml(label)}</text>
      </svg>
    `;
  }

  function viewReviewFlow(conv, sc) {
    const g = sc.graph || {};
    const principles = getScenePrinciples(sc);
    const standardText = getSceneStandardScript(sc);
    const personalText = getScenePersonalScript(sc);
    const page = state.deckPage || 0;
    const isPrinciples = page === 1;
    const visitedMap = getVisitedMap(conv.id);
    const visitedCount = getVisitedCount(conv);
    const totalProblems = conv.scenes.length;
    const place = (conv.scenes[0] && conv.scenes[0].graph && conv.scenes[0].graph.scenePlace) || conv.relation;
    const { nodes, endLabel } = buildV2GraphNodes(conv);
    const after = afterExamples();
    const anchorLine = anchorLineFor(sc);

    const connKind = n => n.kind === 'problem' && !isBlocked(conv.scenes[n.sceneIdx]) ? 'paper' : n.kind;
    const graphHtml = nodes.map((n, idx) => {
      const conn = idx > 0 ? renderV2ConnSvg(connKind(nodes[idx - 1]), connKind(n)) : '';
      if (n.kind === 'problem') {
        const ps = conv.scenes[n.sceneIdx];
        const pg = (ps && ps.graph) || {};
        const isVis = ps ? !!visitedMap[ps.id] : false;
        return `${conn}
          <button id="problem-${ps.index}" type="button" class="v2-problem-card${isBlocked(ps) ? '' : ' is-look'}${isVis ? ' is-visited' : ''}" data-act="v2-open-problem" data-idx="${n.sceneIdx}">
            <div class="v2-card-row">
              <span class="v2-problem-kicker">${isBlocked(ps) ? '● 막힌 지점' : '○ 살펴볼 순간'} ${ps.index} · 나의 발화</span>
              <span class="v2-card-time tnum">${escHtml(ps.stamp)}</span>
            </div>
            <p class="v2-card-quote">${renderRedHighlightedQuote(ps.mineText, pg.highlightPhrase)}</p>
            <div class="v2-problem-foot">
              <span class="v2-problem-cues">${escHtml(pg.actualCue || ps.prosodyLine)}</span>
              <span class="v2-problem-cta" data-cta-idx="${n.sceneIdx}">${isVis ? '확인함 ✓' : '원칙 보기 →'}</span>
            </div>
          </button>
        `;
      }
      const cls = n.kind === 'muted' ? 'v2-paper-card is-muted-dashed' : 'v2-paper-card';
      return `${conn}
        <div class="${cls}">
          <div class="v2-card-row">
            <span class="v2-card-kicker">${escHtml(n.kicker)}</span>
            <span class="v2-card-time tnum">${escHtml(n.time)}</span>
          </div>
          <p class="v2-card-quote">${escHtml(n.quote)}</p>
          ${n.meta ? `<p class="v2-card-meta">${escHtml(n.meta)}</p>` : ''}
        </div>
      `;
    }).join('');

    return `
      <div id="flow-shell" class="v2-flow-shell" data-page="${page}">
        <div id="deck-viewport" class="v2-deck-viewport">
          <div id="deck-turn-sheen" class="v2-turn-sheen" aria-hidden="true"></div>

          <div id="deck-track" class="v2-deck-track" style="transform: translateX(-${page * 33.333333}%);">
            <!-- SCREEN 1: 대화 그래프 (막힌 지점 선택) -->
            <section id="graphPage" class="v2-deck-page" aria-label="대화 그래프: 빨간 테두리 발화 선택">
              <div class="v2-page-head">
                <h2 class="v2-page-title">${hasBlocked(conv) ? '어디서 대화가 막혔을까' : '크게 막힌 곳은 없었어요'}</h2>
                <p class="v2-page-sub tnum">${escHtml(place)} · ${pointName(conv)} ${totalProblems}곳</p>
              </div>
              <div class="v2-page-content">
                ${graphHtml}
                ${renderV2EndSvg(endLabel)}
              </div>
            </section>

            <!-- SCREEN 2: 선택한 지점의 적용 원칙 -->
            <section id="principlesPage" class="v2-deck-page" aria-label="선택한 지점의 적용할 원칙">
              <div class="v2-page-head">
                <h2 id="v2-principles-title" class="v2-page-title">이 지점에서 적용할 원칙 ${principles.length}가지</h2>
                <p id="v2-anchor-quote" class="v2-anchor-note${isBlocked(sc) ? '' : ' is-look'}">${escHtml(anchorLine)}</p>
                <p id="v2-reason" class="v2-reason">왜 골랐나 [추정] · ${escHtml(g.takeawayNote || '')}</p>
              </div>
              <div id="v2-principles-list" class="v2-page-content is-centered v2-stack-gap">
                ${principles.map((p, i) => `
                  <article class="v2-paper-card">
                    <div class="v2-card-source">${escHtml(p.source)}</div>
                    <h3 class="v2-card-heading">${i + 1}. ${escHtml(p.title)}</h3>
                    <p class="v2-card-body">${escHtml(p.why)}</p>
                  </article>
                `).join('')}
              </div>
              <p id="v2-principles-tip" class="v2-page-foot with-rule">${escHtml(g.actionTips || '')}</p>
            </section>

            <!-- SCREEN 3: 선택한 지점의 구체적인 표현 예시 -->
            <section id="examplesPage" class="v2-deck-page" aria-label="선택한 지점의 구체적인 표현 예시">
              <div class="v2-page-head">
                <h2 class="v2-page-title">이렇게 말해 보면 어떨까요</h2>
                <p id="v2-examples-sub" class="v2-page-sub">${escHtml(g.structureLine || sc.suggestLabel)}</p>
              </div>
              <div class="v2-page-content is-centered v2-stack-gap">
                <div class="v2-said">
                  <span class="v2-card-kicker">내가 한 말</span>
                  <p id="v2-said-quote" class="v2-card-quote">${renderRedHighlightedQuote(sc.mineText, g.highlightPhrase)}</p>
                </div>
                <article class="v2-paper-card">
                  <div class="v2-card-row">
                    <span id="v2-standard-label" class="v2-card-kicker">${escHtml(g.standardLabel || '차분한 표현')}</span>
                    <span class="v2-card-time">문헌 표준안</span>
                  </div>
                  <p id="v2-standard-quote" class="v2-card-quote">“${escHtml(standardText)}”</p>
                </article>

                <article class="v2-paper-card is-featured">
                  <div class="v2-card-row">
                    <span id="v2-personal-label" class="v2-card-kicker">${escHtml(g.personalLabel || '내 말투 표현')}</span>
                    <button type="button" class="v2-text-btn" data-act="deck-toggle-edit">${state.deckEditing ? '닫기' : editLabel(sc)}</button>
                  </div>
                  <p id="deck-friend-view" class="v2-card-quote${state.deckEditing ? ' is-hidden' : ''}">“${escHtml(personalText)}”</p>
                  <div id="deck-editor-wrap" class="v2-editor-wrap${state.deckEditing ? '' : ' is-hidden'}">
                    <label for="deck-personal-input" class="m-label" style="color:var(--v2-ink-soft);">내 말투로 수정</label>
                    <textarea id="deck-personal-input" rows="4" maxlength="300" class="v2-editor-textarea">${escHtml(draftOrSaved(sc))}</textarea>
                    <div class="v2-editor-actions">
                      <button type="button" class="v2-text-btn" data-act="deck-reset-edit">기본안 복원</button>
                      <div class="v2-editor-actions-right">
                        <button type="button" class="v2-text-btn" data-act="deck-cancel-edit">취소</button>
                        <button type="button" class="v2-text-btn is-solid" data-act="deck-save-edit">저장</button>
                      </div>
                    </div>
                  </div>
                  <p id="deck-save-notice" class="v2-save-notice${state.deckSaveNotice ? '' : ' is-hidden'}">${escHtml(state.deckSaveNotice || '')}</p>
                </article>

                <div class="v2-paper-card is-muted-dashed">
                  <div class="v2-card-kicker" style="margin-bottom: 5px;">예상 반응 (AI 추정)</div>
                  <p id="v2-expected-quote" class="v2-card-body">${escHtml(g.principleExpected || g.principleExpectedCard || '')}</p>
                  <p class="v2-card-meta">※ 실제 측정값이 아닌 원칙 기반 예상 시나리오입니다.</p>
                </div>
              </div>
            </section>

            <div class="v2-detail-empty">
              <p>표시된 발화를 고르면<br/>원칙과 표현 예시가 여기에 나와요.</p>
              <button type="button" class="v2-text-btn is-solid" data-act="v2-open-problem" data-idx="0">첫 지점 보기</button>
            </div>
          </div>
        </div>

        <footer class="v2-bottom-nav">
          <div id="v2-graph-guide" class="v2-graph-guide${page === 0 ? '' : ' is-hidden'}">
            <div class="v2-guide-text">
              <span class="v2-red-dot${hasBlocked(conv) ? '' : ' is-look'}" aria-hidden="true"></span>
              <span id="v2-guide-msg">${guideMessage(conv)}</span>
            </div>
            <div class="v2-guide-right">
              <span id="v2-visited-badge" class="v2-visited-badge${hasBlocked(conv) ? '' : ' is-look'} tnum">${visitedCount} / ${totalProblems} 확인</span>
              <button id="v2-all-done-report" type="button" class="v2-text-btn is-solid${visitedCount >= totalProblems ? '' : ' is-hidden'}" data-act="open-inline-report">리포트 →</button>
            </div>
          </div>

          <div id="v2-detail-nav" class="v2-detail-nav${page === 0 ? ' is-hidden' : ''}">
            <button id="deck-prev-btn" type="button" class="v2-nav-arrow is-secondary" data-act="deck-prev" aria-label="${isPrinciples ? '대화 그래프로 돌아가기' : '적용할 원칙으로 돌아가기'}">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M15 6l-6 6 6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
            <div class="v2-nav-center">
              <div class="v2-dot-row" aria-hidden="true">
                <span id="dot-principles" class="v2-sub-dot${isPrinciples ? ' is-active' : ''}"></span>
                <span id="dot-examples" class="v2-sub-dot${!isPrinciples ? ' is-active' : ''}"></span>
              </div>
              <span id="deck-next-hint" class="v2-next-hint">${isPrinciples ? '다음: 구체적인 표현 예시' : after.name}</span>
            </div>
            <button id="deck-next-btn" type="button" class="v2-nav-arrow is-primary" data-act="deck-next" aria-label="${isPrinciples ? '구체적인 표현 예시 보기' : after.name}">
              <svg id="next-icon-arrow" class="${isPrinciples ? '' : 'is-hidden'}" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M9 6l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span id="next-text-graph" class="${isPrinciples ? 'is-hidden' : ''}">${after.label}</span>
            </button>
          </div>
        </footer>
      </div>
    `;
  }

  /* ---------------- Per-Conversation Comprehensive Report ---------------- */
  function viewReviewReport(conv) {
    const rep = conv.report;
    if (!rep) {
      return `<div class="screen-pad"><div class="editorial-card"><span class="m-ui" style="color:var(--ink-muted);">아직 생성된 리포트가 없어요.</span></div></div>`;
    }
    const arc = rep.chapterArc || [];
    const safeArcIdx = Math.min(Math.max(0, state.selectedArcIdx || 0), Math.max(0, arc.length - 1));
    const activeArc = arc[safeArcIdx];
    const activeCh = activeArc ? conv.chapters.find(c => c.id === activeArc.chId) : null;
    const sources = getSourceList(conv);
    const arcHeight = (lvl) => lvl === 3 ? 62 : (lvl === 2 ? 42 : 24);
    const sec = state.reportSections || {};
    const savedCustom = getSavedCustomForConv(conv);
    const arcOpen = sec.arc === undefined ? isWide() : sec.arc;

    return `
      <div class="app-scroll-area">
        <div class="screen-pad pane-grid">
          <div class="pane-col">
          <section class="editorial-card" style="gap: 12px;" aria-label="대화 종합 요약">
            <div class="row-between">
              <span class="m-label-accent">종합 리포트</span>
              <span class="m-mono" style="color: var(--ink-muted);">${conv.chapters.length}장 · ${conv.totalTurnCount || conv.dialogueTurns.length}발화</span>
            </div>
            <h2 class="report-headline">${escHtml(rep.headline)}</h2>
            <p class="m-body" style="color: var(--ink-secondary);">${escHtml(rep.summary)}</p>
            ${conv.speakerChanged ? `<p class="m-micro" style="color: var(--ink-secondary);">화자 지정이 바뀌었어요. 발화 균형과 요약은 다시 분석해야 정확해요.</p>` : `<div class="stack-xs" style="gap: 6px; padding-top: 2px;">
              <div class="row-between" style="font-size: 0.8125rem; color: var(--ink-secondary);">
                <span>발화 균형 · 나 ${rep.speakingShare.mePct}%</span>
                <span>상대 ${rep.speakingShare.otherPct}%</span>
              </div>
              <div class="share-bar-track" role="img" aria-label="나 ${rep.speakingShare.mePct}% 상대 ${rep.speakingShare.otherPct}%">
                <span class="share-bar-me" style="width:${rep.speakingShare.mePct}%;"></span>
              </div>
            </div>`}
            <div class="metric-strip">
              <div class="metric-cell">
                <span class="m-label">최대 침묵</span>
                <span class="metric-val">${escHtml(conv.prosody.pauseLabel)}</span>
              </div>
              <div class="metric-cell">
                <span class="m-label">말 속도</span>
                <span class="metric-val">${escHtml(conv.prosody.rateLabel)}</span>
              </div>
              <div class="metric-cell">
                <span class="m-label">말 겹침</span>
                <span class="metric-val">${escHtml(conv.prosody.overlapLabel)}</span>
              </div>
            </div>
          </section>

          ${conv.utterances.some(u => u.speaker === 'unknown') ? `
            <button type="button" class="quiet-link-btn" data-act="recheck-speakers">누가 한 말인지 다시 확인하기</button>
          ` : ''}

          <section id="report-problems-section" class="editorial-card" style="gap: 10px;" aria-label="막힌 지점 요약">
            <div class="row-between">
              <h3 class="m-section-title">${pointName(conv)} (${conv.scenes.length})</h3>
              <span class="m-micro" style="color: var(--ink-muted);">탭해 원칙·표현 보기</span>
            </div>
            <div class="stack-xs" style="gap: 0;">
              ${conv.scenes.map((s, i) => {
                const sg = s.graph || {};
                return `
                  <button type="button" class="report-problem-row${isBlocked(s) ? '' : ' is-look'}" data-act="jump-problem-from-report" data-idx="${i}">
                    <div class="row-between" style="width: 100%;">
                      <span class="m-mono report-problem-stamp">지점 0${s.index} · ${escHtml(s.stamp)}</span>
                      <span class="report-problem-cta">원칙 보기 →</span>
                    </div>
                    <p class="report-problem-quote">${renderRedHighlightedQuote(s.mineText, sg.highlightPhrase)}</p>
                    <span class="m-micro" style="color: var(--ink-secondary);">${escHtml(s.mineLabel)} → ${escHtml(s.suggestLabel)}</span>
                  </button>
                `;
              }).join('')}
            </div>
          </section>

          </div>
          <div class="pane-col">
          <section class="editorial-card" style="gap: 14px;" aria-label="핵심 피드백">
            <h3 class="m-section-title">잘 이어진 점</h3>
            <div class="stack-sm" style="gap: 10px;">
              ${(rep.strengths || []).map(st => `
                <div class="strength-row">
                  <span class="m-mono" style="color: var(--accent-forest); font-weight: 600;">${escHtml(st.at)}</span>
                  <p class="m-body" style="font-size: 0.875rem;">${escHtml(st.text)}</p>
                </div>
              `).join('')}
            </div>
            <div class="hairline"></div>
            <div class="stack-xs" style="gap: 6px;">
              <span class="m-label-accent">${savedCustom.length ? '내가 저장한 대안 표현' : '다르게 열어볼 한 문장'}</span>
              <div class="quote-accent">${savedCustom.length ? `“${escHtml(savedCustom[0].text)}”` : escHtml(rep.keyAlternative)}</div>
            </div>
            <div class="hairline"></div>
            <div class="stack-xs" style="gap: 3px;">
              <span class="m-label">다음 대화 실험</span>
              <span class="detail-value is-strong">${escHtml(rep.nextExperiment)}</span>
            </div>
          </section>

          <section class="editorial-card is-flush" aria-label="세부 항목">
            <div class="accordion-row">
              <button type="button" class="accordion-trigger" data-act="toggle-report-section" data-sec="arc" aria-expanded="${arcOpen}">
                <div class="accordion-trigger-meta">
                  <span class="accordion-title">구간별 흐름</span>
                  <span class="accordion-sub">${activeCh ? escHtml(activeCh.title) : ''}</span>
                </div>
                <span class="accordion-chevron">${arcOpen ? ICONS.chevronUp : ICONS.chevronDown}</span>
              </button>
              ${arcOpen ? `<div class="accordion-body" style="gap: 12px;">
            <div class="arc-bars" style="grid-template-columns: repeat(${Math.max(1, arc.length)}, 1fr);">
              ${arc.map((item, i) => `
                <button type="button" class="arc-ch-btn ${i === safeArcIdx ? 'is-selected' : ''}" data-act="select-arc-ch" data-idx="${i}">
                  <span class="arc-bar-track">
                    <span class="arc-bar is-lvl-${item.level}" style="height:${arcHeight(item.level)}px;"></span>
                  </span>
                  <span class="arc-ch-label">${escHtml(item.short)}</span>
                </button>
              `).join('')}
            </div>
            ${activeArc && activeCh ? `
              <div class="arc-readout-plain">
                <div class="row-between">
                  <span class="m-micro" style="font-weight:700;color:var(--ink-primary);">${escHtml(activeCh.title)}</span>
                  <span class="m-label">${escHtml(activeArc.label)}</span>
                </div>
                <p class="m-body" style="font-size: 0.875rem;color:var(--ink-secondary);">${escHtml(activeArc.note)}</p>
                <div class="row-between">
                  <span class="m-mono" style="color:var(--ink-muted);">${escHtml(activeCh.timeRange)}</span>
                  ${conv.dialogueTurns.some(t => activeCh.turnIds.includes(t.id) && typeof t.sceneIdx === 'number')
                    ? `<button type="button" class="text-action-btn is-accent" data-act="jump-chapter" data-chid="${activeCh.id}">대화 그래프 보기 →</button>`
                    : `<span class="m-micro" style="color:var(--ink-secondary);">따로 고른 지점 없음</span>`}
                </div>
              </div>
            ` : ''}
              </div>` : ''}
            </div>

            <div class="accordion-row">
              <button type="button" class="accordion-trigger" data-act="toggle-report-section" data-sec="intent" aria-expanded="${sec.intent}">
                <div class="accordion-trigger-meta">
                  <span class="accordion-title">내 의도와 [추정] 인상 대조</span>
                  <span class="accordion-sub">${escHtml(conv.intentText || '그때 어떤 마음이었나요?')}</span>
                </div>
                <span class="accordion-chevron">${sec.intent ? ICONS.chevronUp : ICONS.chevronDown}</span>
              </button>
              ${sec.intent ? `
                <div class="accordion-body">
                  <div class="stack-xs">
                    <label for="intent-box" class="detail-label">내가 적은 당시 의도</label>
                    <input id="intent-box" type="text" maxlength="120" class="mitra-input" placeholder="그때 어떤 마음이었나요?" value="${escHtml(conv.intentText)}" />
                  </div>
                  <div class="stack-xs">
                    <span class="detail-label">[추정] 상대에게 들렸을 인상</span>
                    <span class="detail-value" style="color:var(--ink-secondary);">${escHtml(rep.perceivedImpact)}</span>
                  </div>
                </div>
              ` : ''}
            </div>

            <div class="accordion-row">
              <button type="button" class="accordion-trigger" data-act="toggle-report-section" data-sec="export" aria-expanded="${sec.export}">
                <div class="accordion-trigger-meta">
                  <span class="accordion-title">문헌 근거 · 내보내기</span>
                  <span class="accordion-sub">문헌 ${sources.length}건 · 복사 · JSON</span>
                </div>
                <span class="accordion-chevron">${sec.export ? ICONS.chevronUp : ICONS.chevronDown}</span>
              </button>
              ${sec.export ? `
                <div class="accordion-body">
                  <div class="stack-xs" style="gap: 3px;">
                    ${sources.map(src => `<span class="m-micro" style="color:var(--ink-secondary);">${escHtml(src)}</span>`).join('')}
                    ${conv.corpusSource ? `<span class="m-micro" style="color:var(--ink-muted);padding-top:4px;">데이터 출처: ${escHtml(conv.corpusSource)}</span>` : ''}
                  </div>
                  <div class="row-center" style="gap: 8px;">
                    <button type="button" class="btn-outline-pill" data-act="copy-report">${ICONS.copy} 복사</button>
                    <button type="button" class="btn-outline-pill" data-act="open-json" data-tab="report">${ICONS.code} JSON</button>
                  </div>
                </div>
              ` : ''}
            </div>
          </section>

          <div class="stack-xs" style="gap: 6px; padding-top: 2px;">
            <button type="button" class="btn-primary-pill" data-act="go-root" data-screen="reports">전체 리포트 보관함 보기</button>
            <button type="button" class="quiet-link-btn" data-act="set-review-mode" data-mode="flow">대화 그래프 다시 보기</button>
          </div>
          </div>
        </div>
      </div>
    `;
  }

  function viewReview() {
    const conv = activeConv();
    const sc = activeScene(conv);
    if (!sc) {
      return `<div class="app-view"><div class="screen-pad"><p class="m-body">내 발화로 확인된 지점이 없어요.</p></div></div>`;
    }
    const mode = state.reviewMode || 'flow';

    const subBar = `
      <div class="underline-subbar">
        <div class="underline-tabs" role="tablist" aria-label="복기 보기 방식">
          <button type="button" role="tab" aria-selected="${mode === 'flow'}" class="underline-tab ${mode === 'flow' ? 'is-active' : ''}" data-act="set-review-mode" data-mode="flow">흐름도</button>
          <button type="button" role="tab" aria-selected="${mode === 'report'}" class="underline-tab ${mode === 'report' ? 'is-active' : ''}" data-act="set-review-mode" data-mode="report">리포트</button>
        </div>
        ${mode === 'flow'
          ? `<span id="v2-top-status" class="m-micro tnum" style="align-self:center;color:var(--ink-muted);font-weight:700;white-space:nowrap;">${escHtml(getV2StatusLabel(sc, state.deckPage))}</span>`
          : `<button type="button" class="text-action-btn is-accent" data-act="scroll-to-problems">${pointName(conv)} ${conv.scenes.length}곳 ↓</button>`}
      </div>
    `;

    if (mode === 'report') {
      return `<div class="app-view">${subBar}${viewReviewReport(conv)}</div>`;
    }
    return `<div class="app-view">${subBar}${viewReviewFlow(conv, sc)}</div>`;
  }

  function renderRootHeader() {
    if (state.screen === 'reports') {
      return `
        <header class="compact-bar">
          <span class="compact-bar-title">리포트</span>
          ${themeGhostBtn()}
        </header>
      `;
    }
    return `
      <header class="compact-bar">
        <button type="button" class="compact-brand-btn" data-act="go-root" data-screen="splash" aria-label="처음 화면">MITRA</button>
        ${themeGhostBtn()}
      </header>
    `;
  }

  function renderReviewHeader() {
    const conv = activeConv();
    const pct = getProgressPct();
    return `
      <header class="compact-bar is-flow">
        <button type="button" class="ghost-icon-btn" data-act="flow-back" aria-label="뒤로">${ICONS.back}</button>
        <div class="compact-flow-center">
          <span class="compact-flow-title">${escHtml(conv.label)}</span>
        </div>
        <span class="compact-step-meta" style="padding-right:4px;">${fmtLength(conv.duration)}</span>
      </header>
      <div class="compact-progress-track" aria-hidden="true">
        <div id="review-progress-fill" class="compact-progress-fill" style="width:${pct}%;"></div>
      </div>
    `;
  }

  function renderJsonDrawer() {
    const conv = activeConv();
    let title = '전송 비식별 JSON';
    let note = '원본 음성(audio)과 실명 맵 키는 전송 데이터에서 제외됩니다.';
    let content = buildServerPayload(conv);
    if (state.jsonTab === 'report') {
      title = '대화 종합 리포트 JSON';
      note = '원본 음성(audio)과 실명 없이 요약된 로컬 복기 리포트입니다.';
      content = buildReportPayload(conv);
    } else if (state.jsonTab === 'all-reports') {
      title = '전체 리포트 요약 JSON';
      note = '저장된 모든 대화 리포트의 핵심 요약과 실측 지표입니다.';
      content = state.conversations.map(buildReportPayload);
    }
    return `
      <div class="json-drawer-backdrop" data-act="close-json-bg">
        <div class="json-drawer" role="dialog" aria-modal="true" aria-label="JSON 보기">
          <div class="row-between" style="padding:14px 16px;border-bottom:1px solid var(--border-soft);">
            <span class="m-section-title" style="font-size: 1rem;">${title}</span>
            <button type="button" class="ghost-icon-btn" data-act="close-json" aria-label="닫기">${ICONS.close}</button>
          </div>
          <div style="padding:10px 16px;background:var(--bg-accent-soft);font-size: 0.8125rem;font-weight:600;color:var(--accent-forest);">${note}</div>
          <pre class="json-pre">${escHtml(JSON.stringify(content, null, 2))}</pre>
        </div>
      </div>
    `;
  }

  // 다시 그려도 보던 위치와 포커스를 지킨다
  const scrollMemory = {};
  let lastViewKey = null;
  let firstRender = true;
  function viewTitle() {
    if (state.screen === 'home') return '홈';
    if (state.screen === 'reports') return '리포트';
    if (state.screen === 'verify') return `화자 확인 · ${activeConv().label}`;
    if (state.screen === 'review') return `${state.reviewMode === 'report' ? '리포트' : '흐름도'} · ${activeConv().label}`;
    return '대화 복기';
  }
  function viewKey() {
    if (state.screen === 'verify') return `verify:${state.activeConvId}`;
    if (state.screen === 'review') return `review:${state.activeConvId}:${state.reviewMode}`;
    return state.screen;
  }
  function focusSelector(el) {
    if (!el || el === document.body) return null;
    if (el.id) return `#${CSS.escape(el.id)}`;
    if (!el.dataset || !el.dataset.act) return null;
    return Object.entries(el.dataset).map(([k, v]) =>
      `[data-${k.replace(/[A-Z]/g, m => '-' + m.toLowerCase())}="${CSS.escape(v)}"]`).join('');
  }

  function render() {
    document.body.setAttribute('data-theme', state.theme);
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.content = state.theme === 'dark' ? '#141413' : '#F7F6F4';
    const root = document.getElementById('mitra-shell');
    const prevArea = root.querySelector('.app-scroll-area');
    const prevFilter = root.querySelector('.filter-scroll');
    if (lastViewKey && prevArea) scrollMemory[lastViewKey] = { top: prevArea.scrollTop, left: prevFilter ? prevFilter.scrollLeft : 0 };
    const sameView = lastViewKey === viewKey();
    const focusSel = sameView && root.contains(document.activeElement) ? focusSelector(document.activeElement) : null;

    const prevPages = root.querySelectorAll('.v2-deck-page');
    if (prevPages.length === 3) {
      lastDeckScrollTops = Array.from(prevPages).map(el => el.scrollTop);
    }

    const isRoot = state.screen === 'home' || state.screen === 'reports';
    let header = '';
    let body = '';
    if (state.screen === 'splash') body = viewSplash();
    else if (state.screen === 'home') { header = renderRootHeader(); body = viewHome(); }
    else if (state.screen === 'reports') { header = renderRootHeader(); body = viewReports(); }
    else if (state.screen === 'verify') { header = renderReviewHeader(); body = viewVerify(); }
    else { header = renderReviewHeader(); body = viewReview(); }

    const tabOn = isRoot ? state.screen : (state.returnScreen === 'reports' ? 'reports' : 'home');
    const navTab = (screen, icon, label) => `
      <button type="button" class="dock-tab ${tabOn === screen ? 'is-active' : ''}" data-act="go-root" data-screen="${screen}"${state.screen === screen ? ' aria-current="page"' : ''}>
        <span class="dock-icon">${icon}</span><span>${label}</span>
      </button>`;
    root.innerHTML = `
      <div class="app-stage">
        <section class="mitra-app-shell${state.screen === 'splash' ? ' is-splash' : ''}${isRoot ? '' : ' is-sub'}" aria-label="MITRA 앱">
          <div class="app-main">
            ${header}
            ${body}
          </div>
          ${state.screen === 'splash' ? '' : `
            <nav class="app-nav" aria-label="주요 화면">
              ${navTab('home', ICONS.home, '홈')}
              ${navTab('reports', ICONS.report, '리포트')}
            </nav>
          `}
        </section>
      </div>
      ${state.jsonOpen ? renderJsonDrawer() : ''}
    `;

    if (sameView) root.querySelectorAll('.app-view').forEach(el => el.classList.add('is-static'));
    lastViewKey = viewKey();
    const mem = scrollMemory[lastViewKey];
    const area = root.querySelector('.app-scroll-area');
    if (mem && area) {
      area.scrollTop = mem.top;
      const filter = root.querySelector('.filter-scroll');
      if (filter) filter.scrollLeft = mem.left;
    }
    const focusEl = focusSel && root.querySelector(focusSel);
    if (focusEl) focusEl.focus({ preventScroll: true });
    const viewEl = root.querySelector('.app-view');
    if (!firstRender && !sameView && viewEl) {
      viewEl.tabIndex = -1;
      viewEl.focus({ preventScroll: true });
    }
    firstRender = false;
    document.title = `${viewTitle()} — MITRA`;
    if (state.jsonOpen) {
      root.querySelector('.app-stage').inert = true;
      root.querySelector('[data-act="close-json"]').focus({ preventScroll: true });
    }
    syncHistory();
    syncDeckInert();

    const nextPages = root.querySelectorAll('.v2-deck-page');
    if (nextPages.length === 3) {
      nextPages.forEach((el, i) => {
        if (lastDeckScrollTops[i]) el.scrollTop = lastDeckScrollTops[i];
        el.addEventListener('scroll', () => { lastDeckScrollTops[i] = el.scrollTop; }, { passive: true });
      });
    }

    const deckViewport = document.getElementById('deck-viewport');
    if (deckViewport) {
      let startX = 0;
      let startY = 0;
      let fromEdge = false;
      deckViewport.addEventListener('touchstart', (e) => {
        if (e.touches.length !== 1) return;
        // 화면 가장자리는 휴대폰의 뒤로 가기 몸짓에 양보한다
        const x = e.touches[0].clientX;
        fromEdge = x < 28 || x > window.innerWidth - 28;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
      }, { passive: true });
      deckViewport.addEventListener('touchend', (e) => {
        if (fromEdge || isWide() || state.deckPage === 0 || state.jsonOpen) return;
        const tag = document.activeElement && document.activeElement.tagName;
        if (tag === 'TEXTAREA' || tag === 'INPUT') return;
        if (!e.changedTouches || !e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          if (dx < 0 && state.deckPage === 1) goToDeckPage(2);
          else if (dx > 0 && state.deckPage > 0) goToDeckPage(state.deckPage - 1);
        }
      }, { passive: true });
    }

    const holdBtn = document.getElementById('hold-reveal-btn');
    if (holdBtn) {
      holdBtn.addEventListener('contextmenu', (e) => e.preventDefault());
      holdBtn.addEventListener('pointerdown', () => { if (!state.deIdRevealed) { state.deIdRevealed = true; render(); } });
      holdBtn.addEventListener('keydown', (e) => {
        if ((e.key === ' ' || e.key === 'Enter') && !state.deIdRevealed) { e.preventDefault(); state.deIdRevealed = true; render(); }
      });
    }

  }

  function releaseReveal() {
    if (state.deIdRevealed) { state.deIdRevealed = false; render(); }
  }
  window.addEventListener('pointerup', releaseReveal);
  window.addEventListener('pointercancel', releaseReveal);
  window.addEventListener('blur', releaseReveal);
  window.addEventListener('keyup', (e) => { if (e.key === ' ' || e.key === 'Enter') releaseReveal(); });

  function editLabel(sc) { return state.drafts[sc.id] === undefined ? '고치기' : '이어서 고치기'; }

  function setDeckEditing(editing, presetText) {
    state.deckEditing = editing;
    state.deckSaveNotice = '';
    const quoteView = document.getElementById('deck-friend-view');
    const editorWrap = document.getElementById('deck-editor-wrap');
    const textarea = document.getElementById('deck-personal-input');
    const notice = document.getElementById('deck-save-notice');
    const toggleBtn = document.querySelector('[data-act="deck-toggle-edit"]');
    if (quoteView) quoteView.classList.toggle('is-hidden', editing);
    if (editorWrap) editorWrap.classList.toggle('is-hidden', !editing);
    if (toggleBtn) toggleBtn.textContent = editing ? '닫기' : editLabel(activeScene());
    if (notice) notice.classList.add('is-hidden');
    if (editing && textarea) {
      textarea.value = typeof presetText === 'string' ? presetText : draftOrSaved(activeScene());
      textarea.focus();
    }
  }

  document.addEventListener('input', (e) => {
    if (e.target.id === 'deck-personal-input') state.drafts[activeScene().id] = e.target.value;
    if (e.target.id === 'intent-box') {
      activeConv().intentText = e.target.value;
      const sub = document.querySelector('[data-sec="intent"] .accordion-sub');
      if (sub) sub.textContent = e.target.value.trim() || '그때 어떤 마음이었나요?';
    }
  });

  document.addEventListener('click', (e) => {
    const target = e.target.closest('[data-act]');
    if (!target) return;
    const act = target.dataset.act;

    if (act === 'go-root') {
      state.deckEditing = false;
      state.screen = target.dataset.screen;
      render();
    } else if (act === 'toggle-theme') {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
      try { localStorage.setItem('mitra_theme', state.theme); } catch (_) {}
      render();
    } else if (act === 'open-conv') {
      openConversation(target.dataset.id, undefined, 'home');
    } else if (act === 'open-conv-report') {
      openConversation(target.dataset.id, 'report', 'reports');
    } else if (act === 'toggle-corpus') {
      state.corpusOpen = !state.corpusOpen;
      render();
    } else if (act === 'corpus-topic') {
      state.corpusTopicFilter = target.dataset.val || '전체';
      render();
    } else if (act === 'report-list-filter') {
      state.reportListFilter = target.dataset.val || 'showcase';
      render();
    } else if (act === 'flow-back') {
      goBack();
    } else if (act === 'toggle-verify-details') {
      state.verifyDetailsOpen = !state.verifyDetailsOpen;
      render();
    } else if (act === 'toggle-verify-all') {
      state.verifyShowAll = !state.verifyShowAll;
      render();
    } else if (act === 'fix-speaker') {
      const conv = activeConv();
      conv.speakerAssign[target.dataset.uid] = target.dataset.val;
      render();
    } else if (act === 'toggle-rhythm') {
      state.rhythmOpen = target.getAttribute('aria-expanded') !== 'true';
      render();
    } else if (act === 'recheck-speakers') {
      state.verifyNext = 'report';
      state.verifyFrom = 'report';
      state.screen = 'verify';
      render();
    } else if (act === 'finish-verify') {
      const conv = activeConv();
      const pending = pendingSpeakers(conv);
      if (pending.length) {
        const row = document.getElementById(`utt-${pending[0].id}`);
        if (row) {
          row.scrollIntoView({ block: 'center' });
          row.querySelector('.speaker-opt').focus();
        }
        return;
      }
      applySpeakerAssignments(conv);
      if (conv.status === 'needs_verify') {
        conv.status = 'ready';
        conv.statusDetail = `${conv.duration} · ${conv.chapters.length}장 · ${pointName(conv)} ${conv.scenes.length}곳`;
      }
      state.deIdRevealed = false;
      state.reviewMode = state.verifyNext;
      state.verifyFrom = null;
      state.sceneIdx = 0;
      state.deckPage = 0;
      lastDeckScrollTops = [0, 0, 0];
      state.screen = 'review';
      render();
    } else if (act === 'set-review-mode') {
      state.reviewMode = target.dataset.mode || 'flow';
      state.deckEditing = false;
      if (state.reviewMode === 'flow') {
        state.deckPage = 0;
        lastDeckScrollTops[1] = 0;
        lastDeckScrollTops[2] = 0;
      }
      render();
    } else if (act === 'open-inline-report') {
      state.deckEditing = false;
      state.reviewMode = 'report';
      render();
    } else if (act === 'v2-open-problem') {
      const conv = activeConv();
      const idx = Number(target.dataset.idx) || 0;
      if (conv.scenes[idx]) openProblem(idx);
    } else if (act === 'scroll-to-problems') {
      const el = document.getElementById('report-problems-section');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (act === 'jump-problem-from-report') {
      const conv = activeConv();
      const idx = Number(target.dataset.idx) || 0;
      const sc = conv.scenes[idx];
      if (sc) markProblemVisited(conv.id, sc.id);
      state.sceneIdx = Math.max(0, Math.min(idx, conv.scenes.length - 1));
      state.deckPage = 1;
      state.deckOrigin = 'report';
      lastDeckScrollTops = [0, 0, 0];
      state.deckEditing = false;
      state.deckSaveNotice = '';
      state.reviewMode = 'flow';
      render();
    } else if (act === 'deck-prev') {
      if (state.deckPage > 0) goToDeckPage(state.deckPage - 1);
    } else if (act === 'deck-next') {
      if (state.deckPage === 1) goToDeckPage(2);
      else if (state.deckPage === 2) afterExamples().go();
    } else if (act === 'deck-toggle-edit') {
      setDeckEditing(!state.deckEditing);
    } else if (act === 'deck-cancel-edit') {
      delete state.drafts[activeScene().id];
      setDeckEditing(false);
    } else if (act === 'deck-reset-edit') {
      const sc = activeScene();
      const ta = document.getElementById('deck-personal-input');
      if (ta) {
        ta.value = (sc.graph && sc.graph.friendlyScript) || getSceneStandardScript(sc);
        state.drafts[sc.id] = ta.value;
      }
    } else if (act === 'deck-save-edit') {
      const conv = activeConv();
      const sc = activeScene(conv);
      const ta = document.getElementById('deck-personal-input');
      const notice = document.getElementById('deck-save-notice');
      const val = (ta ? ta.value : '').trim();
      if (!val) {
        state.deckSaveNotice = '문장을 한 줄 이상 입력해 주세요.';
        if (notice) {
          notice.textContent = state.deckSaveNotice;
          notice.classList.remove('is-hidden');
        }
        return;
      }
      state.graphPersonalByScene[sc.id] = val;
      saveGraphPersonalScripts(state.graphPersonalByScene);
      delete state.drafts[sc.id];
      const quoteView = document.getElementById('deck-friend-view');
      if (quoteView) quoteView.textContent = `“${val}”`;
      setDeckEditing(false);
      state.deckSaveNotice = '저장됨 · 이 지점의 다음 복기와 리포트에 반영됩니다.';
      if (notice) {
        notice.textContent = state.deckSaveNotice;
        notice.classList.remove('is-hidden');
      }
    } else if (act === 'select-arc-ch') {
      state.selectedArcIdx = Number(target.dataset.idx);
      render();
    } else if (act === 'jump-chapter') {
      const conv = activeConv();
      const chId = target.dataset.chid;
      const ch = conv.chapters.find(c => c.id === chId);
      let foundSceneIdx = 0;
      lastDeckScrollTops = [0, 0, 0];
      if (ch) {
        const turnWithFork = conv.dialogueTurns.find(t => ch.turnIds.includes(t.id) && typeof t.sceneIdx === 'number');
        if (turnWithFork) foundSceneIdx = turnWithFork.sceneIdx;
      }
      state.sceneIdx = foundSceneIdx;
      state.deckPage = 0;
      state.deckEditing = false;
      state.deckSaveNotice = '';
      state.reviewMode = 'flow';
      render();
      const card = document.getElementById(`problem-${foundSceneIdx + 1}`);
      if (card) { card.scrollIntoView({ block: 'center', inline: 'nearest' }); card.focus({ preventScroll: true }); }
    } else if (act === 'toggle-report-section') {
      const key = target.dataset.sec;
      if (key) {
        state.reportSections[key] = target.getAttribute('aria-expanded') !== 'true';
        render();
      }
    } else if (act === 'copy-report') {
      copyReportSummary(activeConv());
    } else if (act === 'rhythm-prev') {
      if (state.rhythmWeekIdx < state.weeklyRhythm.length - 1) {
        state.rhythmWeekIdx += 1;
        state.selectedRhythmDayIdx = 4;
        render();
      }
    } else if (act === 'rhythm-next') {
      if (state.rhythmWeekIdx > 0) {
        state.rhythmWeekIdx -= 1;
        state.selectedRhythmDayIdx = 3;
        render();
      }
    } else if (act === 'select-rhythm-day') {
      state.selectedRhythmDayIdx = Number(target.dataset.idx);
      render();
    } else if (act === 'open-json') {
      state.jsonTab = target.dataset.tab || 'payload';
      state.jsonOpen = true;
      render();
    } else if (act === 'close-json') {
      closeJson();
    } else if (act === 'close-json-bg') {
      if (e.target === target) closeJson();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.jsonOpen) {
      closeJson();
      return;
    }
    const tag = document.activeElement && document.activeElement.tagName;
    if (tag === 'TEXTAREA' || tag === 'INPUT') return;
    if (state.screen === 'review' && state.reviewMode === 'flow' && !state.jsonOpen && state.deckPage > 0) {
      if (e.key === 'ArrowLeft') goToDeckPage(state.deckPage - 1);
      else if (e.key === 'ArrowRight' && state.deckPage === 1) goToDeckPage(2);
    }
  });

  // 폴드를 펴거나 창 크기를 바꾸면 보던 지점을 지킨 채 배치만 바꾼다
  wideQuery.addEventListener('change', render);

  render();
})();
