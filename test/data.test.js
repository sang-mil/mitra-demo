// node --test test/  : 화면마다 인용·시각·지표가 같은 대화를 가리키는지 확인
const test = require('node:test');
const assert = require('node:assert');
global.window = {};
require('../data.js');
require('../corpus_data.js');
const showcase = window.MITRA_DATA.conversations;
const all = [...showcase, ...window.MITRA_CORPUS_CONVERSATIONS];
const sec = t => t.split(':').reduce((a, b) => a * 60 + Number(b), 0);
const strip = s => String(s).replace(/^[“"]|[”"]$/g, '').trim();
// 긴 발화는 카드에서 …로 줄여 보여 준다
const same = (full, quote) => { const q = strip(quote); return strip(full) === q || (q.endsWith('…') && strip(full).startsWith(q.slice(0, -1))); };
const isTime = s => /^\d+:\d\d(:\d\d)?$/.test(s);

for (const c of all) {
  const problems = [];
  const check = (ok, msg) => { if (!ok) problems.push(msg); };
  const max = sec(c.duration);
  const has = (text, at, who) => c.dialogueTurns.some(t => t.at === at && same(t.text, text) && (!who || t.speaker === who));

  c.dialogueTurns.forEach(t => check(sec(t.at) <= max, `발화 시각이 대화 길이를 넘음 ${t.at}`));
  c.dialogueTurns.forEach((t, i, a) => i && check(sec(a[i - 1].at) <= sec(t.at), `발화 순서 ${t.at}`));
  c.scenes.forEach(s => {
    check(has(s.mineText, s.stamp, 'me'), `지점 발화 불일치 ${s.stamp} ${s.mineText.slice(0, 30)}`);
    check(has(s.graph.sceneQuote, s.graph.sceneAt, 'other'), `앞 발화 불일치 ${s.graph.sceneAt} ${s.graph.sceneQuote.slice(0, 30)}`);
    if (s.graph.actualReactionAt !== s.stamp) check(has(s.graph.actualReaction, s.graph.actualReactionAt, 'other'), `반응 불일치 ${s.graph.actualReactionAt} ${s.graph.actualReaction.slice(0, 30)}`);
    if (s.graph.highlightPhrase) check(s.mineText.includes(s.graph.highlightPhrase), `밑줄 구절 없음 ${s.stamp}`);
    const pause = /멈춤 ([\d.]+)/.exec(`${s.graph.actualReactionCue} ${s.prosodyLine}`);
    if (pause) check(Number(pause[1]) <= c.prosody.pauseMs / 1000 + 0.05, `최대 침묵 ${c.prosody.pauseLabel} < ${pause[1]}`);
  });
  (c.graphNodes || []).filter(n => n.quote).forEach(n => check(has(n.quote, n.time), `그래프 발화 불일치 ${n.time}`));
  c.utterances.forEach(u => check(isTime(u.at) && Math.abs(sec(u.at) * 1000 - u.startMs) <= 1000, `startMs 불일치 ${u.id}`));
  if (!c.isCorpus) c.utterances.forEach(u => check(c.dialogueTurns.some(t => t.at === u.at && t.text === u.maskedText.replace(/^\[인물 A\]: /, '')), `확인 화면 발화 불일치 ${u.id} ${u.at}`));
  c.report.strengths.filter(s => isTime(s.at)).forEach(s => check(sec(s.at) <= max && (c.isCorpus || c.dialogueTurns.some(t => t.at === s.at && t.speaker === 'me')), `잘 이어진 점 ${s.at}`));
  if (!c.isCorpus) c.chapters.forEach(ch => {
    const [a, b] = ch.timeRange.split('–').map(sec);
    ch.turnIds.forEach(id => { const t = c.dialogueTurns.find(x => x.id === id); check(sec(t.at) >= a && sec(t.at) <= b, `장 범위 밖 ${id} ${t.at}`); });
  });
  const shown = JSON.stringify([c.dialogueTurns, c.scenes, c.report, c.graphNodes, c.utterances.map(u => u.maskedText)]);
  c.redactions.filter(r => r.kind !== '식별자').forEach(r => check(!shown.includes(r.raw), `가린 정보 노출 ${r.raw}`));
  if (c.isCorpus) {
    check(c.defaultIntent === '', '적지 않은 의도');
    check(c.scenes.every(s => s.severity === 'look'), '근거 없는 막힌 지점');
  }
  test(c.label, () => assert.deepStrictEqual(problems, []));
}
