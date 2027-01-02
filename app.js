'use strict';
(() => {
  const D = window.MITRA_SCREENS;
  const T = D.talk;
  const app = document.getElementById('app');
  const toastBox = document.getElementById('toast');
  const state = { card: 0, seen: new Set(), editing: null, mine: T.points.map(p => p.mine), sort: 'new', panel: '', query: '', month: 0 };

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const quote = s => `“${esc(s)}”`;
  const mark = s => `<b class="mark">${esc(s)}</b>`;
  const icon = d => `<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="${d}"/></svg>`;
  const LEFT = icon('M15 5l-7 7 7 7');
  const RIGHT = icon('M9 5l7 7-7 7');
  const ARROW = icon('M4 12h15M13 6l6 6-6 6');
  const SEARCH = icon('M16 16l5 5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0z');
  const CAL = icon('M3 5.5h18v15H3zM3 10h18M8 2.5v5M16 2.5v5M7 14h2M11 14h2M15 14h2M7 17h2M11 17h2');
  const WAVE = icon('M5 10v4M9 7v10M12 9v6M15 6v12M19 10v4');
  const AGAIN = icon('M19 12a7 7 0 1 1-2-5M17 3v4h-4');
  const kick = (left, right = '') => `<div class="kick"><b>${left}</b><span>${right}</span></div>`;
  const conn = (a, b) => `<svg class="conn ${a}-${b}" aria-hidden="true" width="12" height="20" viewBox="0 0 12 20"><circle class="a" cx="6" cy="4" r="2.4"/><path class="a" d="M6 8v4" stroke-dasharray="1.5 1.5"/><circle class="b" cx="6" cy="16" r="2.4"/></svg>`;
  const ruleCard = (r, n = '') => `<div class="card ink"><small>${r.from}</small><h2>${n}${esc(r.title)}</h2><p>${esc(r.text)}</p></div>`;

  const header = title => `<header class="top"><span class="title">${title}</span></header>`;
  const talkHeader = (right = '') => `<header class="top"><a class="wave" href="#/home" aria-label="홈으로">${WAVE}</a><span class="title">${T.title}</span><span class="side">${right}</span></header>`;
  const tabs = on => `<nav class="tabs" aria-label="주요 화면">${[['home', '홈'], ['records', '기록'], ['report', '리포트']]
    .map(([id, name]) => `<a href="#/${id}"${id === on ? ' aria-current="page"' : ''}>${name}</a>`).join('')}</nav>`;
  const main = (inner, cls = '') => `<main class="body ${cls}" tabindex="-1">${inner}</main>`;

  // 시작
  const start = () => main(`
    <div class="brand"><h1 class="logo">MITRA</h1><p>AI 커뮤니케이션 코치</p></div>
    <a class="btn solid" href="#/home">시작하기</a>`, 'start');

  // 홈 · 대화 선택
  const home = () => {
    const t = D.today[state.card];
    return `<header class="top"><span class="logo">MITRA</span></header>` + main(`
      <h1>오늘 돌아볼 대화</h1>
      <section class="deck" aria-label="오늘 대화 ${D.today.length}개 중 ${state.card + 1}번째">
        <div class="card strong"><b class="time">${t.time}</b><span class="len">${t.length}</span>
          ${t.open ? `<a class="btn solid" href="#/talk" draggable="false">복기 시작하기${ARROW}</a>` : `<button type="button" class="btn solid" data-act="closed">복기 시작하기${ARROW}</button>`}</div>
      </section>
      <div class="pager">${D.today.map((d, i) => `<button type="button" data-act="card" data-n="${i}" aria-label="${d.time} 대화"${i === state.card ? ' aria-current="true"' : ''}><i></i></button>`).join('')}</div>
      <h2 class="sec">오늘의 대화 원칙</h2>
      ${D.todayRules.map(r => ruleCard(r)).join('')}`) + tabs('home');
  };

  // 대화 그래프
  const talk = () => {
    const nodes = T.flow.map((n, i) => {
      const line = i ? conn(T.flow[i - 1].kind === 'stuck' ? 'red' : 'ink', n.kind === 'stuck' ? 'red' : 'ink') : '';
      if (n.kind === 'stuck') {
        const p = T.points[n.point - 1];
        return `${line}<a class="card red" href="#/talk/${n.point}/rules">${kick(`<i class="dot"></i>막힌 지점 ${n.point} · 나의 발화`, p.at)}
          <span class="q">“${esc(n.before)}${mark(p.phrase)}${esc(n.after)}”</span>
          <span class="foot"><span>${n.note}</span><b>${state.seen.has(n.point) ? '다시 보기' : '원칙 보기'} →</b></span></a>`;
      }
      return `${line}<div class="card ${n.kind === 'reply' ? 'dash' : 'ink'}">${kick(n.who, n.at)}<span class="q">${quote(n.text)}</span><small>${n.note}</small></div>`;
    }).join('');
    const all = state.seen.size === T.points.length;
    return talkHeader('대화 그래프') + main(`<h1>어디서 대화가 막혔을까</h1>${nodes}<div class="end">${T.end}</div>`, 'graph')
      + `<footer class="bar hint"><span><i class="dot"></i>${all ? '막힌 지점을 모두 확인했어요' : '빨간 테두리 발화를 눌러 원칙과 표현 보기'}</span><b class="redtext">${state.seen.size} / ${T.points.length} 확인</b></footer>`;
  };

  const step = (on, text) => `<span class="step"><i aria-hidden="true"><em${on ? '' : ' class="on"'}></em><em${on ? ' class="on"' : ''}></em></i>${text}</span>`;

  // 적용할 원칙 3가지
  const rules = n => {
    const p = T.points[n - 1];
    return talkHeader() + main(`
      <h1>이 지점에서 적용할<br>원칙 ${p.rules.length}가지</h1>
      <div class="note">지점 ${n} · ${p.at} — ${quote(p.short)}</div>
      ${p.rules.map((r, i) => ruleCard(r, `${i + 1}. `)).join('')}`)
      + `<footer class="bar"><a class="btn sq" href="#/talk" aria-label="대화 그래프로 돌아가기">${LEFT}</a>${step(0, '다음: 구체적인 표현 예시')}
        <a class="btn solid sq" href="#/talk/${n}/words" aria-label="구체적인 표현 예시 보기">${RIGHT}</a></footer>`;
  };

  // 구체적인 표현 예시
  const words = n => {
    const p = T.points[n - 1];
    const edit = state.editing === n;
    return talkHeader() + main(`
      <h1>이렇게 말해 보면<br>어떨까요</h1>
      <div class="card ink pad">${kick('차분한 설득 표현', '문헌 표준안')}<span class="q">${quote(p.calm)}</span></div>
      <div class="card strong pad"><div class="mine"><b id="mine-label">친한 친구 말투 표현</b><button type="button" class="btn small" data-act="${edit ? 'save' : 'edit'}" data-n="${n}">${edit ? '저장' : '고치기'}</button></div>
        ${edit ? `<textarea id="mine" aria-labelledby="mine-label" rows="6" maxlength="300">${esc(state.mine[n - 1])}</textarea>` : `<span class="q">${quote(state.mine[n - 1])}</span>`}</div>
      <div class="card dash pad">${kick('예상 반응 (AI 추정)')}<span class="q">${quote(p.expected)}</span><small>※ 실제 측정값이 아닌 원칙 기반 예상 시나리오입니다.</small></div>`)
      + `<footer class="bar"><a class="btn sq" href="#/talk/${n}/rules" aria-label="원칙으로 돌아가기">${LEFT}</a>${step(1, '다른 문제 지점 보기')}
        <a class="btn solid again" href="#/talk">그래프${AGAIN}</a></footer>`;
  };

  // 기록 (리포트 보관함)
  const months = [...new Set(D.records.map(r => r.month))];
  const recordList = rule => {
    const q = state.query.trim();
    const list = D.records.filter(r => (!rule || r.rule === rule) && (!state.month || r.month === state.month) && (!q || (r.title + r.said).includes(q)));
    if (state.sort === 'old') list.reverse();
    const groups = [...new Set(list.map(r => r.month))];
    const count = `${rule || state.month || q ? '찾은 대화' : '전체'} ${list.length}건`;
    const html = groups.map(m => {
      const g = list.filter(r => r.month === m);
      return `<section><h2 class="month"><span>${m}월</span><small>${g.length}건</small></h2>${g.map(r =>
        `<button type="button" class="line" data-act="record"><span><b>${esc(r.title)}</b><small>${quote(r.said)}</small></span><small>${r.month}월 ${r.day}일</small>${RIGHT}</button>`).join('')}</section>`;
    }).join('') || '<p class="none">맞는 대화가 없어요. 다른 말로 찾아보세요.</p>';
    return { count, html };
  };
  const records = n => {
    const rule = D.rules[n - 1] ? n : 0;
    const { count, html } = recordList(rule);
    const tool = (id, name, svg) => `<button type="button" class="tool" data-act="panel" data-p="${id}" aria-label="${name}" aria-expanded="${state.panel === id}">${svg}</button>`;
    return `<header class="top tall"><h1 class="title">대화 리포트</h1></header>
      <div class="tools"><b id="count" role="status">${count}</b><label class="sort"><select id="sort" aria-label="정렬"><option value="new">최신순</option><option value="old"${state.sort === 'old' ? ' selected' : ''}>오래된순</option></select></label>${tool('search', '대화 찾기', SEARCH)}${tool('month', '달 고르기', CAL)}</div>
      ${state.panel === 'search' ? `<div class="panel"><input id="query" type="search" placeholder="제목이나 했던 말로 찾기" aria-label="제목이나 했던 말로 찾기" value="${esc(state.query)}"></div>` : ''}
      ${state.panel === 'month' ? `<div class="panel chips" role="group" aria-label="달 고르기">${[0, ...months].map(m => `<button type="button" data-act="month" data-m="${m}" aria-pressed="${m === state.month}">${m ? `${m}월` : '전체'}</button>`).join('')}</div>` : ''}
      ${rule ? `<div class="panel picked"><span>${esc(D.rules[rule - 1].title)}</span><a href="#/records">전체 보기</a></div>` : ''}`
      + main(html, 'records') + tabs('records');
  };

  // 리포트
  const report = () => {
    const total = D.records.length;
    const pct = n => Math.round(n / total * 100);
    const counts = D.rules.map((_, i) => D.records.filter(r => r.rule === i + 1).length);
    const top = counts.reduce((a, b) => a + b, 0);
    const parts = [...D.rules.map((r, i) => ({ name: `${i + 1}위 ${r.short}`, n: counts[i] })), { name: '그 외 원칙', n: total - top }];
    let at = 0;
    const spot = v => { const a = v / total * 2 * Math.PI; return `${(50 + 48 * Math.sin(a)).toFixed(2)} ${(50 - 48 * Math.cos(a)).toFixed(2)}`; };
    const pie = parts.map((p, i) => `<path class="c${i}" d="M50 50L${spot(at)}A48 48 0 ${p.n > total / 2 ? 1 : 0} 1 ${spot(at += p.n)}Z"/>`).join('');
    return header('나의 대화 리포트') + main(`
      <h1>자주 놓친 원칙 ${D.rules.length}가지</h1>
      <ol class="card ink pad rank">${D.rules.map((r, i) => `<li><i aria-hidden="true">${i + 1}</i><div><b>${esc(r.title)}</b><a href="#/records/${i + 1}">&gt;&gt; 지난 대화 돌아보기</a></div><span><b>${counts[i]}</b>회</span></li>`).join('')}</ol>
      <div class="card ink pad"><h2 class="sub">놓친 원칙 비율</h2>
        <div class="ratio"><svg viewBox="0 0 100 100" aria-hidden="true">${pie}<circle cx="50" cy="50" r="48"/></svg>
          <ul>${parts.map((p, i) => `<li><i class="c${i}"></i><span>${p.name}</span><b>${pct(p.n)}%</b><small>${p.n}회</small></li>`).join('')}</ul></div>
        <p class="sum">상위 ${D.rules.length}개 원칙이 전체 중 <b>${pct(top)}%(${top}회)</b>를 차지해요.</p></div>`, 'gap14') + tabs('report');
  };

  const NAMES = { home: '홈', talk: '대화 그래프', records: '대화 리포트', report: '나의 대화 리포트' };
  const PAGES = { home, talk, records, report };
  const render = () => {
    const [page = '', n, sub] = location.hash.replace(/^#\/?/, '').split('/');
    const point = Number(n);
    let html, name;
    if (page === 'talk' && T.points[point - 1] && (sub === 'rules' || sub === 'words')) {
      if (sub === 'words') state.seen.add(point);
      html = (sub === 'rules' ? rules : words)(point);
      name = sub === 'rules' ? '적용할 원칙 3가지' : '구체적인 표현 예시';
    } else {
      html = (Object.hasOwn(PAGES, page) ? PAGES[page] : start)(point);
      name = NAMES[page];
    }
    app.innerHTML = html;
    document.title = name ? `${name} | MITRA` : 'MITRA 대화 복기';
  };

  let timer;
  const toast = text => {
    toastBox.textContent = text;
    toastBox.className = 'show';
    clearTimeout(timer);
    timer = setTimeout(() => { toastBox.className = ''; }, 2600);
  };

  // 같은 화면 안에서 다시 그릴 때는 스크롤 위치를 지킨다
  const redraw = focus => {
    const y = app.querySelector('.body').scrollTop;
    render();
    app.querySelector('.body').scrollTop = y;
    if (focus) app.querySelector(focus)?.focus({ preventScroll: true });
  };

  app.addEventListener('click', e => {
    const b = e.target.closest('[data-act]');
    if (!b) return;
    const n = Number(b.dataset.n);
    if (b.dataset.act === 'card') { state.card = n; redraw(`[data-act="card"][data-n="${n}"]`); }
    if (b.dataset.act === 'closed') {
      state.card = D.today.findIndex(t => t.open);
      redraw('.deck .btn');
      toast(`예시는 ${D.today[state.card].time} 대화로 볼 수 있어요`);
    }
    if (b.dataset.act === 'record') toast('지난 기록은 아직 예시 목록만 있어요');
    if (b.dataset.act === 'panel') {
      state.panel = state.panel === b.dataset.p ? '' : b.dataset.p;
      state.query = '';
      state.month = 0;
      redraw(state.panel === 'search' ? '#query' : `[data-p="${b.dataset.p}"]`);
    }
    if (b.dataset.act === 'month') { state.month = Number(b.dataset.m); redraw(`[data-m="${state.month}"]`); }
    if (b.dataset.act === 'edit') { state.editing = n; redraw('#mine'); }
    if (b.dataset.act === 'save') {
      const text = document.getElementById('mine').value.trim();
      if (!text) return toast('한 글자 이상 적어 주세요');
      state.mine[n - 1] = text;
      state.editing = null;
      redraw('[data-act="edit"]');
    }
  });

  app.addEventListener('change', e => {
    if (e.target.id === 'sort') { state.sort = e.target.value; redraw('#sort'); }
  });
  // 글자를 치는 동안 입력 칸은 그대로 두고 목록만 바꾼다
  app.addEventListener('input', e => {
    if (e.target.id !== 'query') return;
    state.query = e.target.value;
    const { count, html } = recordList(Number(location.hash.split('/')[2]) || 0);
    app.querySelector('.records').innerHTML = html;
    document.getElementById('count').textContent = count;
  });

  // 홈 카드 옆으로 넘기기
  let from = null;
  app.addEventListener('pointerdown', e => { from = e.target.closest('.deck') ? e.clientX : null; });
  app.addEventListener('pointerup', e => {
    if (from === null) return;
    const move = e.clientX - from;
    from = null;
    const next = state.card + (move < 0 ? 1 : -1);
    if (Math.abs(move) > 40 && D.today[next]) { state.card = next; redraw(); }
  });

  window.addEventListener('hashchange', () => {
    Object.assign(state, { editing: null, panel: '', query: '', month: 0 });
    render();
    app.querySelector('.body').focus({ preventScroll: true });
  });
  render();
})();
