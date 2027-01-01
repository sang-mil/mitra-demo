'use strict';
(() => {
  const D = window.MITRA_SCREENS;
  const T = D.talk;
  const app = document.getElementById('app');
  const toastBox = document.getElementById('toast');
  const state = { group: '전체', editing: null, mine: T.points.map(p => p.mine) };

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const quote = s => `“${esc(s)}”`;
  const mark = s => `<b class="mark">${esc(s)}</b>`;
  const icon = d => `<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="${d}"/></svg>`;
  const LEFT = icon('M15 5l-7 7 7 7');
  const RIGHT = icon('M9 5l7 7-7 7');
  const kick = (left, right = '') => `<div class="kick"><b>${left}</b><span>${right}</span></div>`;
  const conn = (a, b) => `<svg class="conn ${a}-${b}" aria-hidden="true" width="12" height="20" viewBox="0 0 12 20"><circle class="a" cx="6" cy="4" r="2.4"/><path class="a" d="M6 8v4" stroke-dasharray="1.5 1.5"/><circle class="b" cx="6" cy="16" r="2.4"/></svg>`;
  // 예시 내용이 있는 항목은 링크, 없는 항목은 안내만 띄우는 버튼
  const row = (open, href, cls, inner) => open ? `<a class="${cls}" href="${href}">${inner}</a>` : `<button type="button" class="${cls}" data-act="sample">${inner}</button>`;

  const header = (title, right = '', back = '') =>
    `<header class="top">${back ? `<a class="back" href="${back}" aria-label="뒤로">${LEFT}</a>` : ''}<span class="title">${title}</span><span class="side">${right}</span></header>`;
  const tabs = on => `<nav class="tabs" aria-label="주요 화면">${[['home', '홈'], ['reports', '리포트'], ['look', '돌아보기']]
    .map(([id, name]) => `<a href="#/${id}"${id === on ? ' aria-current="page"' : ''}>${name}</a>`).join('')}</nav>`;
  const main = (inner, cls = '') => `<main class="body ${cls}" tabindex="-1">${inner}</main>`;

  // 1 시작
  const start = () => main(`
    <div class="logo">MITRA</div>
    <div class="scene">
      <div class="card ink l">“나 오늘 진짜 지친다”</div>${conn('ink', 'red')}
      <div class="card red r">“그럼 ${mark('좀 쉬어')}”</div>${conn('red', 'ink')}
      <div class="card dash l">“……응”</div>
    </div>
    <h1>그때 뭐라고<br>말할 걸 그랬을까</h1>
    <p>대화가 막힌 곳을 찾고, 다르게 말해 봐요.</p>
    <div class="go"><a class="btn solid" href="#/home">시작하기</a><small>녹음한 소리는 이 폰에만 남아요</small></div>`, 'start');

  // 2 홈
  const home = () => `<header class="top"><span class="logo">MITRA</span></header>` + main(`
    <div><h1>오늘 돌아볼 대화 ${D.today.length}개</h1><p class="lead">하나를 골라 복기를 시작해요</p></div>
    ${D.today.map(t => row(t.open, '#/talk', 'card strong time', `<span>${t.from} ~ ${t.to}</span>${RIGHT}`)).join('')}
    <section class="past"><h2>지난 대화</h2>
      ${D.past.map(t => row(false, '', 'line', `<span><b>${esc(t.title)}</b><small>${t.who}, ${t.when}</small></span>${RIGHT}`)).join('')}
    </section>`) + tabs('home');

  // 3 대화 그래프
  const talk = () => {
    const nodes = T.flow.map((n, i) => {
      const line = i ? conn(T.flow[i - 1].kind === 'stuck' ? 'red' : 'ink', n.kind === 'stuck' ? 'red' : 'ink') : '';
      if (n.kind === 'stuck') {
        const p = T.points[n.point - 1];
        return `${line}<a class="card red" href="#/talk/${n.point}/rules">${kick(`막힌 지점 ${n.point}, 나`, p.at)}
          <span class="q">“${esc(n.before)}${mark(p.phrase)}${esc(n.after)}”</span>
          <span class="foot"><span>${n.note}</span><b>원칙 보기</b></span></a>`;
      }
      return `${line}<div class="card ${n.kind === 'reply' ? 'dash' : 'ink'}">${kick(n.who, n.at)}<span class="q">${quote(n.text)}</span><small>${n.note}</small></div>`;
    }).join('');
    return header(T.title, T.length, '#/home') + main(`<h1>어디서 대화가 막혔을까</h1>${nodes}`, 'graph')
      + `<footer class="bar"><span><b class="redtext">빨간 테두리</b>를 눌러 보세요</span><a class="btn" href="#/report">리포트 보기</a></footer>`;
  };

  // 4 적용할 원칙
  const rules = n => {
    const p = T.points[n - 1];
    return header(T.title, `지점 ${n}`, '#/talk') + main(`
      <h1>이 지점에서 적용할<br>원칙 3가지</h1>
      <div class="note red"><b>${p.at}</b> ${quote(p.phrase)}</div>
      <p>[추정] ${esc(p.why)}</p>
      ${p.rules.map((r, i) => `<div class="card ink"><small>${r.from}</small><h2>${i + 1}. ${esc(r.title)}</h2><p>${esc(r.text)}</p></div>`).join('')}`)
      + `<footer class="bar"><a class="btn sq" href="#/talk" aria-label="대화 그래프로 돌아가기">${LEFT}</a>
        <span class="step"><i aria-hidden="true"><em class="on"></em><em></em></i>다음: 표현 예시</span>
        <a class="btn solid sq" href="#/talk/${n}/words" aria-label="표현 예시 보기">${RIGHT}</a></footer>`;
  };

  // 5 표현 예시
  const words = n => {
    const p = T.points[n - 1];
    const edit = state.editing === n;
    const last = n === T.points.length;
    return header(T.title, `지점 ${n}`, `#/talk/${n}/rules`) + main(`
      <h1>이렇게 말해 보면 어떨까요</h1>
      <div class="note"><small>내가 한 말</small><br>“${mark(p.phrase)}”</div>
      <div class="card strong"><div class="mine"><b id="mine-label">내 말투로</b><button type="button" class="btn small" data-act="${edit ? 'save' : 'edit'}" data-n="${n}">${edit ? '저장' : '고치기'}</button></div>
        ${edit ? `<textarea id="mine" aria-labelledby="mine-label" rows="5" maxlength="300">${esc(state.mine[n - 1])}</textarea>` : `<span class="q big">${quote(state.mine[n - 1])}</span>`}</div>
      <div class="card ink">${kick('차분하게')}<span class="q">${quote(p.calm)}</span></div>
      <div class="card dash">${kick('예상 반응 [추정]')}<span class="q">${quote(p.expected)}</span><small>실제로 나눈 말이 아니에요</small></div>`)
      + `<footer class="bar"><a class="btn sq" href="#/talk/${n}/rules" aria-label="원칙으로 돌아가기">${LEFT}</a>
        <a class="btn solid wide" href="${last ? '#/report' : '#/talk'}">${last ? '대화 리포트 보기' : '그래프로 돌아가기'}</a></footer>`;
  };

  // 6 대화 리포트
  const report = () => header(T.title, '리포트', '#/talk') + main(`
    <h1>${T.report.summary.map(esc).join('<br>')}</h1>
    <div class="card red stucks">${kick(`막힌 지점 ${T.points.length}곳`)}
      ${T.points.map((p, i) => `<a href="#/talk/${i + 1}/rules"><b>${p.at}</b><span>${quote(p.phrase)}</span>${RIGHT}</a>`).join('')}</div>
    <div class="card ink">${kick('잘 이어진 순간', T.report.good.at)}<span class="q">${esc(T.report.good.text)}</span></div>
    <div class="card strong pad">${kick('다음에 해 볼 것 하나')}<h2 class="big">${esc(T.report.next.title)}</h2><p>${esc(T.report.next.text)}</p><a class="btn solid" href="#/look">해 볼래요</a></div>
    <a class="more" href="#/reports">다른 대화 리포트 보기</a>`, 'gap14 notabs');

  // 7 리포트 보관함
  const reports = () => {
    const list = D.reports.filter(r => state.group === '전체' || r.group === state.group);
    return header('리포트', `대화 ${list.length}번`) + main(`
      <div class="chips" role="group" aria-label="누구와의 대화인지 고르기">${D.groups.map(g => `<button type="button" data-act="group" data-g="${g}" aria-pressed="${g === state.group}">${g}</button>`).join('')}</div>
      ${list.map(r => row(r.open, '#/report', 'card ink', `${kick(r.who, r.when)}<span class="name">${esc(r.title)}</span><span class="marks">${'<i class="full"></i>'.repeat(r.stuck)}<span>막힌 지점 ${r.stuck}곳</span></span>`)).join('')}`, 'gap14') + tabs('reports');
  };

  // 8 나의 대화 돌아보기
  const look = () => {
    const L = D.look;
    const hits = L.talks.filter(t => t.hit).length;
    return header('나의 대화 돌아보기') + main(`
      <h1>대화 ${L.talks.length}번을 모아 보니</h1>
      <div class="card dash">${kick('자주 이래요 [추정]')}<h2 class="big">${esc(L.habit)}</h2>
        <div class="dots" aria-hidden="true">${L.talks.map(t => `<span class="${t.hit ? 'hit' : ''}"><i></i>${t.who}</span>`).join('')}</div>
        <small>${L.talks.length}번 중 ${hits}번 그랬어요</small></div>
      <div class="card red said">${kick('그때 내가 한 말')}${L.said.map(s => `<div><span class="q">“${mark(s.text)}”</span><small>${s.who}에게</small></div>`).join('')}</div>
      <div class="card ink good">${kick('잘 이어진 순간')}${L.good.map(g => `<span class="q">${esc(g.text)}</span><small>${g.who}</small>`).join('')}</div>
      <div class="card strong pad">${kick('해 보기로 한 것')}<h2>${esc(T.report.next.title)}</h2><small>방금 정했어요. 다음 대화 뒤에 물어볼게요</small>
        <div class="trying"><b>${esc(L.trying.title)}</b><span class="marks">${Array.from({ length: L.trying.total }, (_, i) => `<i class="ink${i >= L.trying.total - L.trying.done ? ' on' : ''}"></i>`).join('')}<span>${L.trying.total}번 중 ${L.trying.done}번 해 봤어요</span></span></div></div>`, 'gap14') + tabs('look');
  };

  const NAMES = { home: '홈', talk: '대화 그래프', report: '대화 리포트', reports: '리포트 보관함', look: '나의 대화 돌아보기' };
  const PAGES = { home, talk, report, reports, look };
  const render = () => {
    const [page = '', n, sub] = location.hash.replace(/^#\/?/, '').split('/');
    const point = Number(n);
    let html, name;
    if (page === 'talk' && T.points[point - 1] && (sub === 'rules' || sub === 'words')) {
      html = (sub === 'rules' ? rules : words)(point);
      name = sub === 'rules' ? '적용할 원칙' : '표현 예시';
    } else {
      html = (Object.hasOwn(PAGES, page) ? PAGES[page] : start)();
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
    app.querySelector(focus)?.focus({ preventScroll: true });
  };

  app.addEventListener('click', e => {
    const b = e.target.closest('[data-act]');
    if (!b) return;
    const n = Number(b.dataset.n);
    if (b.dataset.act === 'sample') toast('예시는 오늘 오후 3:10 대화만 열 수 있어요');
    if (b.dataset.act === 'group') { state.group = b.dataset.g; redraw(`[data-g="${state.group}"]`); }
    if (b.dataset.act === 'edit') { state.editing = n; redraw('#mine'); }
    if (b.dataset.act === 'save') {
      const text = document.getElementById('mine').value.trim();
      if (!text) return toast('한 글자 이상 적어 주세요');
      state.mine[n - 1] = text;
      state.editing = null;
      redraw('[data-act="edit"]');
    }
  });

  window.addEventListener('hashchange', () => {
    state.editing = null;
    render();
    app.querySelector('.body').focus({ preventScroll: true });
  });
  render();
})();
