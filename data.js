// MITRA App Data — Long Multi-Chapter Conversations (Archival Proof v1.0)
// Virtual sample conversations for UI preview. No real personal information exists.

window.MITRA_DATA = {
  conversations: [
    {
      id: 'persuasion_deadline',
      label: '마감 2주 전, 기능 추가 설득',
      status: 'ready',
      statusDetail: '14:30 · 3장 · 문제 지점 2곳',
      sessionId: 'ses_20261230_1512',
      recordedAt: '15:12',
      duration: '14:30',
      relation: '친한 동기',
      summary: '학교 앞 카페에서 공모전 마감 2주 전 새 기능 추가 제안을 두고 부딪힌 대화',
      expiresIn: '23:18',
      graphEndLabel: '설득 실패 · 대화 종료',
      graphNodes: [
        {
          kind: 'paper',
          kicker: '상대의 제안 · [인물 A]',
          time: '15:12:04',
          quote: '“채팅이랑 커뮤니티도 같이 넣으면 심사위원이 훨씬 좋아하지 않을까?”',
          meta: '상태 (추정): 결과물을 잘 만들고 싶은 의욕'
        },
        { kind: 'problem', sceneIdx: 0 },
        {
          kind: 'muted',
          kicker: '상대 반응 · [인물 A]',
          time: '15:12:25',
          quote: '“…잘해보자고 아이디어 낸 건데 왜 그렇게 말해? 됐어, 그냥 네 맘대로 해.”',
          meta: '멈춤 2.1초 · 자존심 방어'
        },
        { kind: 'problem', sceneIdx: 1 },
        {
          kind: 'muted',
          kicker: '최종 반응 · 대화 단절',
          time: '15:12:43',
          quote: '“알았다고. 더 얘기할 필요 없겠네.”',
          meta: '대화 종료 · 관계 냉각'
        }
      ],
      redactions: [
        { raw: '민준', masked: '인물 A', kind: '이름' },
        { raw: '공모전 카페', masked: '[장소 일반화]', kind: '장소' }
      ],
      utterances: [
        { id: 'p1', at: '15:12:04', startMs: 124000, speaker: 'other', speakerLabel: '인물 A', hasRedaction: true, rawText: '민준: 채팅이랑 커뮤니티도 같이 넣으면 심사위원이 훨씬 좋아하지 않을까?', maskedText: '[인물 A]: 채팅이랑 커뮤니티도 같이 넣으면 심사위원이 훨씬 좋아하지 않을까?' },
        { id: 'p2', at: '15:12:14', startMs: 134000, speaker: 'me', speakerLabel: '나', hasRedaction: false, rawText: '야, 마감 2주 남은 거 몰라? 그 정도 일정 계산도 안 돼? 그거 넣으면 그냥 다 망한다니까.', maskedText: '야, 마감 2주 남은 거 몰라? 그 정도 일정 계산도 안 돼? 그거 넣으면 그냥 다 망한다니까.' },
        { id: 'p3', at: '15:12:25', startMs: 145000, speaker: 'other', speakerLabel: '인물 A', pauseBeforeSec: 2.1, hasRedaction: false, rawText: '…잘해보자고 아이디어 낸 건데 왜 그렇게 말해? 됐어, 그냥 네 맘대로 해.', maskedText: '…잘해보자고 아이디어 낸 건데 왜 그렇게 말해? 됐어, 그냥 네 맘대로 해.' }
      ],
      prosody: { pauseMs: 2100, pauseLabel: '2.1s', speechRateSylPerSec: 6.3, rateLabel: '6.3 음절/s', overlapCount: 1, overlapLabel: '1회' },
      defaultIntent: '마감 2주 전이라 핵심 기능 완성도를 지키고 싶었다.',
      chapters: [
        {
          id: 'pd_ch1',
          title: '1장 · 카페 도착과 아이디어 공유',
          timeRange: '00:00–04:10',
          summary: '진행 상황 확인과 새 기능 제안',
          defaultCollapsed: true,
          turnIds: ['pt_1', 'pt_2', 'pt_3']
        },
        {
          id: 'pd_ch2',
          title: '2장 · 일정 반박과 설득 충돌',
          timeRange: '04:11–10:20',
          summary: '비아냥 섞인 반문으로 대화가 닫힌 지점',
          defaultCollapsed: false,
          turnIds: ['pt_4', 'pt_5', 'pt_6', 'pt_7']
        },
        {
          id: 'pd_ch3',
          title: '3장 · 일반화 비난과 대화 단절',
          timeRange: '10:21–14:30',
          summary: '감정을 덮은 비난 뒤 대화가 종료된 구간',
          defaultCollapsed: true,
          turnIds: ['pt_8', 'pt_9', 'pt_10']
        }
      ],
      dialogueTurns: [
        { id: 'pt_1', speaker: 'other', speakerLabel: '인물 A', at: '15:09:40', text: '핵심 화면 와이어프레임은 거의 다 잡혔네. 생각보다 깔끔하다.' },
        { id: 'pt_2', speaker: 'me', speakerLabel: '나', at: '15:10:12', text: '응, 이제 API 붙이는 거랑 발표 자료만 남았어.' },
        { id: 'pt_3', speaker: 'other', speakerLabel: '인물 A', at: '15:11:30', text: '근데 좀 더 임팩트 있으면 좋을 것 같은데.' },
        { id: 'pt_4', speaker: 'other', speakerLabel: '인물 A', at: '15:12:04', text: '채팅이랑 커뮤니티도 같이 넣으면 심사위원이 훨씬 좋아하지 않을까?' },
        { id: 'pt_5', speaker: 'me', speakerLabel: '나', at: '15:12:14', overlapLabel: '말 겹침 1회 · 0.5s', text: '야, 마감 2주 남은 거 몰라? 그 정도 일정 계산도 안 돼? 그거 넣으면 그냥 다 망한다니까.', sceneIdx: 0 },
        { id: 'pt_6', speaker: 'other', speakerLabel: '인물 A', at: '15:12:25', pauseBeforeSec: 2.1, text: '…잘해보자고 아이디어 낸 건데 왜 그렇게 말해? 됐어, 그냥 네 맘대로 해.' },
        { id: 'pt_7', speaker: 'me', speakerLabel: '나', at: '15:12:34', text: '화낼 일이 아니라 현실적으로 생각해 보라고. 넌 매번 범위만 넓히다가 끝을 못 내잖아.', sceneIdx: 1 },
        { id: 'pt_8', speaker: 'other', speakerLabel: '인물 A', at: '15:12:43', pauseBeforeSec: 2.6, text: '알았다고. 더 얘기할 필요 없겠네.' },
        { id: 'pt_9', speaker: 'me', speakerLabel: '나', at: '15:24:05', text: '응, 그래. 발표 목차는 내가 정리해 올릴게.' },
        { id: 'pt_10', speaker: 'other', speakerLabel: '인물 A', at: '15:24:48', text: '그래, 보내줘.' }
      ],
      scenes: [
        {
          id: 'pd_1', index: 1, stamp: '15:12:14', timelinePct: 36,
          title: '비아냥 섞인 반문으로 제동 건 순간',
          prosodyLine: '강한 어조 · 비아냥 반문',
          mineLabel: '일정 계산 반문',
          mineText: '“야, 마감 2주 남은 거 몰라? 그 정도 일정 계산도 안 돼? 그거 넣으면 그냥 다 망한다니까.”',
          suggestLabel: '체면 보호 + 질문으로 설득',
          suggestText: '“심사위원한테 완성도 있게 보여주고 싶어서 고민해 준 거구나. 둘 중 어느 쪽을 먼저 끝내야 더 좋을까?”',
          inferenceConsensus: '5회 중 4회: 체면 손상·방어 · 1회: 일정 압박 공감',
          inferenceRef: '15:12:14',
          sourceShort: '인간관계론 · 설득의 심리학',
          sourceFull: '데일 카네기 《인간관계론》 · 로버트 치알디니 《설득의 심리학》',
          sourceSummary: '상대의 의도를 인정하고 2주 제약을 사실로 공유한 뒤 질문으로 선택권을 건네면 방어가 내려가고 합의 가능성이 높아집니다.',
          mdp: { stateLabel: '설득 갈림길', mineShort: '강한 반문', suggestShort: '의도 인정·질문' },
          graph: {
            sceneAt: '15:12:04',
            sceneSpeaker: '상대의 제안 · [인물 A]',
            scenePlace: '학교 앞 카페 · 친한 동기 [인물 A]',
            sceneQuote: '“채팅이랑 커뮤니티도 같이 넣으면 심사위원이 훨씬 좋아하지 않을까?”',
            sceneState: '결과물을 잘 만들고 싶은 의욕',
            turningSummary: '마감은 2주뿐인데 큰 기능 추가가 제안됐다. 핵심 완성도를 지키자고 설득해야 하는 순간.',
            actualCue: '강한 어조 · 비아냥 반문',
            actualReactionSpeaker: '상대 반응 · [인물 A]',
            actualReactionAt: '15:12:25',
            actualReaction: '“…잘해보자고 아이디어 낸 건데 왜 그렇게 말해? 됐어, 그냥 네 맘대로 해.”',
            actualReactionCue: '멈춤 2.1초 · 자존심 방어',
            actualEndTag: '설득 실패 · 관계 냉각',
            highlightPhrase: '그 정도 일정 계산도 안 돼?',
            anchorText: '지점 1 · 15:12:14 — “그 정도 일정 계산도 안 돼? 다 망한다니까.”',
            standardLabel: '차분한 설득 표현',
            personalLabel: '친한 친구 말투 표현',
            takeawayNote: '일정 판단은 맞았지만, 비아냥 섞인 반문이 상대의 체면을 건드려 설득이 닫혔습니다.',
            actionTips: '1초 멈추고 답하기 · ‘~도 몰라?’ 금지 · ‘우리’ 주어 쓰기',
            structureLine: '의도 인정 → 2주 제약 공유 → 질문으로 선택권',
            principleSummary: '좋은 의도를 먼저 인정하고, 2주 제약을 사실로 공유한 뒤 질문으로 선택권을 건넨다.',
            principleTags: '카네기 · 치알디니 · 질문',
            principleExpected: '“그러네, 2주밖에 안 남긴 했구나. 그럼 핵심 먼저 끝내고 커뮤니티는 발표에 향후 확장으로 넣자.”',
            principleExpectedCard: '방어가 풀리고 핵심 기능 우선 완성, 커뮤니티는 향후 확장으로 함께 정리.',
            principleEndTag: '공동 합의 (추정)',
            perspSelf: '현실적인 마감 실패를 막고 핵심 완성도를 지키려는 책임감에서 강하게 제동 걸었다.',
            perspOther: '잘해보자는 제안을 무시당했고, “일정 계산도 안 돼?”가 능력 평가로 들릴 수 있다.',
            standardScript: '심사위원한테 완성도 있게 보여주고 싶어서 고민해 준 거구나, 아이디어 자체는 좋다. 근데 마감이 딱 2주 남아서 지금 핵심 기능 끝내는 데만 열흘 넘게 걸릴 것 같거든. 둘 중 어느 쪽을 먼저 끝내야 발표 때 점수를 더 잘 받을 수 있을까?',
            friendlyScript: '오 커뮤니티 있으면 있어 보이긴 하겠다ㅋㅋ 근데 우리 마감 2주밖에 안 남아서 지금 거 붙이기도 빡세거든. 이번엔 핵심 기능 먼저 깔끔하게 끝내고, 커뮤니티는 발표에 \'향후 확장\'으로 넣는 건 어때?',
            principles: [
              {
                title: '체면 세워 주기와 논쟁 피하기',
                source: '데일 카네기 《인간관계론》',
                why: '상대의 틀림을 비아냥으로 짚으면 논리가 아니라 자존심을 방어합니다. 체면이 상하면 옳은 말도 들리지 않습니다.'
              },
              {
                title: '공통 목표와 의도 먼저 인정하기',
                source: '로버트 치알디니 《설득의 심리학》',
                why: '반박 전에 “잘해보려고 고민했구나” 한 문장만 인정해도 방어벽이 내려가고 현실 제약을 들을 여지가 생깁니다.'
              },
              {
                title: '단정 대신 질문으로 함께 계산하기',
                source: '이어지는 질문 · Huang 외 (2017)',
                why: '“다 망해”라고 밀어붙이기보다 2주 제약을 사실로 놓고 질문으로 선택권을 건네면 스스로 우선순위를 조정합니다.'
              }
            ]
          }
        },
        {
          id: 'pd_2', index: 2, stamp: '15:12:34', timelinePct: 80,
          title: '일반화 비난으로 감정을 덮은 순간',
          prosodyLine: '일반화 비난 · 감정 무시',
          mineLabel: '일반화 비난·감정 부정',
          mineText: '“화낼 일이 아니라 현실적으로 생각해 보라고. 넌 매번 범위만 넓히다가 끝을 못 내잖아.”',
          suggestLabel: '감정 인정 + 현재 상황만 부탁',
          suggestText: '“내가 아까 너무 세게 말해서 기분 상했겠다, 미안해. 지금 꼭 넣어야 할 기능부터 같이 추려 볼 수 있을까?”',
          inferenceConsensus: '5회 중 4회: 방어·대화 단절 · 1회: 일정 압박 공감',
          inferenceRef: '15:12:34',
          sourceShort: '비폭력 대화 · 인간관계론',
          sourceFull: '마셜 로젠버그 《비폭력 대화》 · 데일 카네기 《인간관계론》',
          sourceSummary: '상대의 감정을 부정하거나 ‘매번’으로 일반화하지 않고, 지금 꼭 넣을 기능부터 함께 추리자고 부탁하면 방어가 풀립니다.',
          mdp: { stateLabel: '일반화 충돌', mineShort: '일반화 비난', suggestShort: '감정 인정·부탁' },
          graph: {
            sceneAt: '15:12:25',
            sceneSpeaker: '상대 반응 · [인물 A]',
            scenePlace: '학교 앞 카페 · 친한 동기 [인물 A]',
            sceneQuote: '“…잘해보자고 아이디어 낸 건데 왜 그렇게 말해? 됐어, 그냥 네 맘대로 해.”',
            sceneState: '마음이 식은 채 수동적으로 물러선 상태',
            turningSummary: '상대가 서운함을 표현한 직후. 감정을 부정하고 성격 일반화로 몰아붙여 대화가 닫힌 순간.',
            actualCue: '일반화 비난 · 감정 무시',
            actualReactionSpeaker: '최종 반응 · 대화 단절',
            actualReactionAt: '15:12:43',
            actualReaction: '“알았다고. 더 얘기할 필요 없겠네.”',
            actualReactionCue: '대화 종료 · 관계 냉각',
            actualEndTag: '설득 실패 · 대화 종료',
            highlightPhrase: '넌 매번 범위만 넓히다가 끝을 못 내잖아.',
            anchorText: '지점 2 · 15:12:34 — “화낼 일이 아니라… 넌 매번 범위만 넓히다가 끝을 못 내잖아.”',
            standardLabel: '차분한 설득 표현',
            personalLabel: '친한 친구 말투 표현',
            takeawayNote: '‘매번’이라는 일반화와 감정 부정이 겹치면서 상대가 더 말할 이유를 잃고 대화를 종료했습니다.',
            actionTips: '‘매번·항상’ 금지 · 감정 규정 멈추기 · 현재 상황만 말하기',
            structureLine: '사과·감정 인정 → 내 걱정 표현 → 함께 추리는 제안',
            standardScript: '내가 아까 너무 세게 말해서 기분 상했겠다, 미안해. 네 아이디어를 무시하려는 게 아니라 2주 안에 끝낼 수 있을지 걱정이 앞섰어. 잠깐 숨 고르고 지금 꼭 넣어야 할 기능부터 같이 추려 볼 수 있을까?',
            friendlyScript: '아 내가 방금 말투가 너무 셌다, 미안ㅋㅋ 네 아이디어가 별로라는 게 아니라 마감 못 맞출까 봐 급해서 그랬어. 우리 잠깐 쉬었다가 이번 마감까지 딱 들어갈 것만 같이 골라 볼래?',
            principleSummary: '상대의 상한 감정을 인정하고 ‘매번’ 같은 평가를 빼고 지금 꼭 넣을 기능부터 함께 고르자고 제안한다.',
            principleTags: '비폭력 대화 · 카네기 · 부탁',
            principleExpected: '“아냐, 나도 갑자기 기능 늘리자고 해서 그랬어. 일단 핵심부터 추려 보자.”',
            principleExpectedCard: '감정이 진정되고 핵심 기능부터 함께 추리는 대화로 회복.',
            principleEndTag: '협업 회복 (추정)',
            perspSelf: '감정 싸움을 피하고 현실적인 일정 문제를 빨리 정리하고 싶었다.',
            perspOther: '서운한 감정을 부정당하고 성격 문제(‘매번’)로 평가받아 대화를 닫을 수 있다.',
            principles: [
              {
                title: '관찰과 일반화(평가) 분리하기',
                source: '마셜 로젠버그 《비폭력 대화》',
                why: '한 번의 제안을 ‘매번’이라는 성격 문제로 넓히면 상대는 반박보다 방어로 닫힙니다. 지금 상황만 구체적으로 짚어야 합니다.'
              },
              {
                title: '감정을 규정하지 않고 인정하기',
                source: '데일 카네기 《인간관계론》',
                why: '“화낼 일이 아니라”라고 상대 감정을 부정하면 서운함이 더 커집니다. 내 말투 때문에 상했을 마음을 먼저 인정해야 합니다.'
              },
              {
                title: '과거 지적 대신 지금 부탁 말하기',
                source: '마셜 로젠버그 《비폭력 대화》',
                why: '지나간 잘못을 따지는 대신 “지금 꼭 넣을 기능부터 같이 추려 볼까?”처럼 실행 가능한 부탁으로 대화를 이어 갑니다.'
              }
            ]
          }
        }
      ],
      initialChat: [
        { role: 'ai', text: '“일정 판단은 현실적이었지만, 반문형 표현과 일반화 비난이 겹쳐 대화가 닫혔어요. 친한 친구에게 편한 말투로 한 문장만 바꾼다면 어떤 표현이 좋을까요?”' }
      ],
      draftSolution: {
        id: 'sol_persuasion',
        trigger: '친한 동기·동료가 마감 직전 큰 기능 추가를 제안할 때',
        target: '친한 동기',
        action: '의도 먼저 인정하고 제약을 사실로 공유한 뒤 질문하기',
        condition: '핵심 일정 여유가 충분할 때는 함께 검토',
        reason: '체면을 지키면서 현실 범위를 설득하고 싶음',
        source: '인간관계론 + 설득의 심리학 + 비폭력 대화 + 사용자 수정'
      },
      report: {
        headline: '일정 판단은 맞았지만, 반문형 비아냥과 일반화 비난이 겹쳐 대화가 닫힌 대화였어요',
        summary: '14분 30초 동안 3장으로 진행됐고, 15:12:14의 강한 반문 뒤 2.1초 침묵이 생겼으며 15:12:34의 일반화 비난(‘넌 매번…’) 이후 15:12:43에 대화가 종료됐어요.',
        tags: ['설득 갈림길', '체면 보호', '의도 인정·질문'],
        speakingShare: { mePct: 52, otherPct: 48, caption: '비슷하지만 제동 발언이 조금 강했어요' },
        chapterArc: [
          { chId: 'pd_ch1', short: '1장', level: 1, label: '차분함', note: '와이어프레임 현황을 기분 좋게 공유하며 열었어요.' },
          { chId: 'pd_ch2', short: '2장', level: 3, label: '반문 충돌', note: '15:12:14 반문형 제동 뒤 2.1초 침묵과 방어가 시작됐어요.' },
          { chId: 'pd_ch3', short: '3장', level: 3, label: '대화 단절', note: '15:12:34 일반화 비난 직후 15:12:43에 대화가 끝났어요.' }
        ],
        perceivedImpact: '아이디어를 함께 검토받고 싶었는데 능력 평가처럼 들렸을 가능성이 있어요 (5회 중 4회 · 근거 15:12:14, 15:12:34).',
        keyAlternative: '“잘해보자고 고민해 준 거구나. 마감 2주뿐인데 어느 쪽을 먼저 끝내야 발표 때 좋을까?”',
        strengths: [
          { at: '15:10:12', text: '남은 개발·발표 작업을 명료하게 짚어 현실 감각을 지키려 했어요.' },
          { at: '15:24:05', text: '분위기가 식은 상황에서도 발표 목차 정리를 맡아 진행이 멈추지 않게 했어요.' }
        ],
        nextExperiment: '마감 직전 큰 제안이 나오면 1초만 멈춘 뒤 ‘의도 인정 → 제약 공유 → 질문’ 순서로 건네보세요.'
      }
    },

    {
      id: 'meeting_conflict',
      label: '회의 끼어들기 갈등',
      status: 'needs_verify',
      statusDetail: '18:20 · 4장 · 확인할 화자 2건',
      sessionId: 'ses_20261229_1415',
      recordedAt: '14:15',
      duration: '18:20',
      relation: '동료',
      summary: '출시 일정과 QA 범위를 조율하다 발언이 여러 번 겹친 18분 회의',
      expiresIn: '15:20',
      redactions: [
        { raw: '박대리', masked: '상대 B', kind: '이름' },
        { raw: '김팀장', masked: '상대 C', kind: '이름' },
        { raw: '모바일 플랫폼팀', masked: '[소속 제거]', kind: '소속' },
        { raw: '010-9876-5432', masked: '[연락처 제거]', kind: '연락처' }
      ],
      utterances: [
        { id: 'm1', at: '01:02', startMs: 62000, speaker: 'other', speakerLabel: '상대 B', hasRedaction: true, rawText: '박대리 쪽 모바일 플랫폼팀 일정이 촉박해서 이번 주 반영은 어렵습니다.', maskedText: '[상대 B] 쪽 [소속 제거] 일정이 촉박해서 이번 주 반영은 어렵습니다.' },
        { id: 'm2', at: '01:18', startMs: 78000, speaker: 'other', speakerLabel: '상대 B', hasRedaction: false, rawText: '지난 스프린트 이월분도 아직 테스트 대기 상태라 여유가 없어요.', maskedText: '지난 스프린트 이월분도 아직 테스트 대기 상태라 여유가 없어요.' },
        { id: 'm3', at: '03:10', startMs: 190000, speaker: 'unknown', speakerLabel: '확인 필요', hasRedaction: true, rawText: '아니 그러니까 핵심 기능만 빼고 010-9876-5432로 공유하면 되잖아요.', maskedText: '아니 그러니까 핵심 기능만 빼고 [연락처 제거]로 공유하면 되잖아요.' },
        { id: 'm4', at: '03:22', startMs: 202000, speaker: 'other', speakerLabel: '상대 B', pauseBeforeSec: 1.9, hasRedaction: false, rawText: '……우선순위를 다시 정하자는 말씀이신가요?', maskedText: '……우선순위를 다시 정하자는 말씀이신가요?' },
        { id: 'm5', at: '08:40', startMs: 520000, speaker: 'other', speakerLabel: '상대 B', hasRedaction: false, rawText: '그럼 QA 시간이 하루도 안 남는데요.', maskedText: '그럼 QA 시간이 하루도 안 남는데요.' },
        { id: 'm6', at: '08:44', startMs: 524000, speaker: 'unknown', speakerLabel: '확인 필요', hasRedaction: true, rawText: '김팀장님 보고도 지난번처럼 하루 만에 끝내면 됩니다.', maskedText: '[상대 C]님 보고도 지난번처럼 하루 만에 끝내면 됩니다.' },
        { id: 'm7', at: '14:20', startMs: 860000, speaker: 'me', speakerLabel: '나', hasRedaction: false, rawText: '네, 그럼 검토 후 공유 부탁드려요.', maskedText: '네, 그럼 검토 후 공유 부탁드려요.' }
      ],
      prosody: {
        pauseMs: 1900,
        pauseLabel: '1.9s',
        speechRateSylPerSec: 6.4,
        rateLabel: '6.4 음절/s',
        overlapCount: 3,
        overlapLabel: '3회'
      },
      defaultIntent: '출시 일정을 맞추고 싶어서 급하게 대안을 밀어붙였다.',
      chapters: [
        {
          id: 'mc_ch1',
          title: '1장 · 회의 오프닝과 현황 공유',
          timeRange: '00:00–02:45',
          summary: '스프린트 진행률·이월 이슈 확인',
          defaultCollapsed: true,
          turnIds: ['mt_1', 'mt_2', 'mt_3', 'mt_4']
        },
        {
          id: 'mc_ch2',
          title: '2장 · 일정 충돌과 범위 축소 논의',
          timeRange: '02:46–07:20',
          summary: '제약 설명 도중 발언이 겹친 구간',
          defaultCollapsed: false,
          turnIds: ['mt_5', 'mt_6', 'mt_7', 'mt_8', 'mt_9']
        },
        {
          id: 'mc_ch3',
          title: '3장 · QA 리스크 반론 공방',
          timeRange: '07:21–12:50',
          summary: '테스트 기간 부족을 두고 대립한 구간',
          defaultCollapsed: false,
          turnIds: ['mt_10', 'mt_11', 'mt_12', 'mt_13', 'mt_14']
        },
        {
          id: 'mc_ch4',
          title: '4장 · 회신 없는 마무리',
          timeRange: '12:51–18:20',
          summary: '구체 일정 합의 없이 종료된 구간',
          defaultCollapsed: true,
          turnIds: ['mt_15', 'mt_16', 'mt_17', 'mt_18']
        }
      ],
      dialogueTurns: [
        { id: 'mt_1', speaker: 'me', speakerLabel: '나', at: '00:18', text: '다들 오셨죠? 오늘 출시 일정 최종 체크만 빠르게 볼게요.' },
        { id: 'mt_2', speaker: 'other', speakerLabel: '상대 B', at: '00:42', text: '네, 화면 공유 올렸습니다. 지난주 결정된 API 연동부터 말씀드릴게요.' },
        { id: 'mt_3', speaker: 'other', speakerLabel: '상대 B', at: '01:18', text: '백엔드는 거의 끝났는데 이월된 오류 수정 3건이 남아 있습니다.' },
        { id: 'mt_4', speaker: 'me', speakerLabel: '나', at: '02:04', text: '알겠습니다. 그럼 이번 주 배포 일정 기준으로 바로 보죠.' },

        { id: 'mt_5', speaker: 'other', speakerLabel: '상대 B', at: '02:50', text: '사실 지금 모바일 플랫폼팀 일정이 촉박해서 이번 주 반영은 어렵습니다.' },
        { id: 'mt_6', speaker: 'other', speakerLabel: '상대 B', at: '03:04', text: '인력이 두 명뿐이라 알림 설정이랑 통계 화면을 동시에 못 쳐내요.' },
        { id: 'mt_7', speaker: 'me', speakerLabel: '나', at: '03:10', overlapLabel: '말 겹침 2회 · 0.5s', text: '아니 그러니까 핵심 기능만 빼고 공유하면 되잖아요.', sceneIdx: 0 },
        { id: 'mt_8', speaker: 'other', speakerLabel: '상대 B', at: '03:22', pauseBeforeSec: 1.9, text: '……우선순위를 다시 정하자는 말씀이신가요?' },
        { id: 'mt_9', speaker: 'me', speakerLabel: '나', at: '04:05', text: '그렇죠, 일정은 고정이니까 범위를 줄이는 수밖에 없어요.' },

        { id: 'mt_10', speaker: 'other', speakerLabel: '상대 B', at: '07:42', text: '범위를 줄여도 공수 산정을 다시 해야 하고 설계 리뷰도 거쳐야 합니다.' },
        { id: 'mt_11', speaker: 'other', speakerLabel: '상대 B', at: '08:40', text: '그럼 QA 시간이 하루도 안 남는데요.' },
        { id: 'mt_12', speaker: 'me', speakerLabel: '나', at: '08:44', overlapLabel: '말 겹침 1회 · 0.4s', text: '지난번에도 하루 만에 끝냈잖아요.', sceneIdx: 1 },
        { id: 'mt_13', speaker: 'other', speakerLabel: '상대 B', at: '09:08', pauseBeforeSec: 2.3, text: '그때는 핫픽스였고… 이번엔 결제 흐름까지 엮여 있어요.' },
        { id: 'mt_14', speaker: 'me', speakerLabel: '나', at: '10:15', text: '음, 그럼 우선 결제 쪽 체크리스트부터 다시 보시죠.' },

        { id: 'mt_15', speaker: 'other', speakerLabel: '상대 B', at: '13:30', text: '지금 당장 확답드리긴 어렵고, 팀원들이랑 공수 다시 계산해 보겠습니다.' },
        { id: 'mt_16', speaker: 'me', speakerLabel: '나', at: '14:02', text: '김팀장님 보고 일정도 있으니까 최대한 빨리 주셔야 합니다.' },
        { id: 'mt_17', speaker: 'other', speakerLabel: '상대 B', at: '15:18', pauseBeforeSec: 2.8, text: '알겠습니다. 일단 검토해 볼게요.' },
        { id: 'mt_18', speaker: 'me', speakerLabel: '나', at: '15:24', text: '네, 그럼 부탁드려요.', sceneIdx: 2 }
      ],
      scenes: [
        {
          id: 'mc_1', index: 1, stamp: '03:10', timelinePct: 20,
          title: '제약 설명 도중 말을 이어 받음',
          prosodyLine: '멈춤 1.9s · 6.4 음절/s · 겹침 2회',
          mineLabel: '범위 축소 즉시 제안',
          mineText: '“아니 그러니까 핵심 기능만 빼고 공유하면 되잖아요.”',
          suggestLabel: '제약 먼저 재진술하기',
          suggestText: '“일정 제약이 크다는 뜻이죠. 어느 항목부터 빼는 게 현실적일까요?”',
          inferenceConsensus: '5회 중 4회: 방어적 긴장 · 1회: 범위 확인 요청',
          inferenceRef: '03:10',
          sourceShort: '결정적 순간의 대화',
          sourceFull: '케리 패터슨 외, 『결정적 순간의 대화』 · p.118',
          sourceSummary: '상대의 제약을 먼저 한 문장으로 재진술하면, 이후 범위 축소 제안이 충돌 없이 수용됩니다.',
          mdp: { stateLabel: '일정 충돌', mineShort: '즉시 축소 제안', suggestShort: '제약 재진술' },
          graph: {
            sceneAt: '03:04',
            sceneSpeaker: '상대 B',
            scenePlace: '일정 조율 회의',
            sceneQuote: '“인력이 두 명뿐이라 알림 설정이랑 통계 화면을 동시에 못 쳐내요.”',
            turningSummary: '상대가 인력·일정 제약을 설명하는 순간. 바로 축소안을 던지기보다 제약을 먼저 확인해야 하는 갈림길.',
            actualCue: '말 겹침 2회 · 6.4 음절/s',
            actualReactionSpeaker: '상대 B 반응',
            actualReactionAt: '03:22',
            actualReaction: '“……우선순위를 다시 정하자는 말씀이신가요?”',
            actualReactionCue: '멈춤 1.9s · 방어적 반문',
            actualEndTag: '긴장 상승 · 공방 지속',
            principleSummary: '인력·일정 제약을 먼저 한 문장으로 되짚은 뒤, 뺄 항목을 질문으로 함께 고른다.',
            principleTags: '재진술 · 질문',
            principleExpected: '“맞아요, 알림은 다음 주로 미루고 핵심 화면부터 잡는 게 현실적이에요.”',
            principleExpectedCard: '제약이 들렸다는 안도감과 함께 우선순위를 공동으로 정리.',
            principleEndTag: '범위 합의 (추정)',
            perspSelf: '출시 일정을 맞추기 위해 현실적인 범위 축소안을 빠르게 제안하려 했다.',
            perspOther: '인력 한계를 설명하던 말이 끊겨 일정 압박만 먼저 전달됐다고 느낄 수 있다.',
            sceneState: '인력 부족을 미리 알리고 조율을 요청하는 상태',
            highlightPhrase: '핵심 기능만 빼고 공유하면 되잖아요',
            takeawayNote: '일정 판단은 현실적이었지만, 제약 확인 없이 바로 대안이 나가며 방어가 생겼습니다.',
            actionTips: '한 문장 재진술 · 말 끊지 않기 · 선택권 질문으로 끝내기',
            structureLine: '제약 인정 → 현실 범위 공유 → 선택 질문',
            standardScript: '지금 인력 두 분으로 알림과 통계를 동시에 쳐내기엔 많이 촉박하다는 뜻이죠. 이번 주 배포에서는 어느 항목부터 덜어내는 게 가장 현실적일까요?',
            friendlyScript: '두 명이 동시에 쳐내기엔 빡센 상황이네요. 이번 주엔 어떤 항목부터 빼고 가는 게 현실적일까요?',
            principles: [
              {
                title: '상대의 제약을 먼저 재진술하기',
                source: '케리 패터슨 외, 『결정적 순간의 대화』 · p.118',
                why: '해결책보다 제약 확인을 먼저 두면 상대가 방어하지 않고 같은 문제로 우선순위를 조정할 여지가 생긴다.'
              },
              {
                title: '결론 대신 선택 질문 건네기',
                source: '로저 피셔, 『하버드 협상법』 · p.94',
                why: '일방적 범위 축소 대신 어느 항목을 먼저 뺄지 질문하면 실행 당사자의 수용성이 높아진다.'
              }
            ]
          }
        },
        {
          id: 'mc_2', index: 2, stamp: '08:44', timelinePct: 50,
          title: '침묵 없는 반론 연속',
          prosodyLine: '멈춤 0.4s · 6.6 음절/s · 겹침 1회',
          mineLabel: '예외 사례로 반박',
          mineText: '“지난번에도 하루 만에 끝냈잖아요.”',
          suggestLabel: '리스크 질문으로 전환',
          suggestText: '“QA에서 가장 놓치기 쉬운 구간이 어디인지부터 같이 볼까요?”',
          inferenceConsensus: '5회 중 3회: 책임 부담 · 2회: 일정 협상',
          inferenceRef: '08:44',
          sourceShort: '하버드 협상법',
          sourceFull: '로저 피셔, 『하버드 협상법』 · p.94',
          sourceSummary: '입장을 맞대면 교착되고, 품질 리스크 같은 관심사를 질문하면 공동 문제로 바뀝니다.',
          mdp: { stateLabel: '반론 교착', mineShort: '예외 반박', suggestShort: '리스크 질문' },
          graph: {
            sceneAt: '08:40',
            sceneSpeaker: '상대 B',
            scenePlace: 'QA 공방 구간',
            sceneQuote: '“그럼 QA 시간이 하루도 안 남는데요.”',
            turningSummary: '테스트 시간 부족 우려가 나온 순간. 지난 사례로 맞받기보다 품질 리스크를 공동 과제로 옮겨야 하는 시점.',
            actualCue: '멈춤 0.4s · 말 겹침 1회',
            actualReactionSpeaker: '상대 B 반응',
            actualReactionAt: '09:08',
            actualReaction: '“그때는 핫픽스였고… 이번엔 결제 흐름까지 엮여 있어요.”',
            actualReactionCue: '멈춤 2.3s · 입장 대립',
            actualEndTag: '논점 교착 · 부담 가중',
            principleSummary: '지난 예외 사례 대신 이번 배포에서 가장 위험한 QA 구간을 질문으로 확인한다.',
            principleTags: '관심사 질문 · 협업',
            principleExpected: '“결제 연동 쪽이 제일 신경 쓰여서, 그 체크리스트만 먼저 같이 보면 좋겠어요.”',
            principleExpectedCard: '책임 공방이 풀리고 핵심 위험 구간 점검으로 대화 전환.',
            principleEndTag: '공동 점검 (추정)',
            perspSelf: '과거 경험상 짧게도 가능했으니 이번에도 속도를 내보려 했다.',
            perspOther: '이전 핫픽스와 규모가 다른데 품질 책임까지 혼자 감당하는 것처럼 들릴 수 있다.',
            sceneState: '품질 누락을 걱정하며 테스트 여유를 호소하는 상태',
            highlightPhrase: '하루 만에 끝냈잖아요',
            takeawayNote: '과거 사례 비교가 들어가며 일정 압박이 품질 책임 부담으로 옮겨갔습니다.',
            actionTips: '예외 사례 대신 현재 리스크 묻기 · 1초 멈춤 · ‘같이’ 주어 쓰기',
            structureLine: '우려 인정 → 위험 구간 확인 → 공동 점검 제안',
            standardScript: '맞아요, 하루 안에 전부 확인하기엔 부담이 크죠. 이번 배포에서 가장 놓치기 쉬운 결제·핵심 구간이 어디인지부터 같이 짚어볼까요?',
            friendlyScript: '맞아요, 이번엔 결제까지 엮여 있죠. QA에서 제일 놓치기 쉬운 구간부터 같이 체크해 볼까요?',
            principles: [
              {
                title: '입장 대신 관심사로 대화 옮기기',
                source: '로저 피셔, 『하버드 협상법』 · p.94',
                why: '‘하루 만에 된다/안 된다’는 입장 싸움을 멈추고 품질 보호라는 공통 관심사를 꺼내면 협력이 쉬워진다.'
              },
              {
                title: '상대 반응 뒤 짧은 여백 두기',
                source: '마이클 니콜스, 『경청의 심리학』 · p.88',
                why: '0.4초 만의 즉각 반박 대신 한 박자 멈추면 상대가 핵심 리스크를 스스로 짚어 말해 준다.'
              }
            ]
          }
        },
        {
          id: 'mc_3', index: 3, stamp: '15:24', timelinePct: 86,
          title: '합의 없는 회의 종료 직전',
          prosodyLine: '멈춤 2.8s · 5.1 음절/s · 겹침 0회',
          mineLabel: '그대로 회의 종료',
          mineText: '“네, 그럼 부탁드려요.”',
          suggestLabel: '회신 시점만 합의',
          suggestText: '“내일 오전 10시쯤 가능 여부만 짧게 맞춰볼 수 있을까요?”',
          inferenceConsensus: '5회 중 4회: 유보적 수용 · 1회: 일정 확인',
          inferenceRef: '15:24',
          sourceShort: '하버드 협상법',
          sourceFull: '로저 피셔, 『하버드 협상법』 · p.162',
          sourceSummary: '‘검토해 볼게요’를 구체적인 다음 확인 시점으로 바꾸면 재갈등을 크게 줄일 수 있습니다.',
          mdp: { stateLabel: '유보적 종료', mineShort: '그대로 종료', suggestShort: '시점 합의' },
          graph: {
            sceneAt: '15:18',
            sceneSpeaker: '상대 B',
            scenePlace: '회의 마무리',
            sceneQuote: '“알겠습니다. 일단 검토해 볼게요.”',
            turningSummary: '2.8초 침묵 뒤 유보적 답이 나온 순간. 그대로 닫으면 재확인 시점이 어긋나기 쉬운 마무리 갈림길.',
            actualCue: '멈춤 2.8s · 속도 5.1 음절/s',
            actualReactionSpeaker: '회의 종료 상태',
            actualReactionAt: '15:24',
            actualReaction: '회신 기한이나 확인 방식 합의 없이 그대로 통화가 종료됨.',
            actualReactionCue: '구체 시점 미정 · 불확실 잔존',
            actualEndTag: '기한 미정 · 재갈등 여지',
            principleSummary: '당장 확답을 요구하지 않고, 다음 확인 시점 한 가지만 짧게 맞춘다.',
            principleTags: '시점 합의 · 부담 완화',
            principleExpected: '“네, 내일 오전 10시쯤 팀원들과 계산한 결과 짧게 공유드릴게요.”',
            principleExpectedCard: '상대에게 검토 시간을 주면서 보고 불확실성도 함께 해소.',
            principleEndTag: '확인 시점 합의 (추정)',
            perspSelf: '분위기가 무거워져서 일단 마무리를 서두르고 싶었다.',
            perspOther: '언제까지 답해야 하는지 모른 채 압박감만 남았을 수 있다.',
            sceneState: '즉답 부담을 느끼며 유보적으로 닫으려는 상태',
            highlightPhrase: '그럼 부탁드려요',
            takeawayNote: '배려로 서둘러 닫았지만, 다음 확인 시점이 비어 있어 양쪽 모두 불확실성이 남았습니다.',
            actionTips: '확답 압박 줄이기 · 구체 시간 하나만 묻기 · 가벼운 톤 유지',
            structureLine: '검토 시간 존중 → 확인 시점 제안 → 부담 없는 합의',
            standardScript: '지금 당장 확답하시기 어렵죠, 팀원들과 충분히 계산해 보시고 내일 오전 10시쯤 가능 여부만 짧게 맞춰볼 수 있을까요?',
            friendlyScript: '편하게 계산해 보시고, 내일 오전 10시쯤 가능 여부만 짧게 맞춰볼 수 있을까요?',
            principles: [
              {
                title: '확답 대신 확인 시점 합의하기',
                source: '로저 피셔, 『하버드 협상법』 · p.162',
                why: '‘검토해 볼게요’를 구체적인 체크인 시간으로 바꾸면 양쪽 모두 불확실한 대기 피로가 줄어든다.'
              },
              {
                title: '마지막 30초의 기대치 명료히 하기',
                source: '존 가트맨, 『관계 회복 대화 원칙』 · p.204',
                why: '마무리에서 다음 행동 한 가지만 맞추면 회의 뒤 어색한 침묵과 재촉 메시지가 줄어든다.'
              }
            ]
          }
        }
      ],
      initialChat: [
        { role: 'ai', text: '“겹쳐 말한 구간이 3곳 있어요. 일정을 지키려는 압박이 컸을 것 같아요. 다음 회의에서 한 문장만 바꾼다면 어떤 표현이 편하실까요?”' }
      ],
      draftSolution: {
        id: 'sol_meeting',
        trigger: '상대가 일정 제약을 말할 때',
        target: '동료',
        action: '상대 제약을 한 문장으로 먼저 재진술하기',
        condition: '단순 공지성 회의에서는 생략 가능',
        reason: '합의 없이 밀어붙이는 인상을 줄이고 싶음',
        source: '결정적 순간의 대화 + 사용자 수정'
      },
      report: {
        headline: '일정을 지키려는 책임감이 컸지만, 제약 확인 전에 대안이 먼저 나간 회의였어요',
        summary: '총 18분 20초 동안 4개 구간으로 진행됐고, 2~3장에서 발언이 3차례 겹쳤습니다. 후반부에는 결제 체크리스트를 함께 보며 긴장을 낮췄어요.',
        tags: ['일정 조율', '말 겹침 3회', '제약 먼저 재진술'],
        speakingShare: { mePct: 44, otherPct: 56, caption: '상대 설명이 조금 더 길었어요' },
        chapterArc: [
          { chId: 'mc_ch1', short: '1장', level: 1, label: '차분함', note: '배포 일정 기준과 이월 현황을 명료하게 맞췄어요.' },
          { chId: 'mc_ch2', short: '2장', level: 3, label: '긴장 높음', note: '제약 설명 도중 발언이 2회 겹치며 속도가 빨라졌어요.' },
          { chId: 'mc_ch3', short: '3장', level: 3, label: '공방', note: 'QA 리스크 반론이 이어졌으나 후반에 체크리스트로 전환했어요.' },
          { chId: 'mc_ch4', short: '4장', level: 2, label: '유보적', note: '2.8초 침묵 뒤 회신 시점 합의 없이 마무리됐어요.' }
        ],
        perceivedImpact: '팀의 리소스 제약이 충분히 들리지 않은 채 일정 압박이 먼저 전해졌을 가능성이 있어요 (5회 중 4회 · 근거 03:10, 08:44).',
        keyAlternative: '“일정 제약이 크다는 뜻이죠. 어느 항목부터 빼는 게 현실적일까요?”',
        strengths: [
          { at: '00:18', text: '회의 목적과 배포 기준을 초반에 명료하게 열어주었어요.' },
          { at: '10:15', text: '결제 리스크를 듣고 체크리스트 검토로 전환해 공방을 완화했어요.' }
        ],
        nextExperiment: '다음 일정 조율 회의에서는 대안을 꺼내기 전에 상대가 말한 제약을 딱 한 문장으로 먼저 되짚어 보세요.'
      }
    },

    {
      id: 'partner_night',
      label: '지쳤다고 말한 밤',
      status: 'ready',
      statusDetail: '27:40 · 5장 · 문제 지점 3곳',
      sessionId: 'ses_20261230_2214',
      recordedAt: '22:14',
      duration: '27:40',
      relation: '가까운 동료·연인',
      summary: '퇴근 후 안부에서 야근·팀장 스트레스·거리감 있는 마무리까지 이어진 27분 통화',
      expiresIn: '23:41',
      redactions: [
        { raw: '지민', masked: '상대 A', kind: '이름' },
        { raw: '판교 디자인팀', masked: '[소속 제거]', kind: '소속' },
        { raw: '010-1234-5678', masked: '[연락처 제거]', kind: '연락처' }
      ],
      utterances: [
        { id: 'u1', at: '05:40', startMs: 340000, speaker: 'other', speakerLabel: '상대 A', hasRedaction: true, rawText: '지민이도 그렇고 오늘 판교 디자인팀 회의만 네 개였어.', maskedText: '[상대 A]도 그렇고 오늘 [소속 제거] 회의만 네 개였어.' },
        { id: 'u2', at: '06:14', startMs: 374000, speaker: 'me', speakerLabel: '나', hasRedaction: true, rawText: '그냥 오늘 밤에 정리해서 010-1234-5678로 보내주면 되잖아.', maskedText: '그냥 오늘 밤에 정리해서 [연락처 제거]로 보내주면 되잖아.' },
        { id: 'u3', at: '06:22', startMs: 382000, speaker: 'other', speakerLabel: '상대 A', pauseBeforeSec: 2.4, hasRedaction: false, rawText: '…응, 근데 요즘 좀 지쳐서.', maskedText: '…응, 근데 요즘 좀 지쳐서.' }
      ],
      prosody: { pauseMs: 2400, pauseLabel: '2.4s', speechRateSylPerSec: 5.8, rateLabel: '5.8 음절/s', overlapCount: 1, overlapLabel: '1회' },
      defaultIntent: '마감이 밀려 부담스러워 보여서 빨리 덜어주고 싶었다.',
      chapters: [
        {
          id: 'pn_ch1',
          title: '1장 · 퇴근 후 일상 안부',
          timeRange: '00:00–05:10',
          summary: '저녁 식사와 귀가길 이야기',
          defaultCollapsed: true,
          turnIds: ['dt_1', 'dt_2', 'dt_3', 'dt_4', 'dt_5']
        },
        {
          id: 'pn_ch2',
          title: '2장 · 야근과 피로가 터진 순간',
          timeRange: '05:11–11:45',
          summary: '피로 토로에 해결책을 바로 건넨 지점',
          defaultCollapsed: false,
          turnIds: ['dt_6', 'dt_7', 'dt_8', 'dt_9', 'dt_10', 'dt_11']
        },
        {
          id: 'pn_ch3',
          title: '3장 · 팀장 이야기로 깊어진 대화',
          timeRange: '11:46–18:20',
          summary: '말이 겹치고 내 경험으로 화제가 넘어간 지점',
          defaultCollapsed: false,
          turnIds: ['dt_12', 'dt_13', 'dt_14', 'dt_15', 'dt_16', 'dt_17']
        },
        {
          id: 'pn_ch4',
          title: '4장 · 주말 일정 조율',
          timeRange: '18:21–24:10',
          summary: '분위기가 살짝 식은 채 이어진 현실 대화',
          defaultCollapsed: true,
          turnIds: ['dt_18', 'dt_19', 'dt_20', 'dt_21', 'dt_22']
        },
        {
          id: 'pn_ch5',
          title: '5장 · 통화 마무리와 짧은 침묵',
          timeRange: '24:11–27:40',
          summary: '서둘러 인사로 끝낸 마지막 3분',
          defaultCollapsed: true,
          turnIds: ['dt_23', 'dt_24', 'dt_25', 'dt_26']
        }
      ],
      dialogueTurns: [
        // Chapter 1: Everyday greeting (5 turns, collapsed by default)
        { id: 'dt_1', speaker: 'me', speakerLabel: '나', at: '00:12', text: '집에 잘 들어갔어? 오늘 비 좀 오던데.' },
        { id: 'dt_2', speaker: 'other', speakerLabel: '상대 A', at: '00:28', text: '응, 방금 씻고 나왔어. 우산 없어서 좀 맞았네.' },
        { id: 'dt_3', speaker: 'me', speakerLabel: '나', at: '01:05', text: '밥은 챙겨 먹었고?' },
        { id: 'dt_4', speaker: 'other', speakerLabel: '상대 A', at: '01:24', text: '그냥 편의점 김밥 하나 먹고 말았어. 입맛도 없고.' },
        { id: 'dt_5', speaker: 'me', speakerLabel: '나', at: '02:40', text: '에이, 그래도 따뜻한 거 먹지. 내일은 좀 일찍 끝나?' },

        // Chapter 2: Exhaustion & Fork 01 (6 turns, expanded)
        { id: 'dt_6', speaker: 'other', speakerLabel: '상대 A', at: '05:32', text: '내일도 똑같을 것 같아. 오늘 회의만 네 개였어.' },
        { id: 'dt_7', speaker: 'other', speakerLabel: '상대 A', at: '05:56', text: '자리에 앉아 있을 틈도 없었고… 진짜 아무것도 하기 싫다.' },
        { id: 'dt_8', speaker: 'me', speakerLabel: '나', at: '06:14', pauseBeforeSec: 2.4, text: '그냥 오늘 밤에 정리해서 보내주면 되잖아.', sceneIdx: 0 },
        { id: 'dt_9', speaker: 'other', speakerLabel: '상대 A', at: '06:22', text: '……응, 근데 요즘 좀 지쳐서.' },
        { id: 'dt_10', speaker: 'me', speakerLabel: '나', at: '07:10', text: '내가 체크리스트만 같이 짜줄까? 한 20분이면 될 텐데.' },
        { id: 'dt_11', speaker: 'other', speakerLabel: '상대 A', at: '07:38', text: '아니, 오늘은 그냥 모니터 보기 자체가 싫어.' },

        // Chapter 3: Boss conflict & Fork 02 (6 turns, expanded)
        { id: 'dt_12', speaker: 'other', speakerLabel: '상대 A', at: '12:04', text: '어제까지 괜찮다던 시안을 갑자기 다 갈아엎으라 하더라고.' },
        { id: 'dt_13', speaker: 'me', speakerLabel: '나', at: '12:42', text: '또? 지난주에도 비슷하게 바뀐 거 아니었어?' },
        { id: 'dt_14', speaker: 'other', speakerLabel: '상대 A', at: '13:15', text: '그래서 팀장님이 갑자기 방향을 틀어서… 내가 그동안 한 게 뭔가 싶고.' },
        { id: 'dt_15', speaker: 'me', speakerLabel: '나', at: '13:18', overlapLabel: '말 겹침 1회 · 0.6s', text: '아, 나도 저번 주에 똑같은 일 있었어. 진짜 황당했지.', sceneIdx: 1 },
        { id: 'dt_16', speaker: 'other', speakerLabel: '상대 A', at: '14:02', pauseBeforeSec: 1.8, text: '아, 그래… 너도 힘들었겠네.' },
        { id: 'dt_17', speaker: 'me', speakerLabel: '나', at: '14:20', text: '응, 그래서 나는 아예 회의록을 따로 남기기 시작했어.' },

        // Chapter 4: Routine logistics (5 turns, collapsed by default)
        { id: 'dt_18', speaker: 'me', speakerLabel: '나', at: '18:34', text: '참, 이번 주 토요일에 저녁 약속 그대로지?' },
        { id: 'dt_19', speaker: 'other', speakerLabel: '상대 A', at: '19:02', text: '어… 아마도. 내일 일정 보고 다시 알려줄게.' },
        { id: 'dt_20', speaker: 'me', speakerLabel: '나', at: '20:15', text: '식당 예약 바꿔야 하면 내일 점심 전엔 얘기해 줘.' },
        { id: 'dt_21', speaker: 'other', speakerLabel: '상대 A', at: '20:44', text: '응, 알겠어.' },
        { id: 'dt_22', speaker: 'me', speakerLabel: '나', at: '22:10', text: '일찍 좀 자야겠네, 목소리가 많이 잠겼다.' },

        // Chapter 5: Distant ending & Fork 03 (4 turns, collapsed by default — opens when jumping to 03)
        { id: 'dt_23', speaker: 'other', speakerLabel: '상대 A', at: '24:48', text: '응, 이제 누우려고. 괜히 너한테까지 하소연했네.' },
        { id: 'dt_24', speaker: 'me', speakerLabel: '나', at: '25:12', text: '뭘 그런 걸 신경 써.' },
        { id: 'dt_25', speaker: 'other', speakerLabel: '상대 A', at: '25:46', pauseBeforeSec: 3.1, text: '음…… 그래. 뭐 어쩌겠어.' },
        { id: 'dt_26', speaker: 'me', speakerLabel: '나', at: '25:52', text: '암튼 푹 쉬어, 내일 봐.', sceneIdx: 2 }
      ],
      scenes: [
        {
          id: 'sc_1', index: 1, stamp: '06:14', timelinePct: 22,
          title: '상대가 지쳤다고 말함',
          prosodyLine: '멈춤 2.4s · 5.8 음절/s · 겹침 1회',
          mineLabel: '해결책 말하기',
          mineText: '“그냥 오늘 밤에 정리해서 보내주면 되잖아.”',
          suggestLabel: '원하는 도움 묻기',
          suggestText: '“많이 지쳤구나. 지금은 그냥 들어줄까, 같이 정리해 볼까?”',
          inferenceConsensus: '5회 중 3회: 피로감 표현 · 2회: 일정 조율 요청',
          inferenceRef: '06:14',
          sourceShort: '비폭력대화(NVC)',
          sourceFull: '마셜 로젠버그, 『비폭력대화(NVC)』 · p.142',
          sourceSummary: '상대의 욕구가 휴식·공감인지 실행·정리인지 확인하지 않은 채 해결책을 건네면, 배려가 부담으로 들리기 쉽습니다.',
          mdp: { stateLabel: '지침 표현', mineShort: '해결책 말하기', suggestShort: '원하는 도움 묻기' },
          graph: {
            sceneAt: '05:56',
            sceneSpeaker: '상대 A',
            scenePlace: '퇴근 후 통화',
            sceneQuote: '“자리에 앉아 있을 틈도 없었고… 진짜 아무것도 하기 싫다.”',
            turningSummary: '피로감을 토로한 순간. 바로 해결 방법을 건네기보다 지금 필요한 도움의 방식을 확인해야 하는 갈림길.',
            actualCue: '멈춤 2.4s · 말 겹침 1회',
            actualReactionSpeaker: '상대 A 반응',
            actualReactionAt: '06:22',
            actualReaction: '“……응, 근데 요즘 좀 지쳐서.”',
            actualReactionCue: '멈춤 2.4s · 기운 저하',
            actualEndTag: '공감 엇갈림 · 피로 잔존',
            principleSummary: '피로감을 먼저 인정한 뒤, 들어주기와 함께 정리 중 원하는 방식을 묻는다.',
            principleTags: '욕구 확인 · 질문',
            principleExpected: '“지금은 해결책 말고 그냥 5분만 들어줬으면 좋겠어. 고마워.”',
            principleExpectedCard: '부담이 내려가고 상대가 스스로 원하는 도움 방식을 편안히 말함.',
            principleEndTag: '욕구 맞춤 (추정)',
            perspSelf: '마감 부담을 빨리 덜어주고 싶어서 바로 실행 가능한 방법을 말했다.',
            perspOther: '지친 마음을 먼저 알아주기보다 오늘 밤 할 일이 추가된 것처럼 들릴 수 있다.',
            sceneState: '하루 종일 몰아친 피로를 털어놓으며 위로를 바라는 상태',
            highlightPhrase: '오늘 밤에 정리해서 보내주면 되잖아',
            takeawayNote: '덜어주고 싶은 마음이었지만, 욕구 확인 전에 해결책이 먼저 나가며 피로가 남았습니다.',
            actionTips: '감정 한 줄 먼저 비추기 · 해결책 전 질문 · 선택권 건네기',
            structureLine: '피로 인정 → 공감/정리 욕구 질문 → 선택권 건네기',
            standardScript: '오늘 하루 종일 회의만 하느라 정말 많이 지쳤구나. 지금은 내가 해결책 말고 그냥 편하게 들어줄까, 아니면 내일 할 일을 같이 정리해 볼까?',
            friendlyScript: '오늘 진짜 기 다 빠졌겠다. 지금은 그냥 편하게 들어줄까, 아니면 내일 거 같이 정리해 볼까?',
            principles: [
              {
                title: '해결 전에 필요한 욕구 묻기',
                source: '마셜 로젠버그, 『비폭력대화(NVC)』 · p.142',
                why: '지금 원하는 것이 공감인지 실행 정리인지 먼저 확인하면 배려가 부담으로 바뀌지 않는다.'
              },
              {
                title: '감정을 먼저 반영해 주기',
                source: '마이클 니콜스, 『경청의 심리학』 · p.88',
                why: '‘많이 지쳤구나’ 한 문장이 앞서면 이후의 현실 제안도 훨씬 가볍게 받아들여진다.'
              }
            ]
          }
        },
        {
          id: 'sc_2', index: 2, stamp: '13:18', timelinePct: 48,
          title: '상대 말 직후 빠르게 끼어듦',
          prosodyLine: '멈춤 0.6s · 6.2 음절/s · 겹침 1회',
          mineLabel: '내 경험으로 전환',
          mineText: '“아, 나도 저번 주에 똑같은 일 있었어. 진짜 황당했지.”',
          suggestLabel: '2초 멈춘 뒤 되묻기',
          suggestText: '“(잠시 멈춤) 그동안 열심히 한 게 무너진 느낌이었겠다.”',
          inferenceConsensus: '5회 중 4회: 속마음 이어 말함 · 1회: 결론 대기',
          inferenceRef: '13:18',
          sourceShort: '경청의 심리학',
          sourceFull: '마이클 니콜스, 『경청의 심리학』 · p.88',
          sourceSummary: '화자 교대 직후 2초 남짓의 여백은 상대가 미처 꺼내지 못한 핵심 감정을 말로 정리하도록 돕습니다.',
          mdp: { stateLabel: '감정 정리 중', mineShort: '내 경험 전환', suggestShort: '대기 후 되묻기' },
          graph: {
            sceneAt: '13:15',
            sceneSpeaker: '상대 A',
            scenePlace: '팀장 이야기 중',
            sceneQuote: '“팀장님이 갑자기 방향을 틀어서… 내가 그동안 한 게 뭔가 싶고.”',
            turningSummary: '상대가 속상한 감정을 꺼내던 순간. 내 비슷한 경험으로 넘어가기보다 2초 멈추고 머물러 줄 갈림길.',
            actualCue: '멈춤 0.6s · 말 겹침 1회',
            actualReactionSpeaker: '상대 A 반응',
            actualReactionAt: '14:02',
            actualReaction: '“아, 그래… 너도 힘들었겠네.”',
            actualReactionCue: '멈춤 1.8s · 화제 양보',
            actualEndTag: '화제 전환 · 속마음 중단',
            principleSummary: '내 경험 대신 2초 남짓 여백을 두고 상대의 무너진 마음을 먼저 비춰 준다.',
            principleTags: '2초 여백 · 반영',
            principleExpected: '“응, 방향 바뀐 것도 싫은데 말 한마디 없는 게 제일 허무하더라.”',
            principleExpectedCard: '상대가 미처 꺼내지 못한 핵심 감정을 스스로 정리하며 이어 말함.',
            principleEndTag: '속마음 확장 (추정)',
            perspSelf: '나도 비슷한 일을 겪었다고 말해 주면 위로가 될 것 같았다.',
            perspOther: '자기 이야기가 끝나기 전에 화제가 넘어가 더 말할 틈을 놓쳤다고 느낄 수 있다.',
            sceneState: '노력이 부정당한 허무함을 말로 정리하던 중',
            highlightPhrase: '나도 저번 주에 똑같은 일 있었어',
            takeawayNote: '공감하려는 의도였지만, 내 경험이 끼어들며 상대가 핵심 감정을 마저 꺼내지 못했습니다.',
            actionTips: '말 끝난 뒤 2초 세기 · ‘나도’ 대신 ‘너는’ · 열린 질문 하나',
            structureLine: '2초 여백 → 감정 비춰 주기 → 더 듣는 질문',
            standardScript: '그동안 열심히 준비한 게 한순간에 무너진 느낌이었겠다. 이번 일에서 가장 허무했던 부분이 어떤 거였어?',
            friendlyScript: '와… 그동안 공들인 게 한순간에 날아간 느낌이었겠다. 제일 허무했던 게 어떤 부분이야?',
            principles: [
              {
                title: '화자 교대 직후 2초 여백 두기',
                source: '마이클 니콜스, 『경청의 심리학』 · p.88',
                why: '짧은 침묵을 견디면 상대가 가장 하고 싶었던 핵심 감정을 스스로 꺼내 놓기 쉬워진다.'
              },
              {
                title: '스포트라이트를 상대 이야기에 머물게 하기',
                source: '마셜 로젠버그, 『비폭력대화(NVC)』 · p.142',
                why: '내 경험 공유를 잠깐 미루고 상대 감정을 먼저 되비추면 훨씬 깊게 연결된다.'
              }
            ]
          }
        },
        {
          id: 'sc_3', index: 3, stamp: '25:52', timelinePct: 92,
          title: '대화 마무리의 짧은 침묵',
          prosodyLine: '멈춤 3.1s · 4.9 음절/s · 겹침 0회',
          mineLabel: '서둘러 인사 마무리',
          mineText: '“암튼 푹 쉬어, 내일 봐.”',
          suggestLabel: '열린 마음으로 마무리',
          suggestText: '“오늘 얘기해 줘서 고마워. 좀 가벼워지면 내일 또 들려줘.”',
          inferenceConsensus: '5회 중 3회: 거리감 감지 · 2회: 대화 종료 의사',
          inferenceRef: '25:52',
          sourceShort: '관계 회복 대화',
          sourceFull: '존 가트맨, 『관계 회복 대화 원칙』 · p.204',
          sourceSummary: '대화의 마지막 30초 인상이 전체 대화의 정서적 잔여감을 결정하는 비중이 큽니다.',
          mdp: { stateLabel: '마무리 침묵', mineShort: '서둘러 종료', suggestShort: '열린 마무리' },
          graph: {
            sceneAt: '25:46',
            sceneSpeaker: '상대 A',
            scenePlace: '통화 마무리',
            sceneQuote: '“음…… 그래. 뭐 어쩌겠어.”',
            turningSummary: '3.1초 침묵 뒤 체념 섞인 답이 나온 순간. 서둘러 끊지 않고 따뜻한 여운을 남길 마지막 갈림길.',
            actualCue: '멈춤 3.1s · 속도 4.9 음절/s',
            actualReactionSpeaker: '통화 종료 상태',
            actualReactionAt: '25:52',
            actualReaction: '서둘러 끝인사로 통화를 마무리하며 짧은 거리감이 남음.',
            actualReactionCue: '무거운 잔여감 · 연결 중단',
            actualEndTag: '거리감 잔존 · 빠른 종료',
            principleSummary: '‘하소연해서 미안하다’는 마음을 가볍게 받아 주고 다음 연결을 열어 둔다.',
            principleTags: '열린 마무리 · 감사',
            principleExpected: '“응, 말해 줘서 고마워. 나도 오늘 좀 정리하고 잘게, 내일 봐.”',
            principleExpectedCard: '하소연한 미안함이 덜어지고 편안한 정서적 여운으로 마무리.',
            principleEndTag: '온기 유지 (추정)',
            perspSelf: '늦은 밤이라 빨리 쉬게 해 주려는 마음으로 짧게 인사를 끝냈다.',
            perspOther: '괜히 하소연해서 분위기가 식은 채로 통화가 끝났다고 느낄 수 있다.',
            sceneState: '괜히 하소연했나 싶어 조심스럽게 물러선 상태',
            highlightPhrase: '암튼 푹 쉬어',
            takeawayNote: '쉬게 해 주려는 배려였지만, 마지막 한 줄이 짧게 닫히며 정서적 잔여감이 남았습니다.',
            actionTips: '고마움 먼저 말하기 · 다음 대화 열어 두기 · 서두름 낮추기',
            structureLine: '나눠준 고마움 → 부담 덜기 → 다음 연결 열기',
            standardScript: '오늘 솔직한 얘기 들려줘서 고마워. 부담 갖지 말고 좀 가벼워지면 내일도 편하게 얘기해 줘, 푹 쉬어.',
            friendlyScript: '오늘 솔직하게 말해 줘서 고마워. 좀 가벼워지면 내일도 편하게 들려줘, 잘 자.',
            principles: [
              {
                title: '마지막 30초를 열린 문장으로 닫기',
                source: '존 가트맨, 『관계 회복 대화 원칙』 · p.204',
                why: '대화 끝인사의 온도가 전체 기억의 정서적 잔여감을 크게 좌우한다.'
              },
              {
                title: '하소연한 용기에 짧게 감사 전하기',
                source: '마셜 로젠버그, 『비폭력대화(NVC)』 · p.158',
                why: '‘말해 줘서 고마워’ 한 마디가 상대의 미안함을 덜고 다음 안전감을 키워 준다.'
              }
            ]
          }
        }
      ],
      initialChat: [
        { role: 'ai', text: '“해결책을 바로 건넸던 순간이에요. 다음에 비슷한 장면이 오면 ‘어떤 도움이 좋을지’ 먼저 묻는 선택지도 있어요. 현장에서 느끼신 온도와 다른 지점이 있나요?”' }
      ],
      draftSolution: {
        id: 'sol_partner',
        trigger: '상대가 지쳤다고 말함',
        target: '가까운 동료·연인',
        action: '원하는 도움 방식 먼저 묻기',
        condition: '직접 해결책을 원할 때는 예외',
        reason: '해결책을 바로 건넬 때 부담을 줄이고 싶음',
        source: '비폭력대화(NVC) + 사용자 수정'
      },
      report: {
        headline: '빨리 덜어주고 싶은 마음이 컸지만, 공감보다 해결책이 한 박자 빨랐던 통화였어요',
        summary: '27분 40초 통화에서 초반 안부는 따뜻했지만, 2~3장 피로 토로 구간에서 해결책과 내 경험이 빠르게 이어지며 5장 마무리에 3.1초 침묵이 남았습니다.',
        tags: ['감정 공감', '침묵 2.4s·3.1s', '원하는 도움 묻기'],
        speakingShare: { mePct: 50, otherPct: 50, caption: '비슷한 비중으로 번갈아 말했어요' },
        chapterArc: [
          { chId: 'pn_ch1', short: '1장', level: 1, label: '따뜻함', note: '퇴근길과 식사를 챙기며 편안하게 대화를 열었어요.' },
          { chId: 'pn_ch2', short: '2장', level: 3, label: '엇갈림', note: '피로 토로에 해결책이 바로 나가며 2.4초 침묵이 생겼어요.' },
          { chId: 'pn_ch3', short: '3장', level: 3, label: '화제 이동', note: '말이 1회 겹치고 내 경험으로 화제가 넘어갔어요.' },
          { chId: 'pn_ch4', short: '4장', level: 2, label: '차분함', note: '주말 약속을 조율하며 목소리 상태를 알아차렸어요.' },
          { chId: 'pn_ch5', short: '5장', level: 2, label: '여운 남음', note: '3.1초 침묵 뒤 서둘러 인사로 마무리됐어요.' }
        ],
        perceivedImpact: '해결 방법보다 먼저 피로감을 알아주길 바랐을 가능성이 있어요 (5회 중 3회 · 근거 06:14, 13:18).',
        keyAlternative: '“많이 지쳤구나. 지금은 그냥 들어줄까, 같이 정리해 볼까?”',
        strengths: [
          { at: '00:12', text: '비 온 날 귀가·식사를 챙기며 안전한 분위기를 열었어요.' },
          { at: '22:10', text: '잠긴 목소리를 알아차리고 컨디션을 먼저 걱정해 주었어요.' }
        ],
        nextExperiment: '상대가 지쳤다고 말할 때 첫 마디로 해결책 대신 “그냥 들어줄까, 같이 정리해 볼까?”를 먼저 물어보세요.'
      }
    },

    {
      id: 'family_call',
      label: '주말 약속 통화',
      status: 'done',
      statusDetail: '11:05 · 3장 · 리포트 완료',
      sessionId: 'ses_20261227_1930',
      recordedAt: '12.27',
      duration: '11:05',
      relation: '가족',
      summary: '집에 내려가는 일정 이야기를 나누며 조언이 길어졌던 통화',
      expiresIn: '삭제됨',
      redactions: [{ raw: '엄마', masked: '상대 C', kind: '호칭' }],
      utterances: [
        { id: 'f1', at: '04:10', startMs: 250000, speaker: 'other', speakerLabel: '상대 C', hasRedaction: false, rawText: '요즘 밤에 잠이 잘 안 오고 자꾸 생각만 많아져.', maskedText: '요즘 밤에 잠이 잘 안 오고 자꾸 생각만 많아져.' },
        { id: 'f2', at: '04:16', startMs: 256000, speaker: 'me', speakerLabel: '나', hasRedaction: false, rawText: '낮에 산책 좀 하고 커피를 줄여야지.', maskedText: '낮에 산책 좀 하고 커피를 줄여야지.' }
      ],
      prosody: { pauseMs: 2100, pauseLabel: '2.1s', speechRateSylPerSec: 5.2, rateLabel: '5.2 음절/s', overlapCount: 0, overlapLabel: '0회' },
      defaultIntent: '걱정되는 마음이 커서 건강 관리 방법부터 알려주고 싶었다.',
      chapters: [
        {
          id: 'fc_ch1',
          title: '1장 · 주말 방문 일정 확인',
          timeRange: '00:00–03:50',
          summary: '차편과 도착 시간 이야기',
          defaultCollapsed: true,
          turnIds: ['ft_1', 'ft_2', 'ft_3']
        },
        {
          id: 'fc_ch2',
          title: '2장 · 요즘 컨디션과 걱정 대화',
          timeRange: '03:51–07:40',
          summary: '걱정이 조언처럼 들린 순간',
          defaultCollapsed: false,
          turnIds: ['ft_4', 'ft_5', 'ft_6', 'ft_7']
        },
        {
          id: 'fc_ch3',
          title: '3장 · 인사 마무리',
          timeRange: '07:41–11:05',
          summary: '가볍게 마무리한 끝인사',
          defaultCollapsed: true,
          turnIds: ['ft_8', 'ft_9', 'ft_10']
        }
      ],
      dialogueTurns: [
        { id: 'ft_1', speaker: 'other', speakerLabel: '상대 C', at: '00:24', text: '이번 주 토요일 몇 시쯤 출발할 거야?' },
        { id: 'ft_2', speaker: 'me', speakerLabel: '나', at: '01:02', text: '오전 11시쯤 KTX 타고 가려고요.' },
        { id: 'ft_3', speaker: 'other', speakerLabel: '상대 C', at: '02:18', text: '그래, 점심은 와서 같이 먹자.' },
        { id: 'ft_4', speaker: 'other', speakerLabel: '상대 C', at: '04:10', text: '요즘 밤에 잠이 잘 안 오고 자꾸 생각만 많아져.' },
        { id: 'ft_5', speaker: 'me', speakerLabel: '나', at: '04:16', pauseBeforeSec: 2.1, text: '낮에 산책 좀 하고 커피를 줄여야지.', sceneIdx: 0 },
        { id: 'ft_6', speaker: 'other', speakerLabel: '상대 C', at: '04:22', text: '그래, 알았어.' },
        { id: 'ft_7', speaker: 'me', speakerLabel: '나', at: '05:10', text: '병원도 한 번 가보시는 게 어때요?' },
        { id: 'ft_8', speaker: 'other', speakerLabel: '상대 C', at: '08:12', text: '괜찮아. 바쁠 텐데 얼른 쉬어.' },
        { id: 'ft_9', speaker: 'me', speakerLabel: '나', at: '08:45', text: '네, 토요일에 봬요.' },
        { id: 'ft_10', speaker: 'other', speakerLabel: '상대 C', at: '09:02', text: '응, 조심해서 와.' }
      ],
      scenes: [
        {
          id: 'fc_1', index: 1, stamp: '04:16', timelinePct: 40,
          title: '걱정이 조언처럼 들린 순간',
          prosodyLine: '멈춤 2.1s · 5.2 음절/s · 겹침 0회',
          mineLabel: '생활 습관 조언 먼저',
          mineText: '“낮에 산책 좀 하고 커피를 줄여야지.”',
          suggestLabel: '20초 먼저 듣고 질문 하나',
          suggestText: '“요즘 유독 신경 쓰이는 일이 있으셨어요?”',
          inferenceConsensus: '5회 중 4회: 걱정 수용 기대 · 1회: 정보 요청',
          inferenceRef: '04:16',
          sourceShort: '경청의 심리학',
          sourceFull: '마이클 니콜스, 『경청의 심리학』 · p.102',
          sourceSummary: '가까운 가족일수록 걱정에서 나온 조언이 잔소리처럼 들려 대화가 일찍 닫히기 쉽습니다.',
          mdp: { stateLabel: '걱정 공유', mineShort: '습관 조언', suggestShort: '질문 하나' },
          graph: {
            sceneAt: '04:10',
            sceneSpeaker: '상대 C',
            scenePlace: '주말 약속 통화',
            sceneQuote: '“요즘 밤에 잠이 잘 안 오고 자꾸 생각만 많아져.”',
            turningSummary: '수면 고민을 꺼낸 순간. 생활 습관 조언을 건네기보다 요즘 마음을 먼저 물어봐야 하는 갈림길.',
            actualCue: '멈춤 2.1s · 겹침 0회',
            actualReactionSpeaker: '상대 C 반응',
            actualReactionAt: '04:22',
            actualReaction: '“그래, 알았어.”',
            actualReactionCue: '짧은 종결 · 속마음 보류',
            actualEndTag: '대화 조기 종결',
            principleSummary: '조언을 20초만 보류하고, 요즘 유독 신경 쓰이는 일을 질문 하나로 먼저 듣는다.',
            principleTags: '20초 경청 · 열린 질문',
            principleExpected: '“응, 사실 다음 달 집안 행사 준비 때문에 마음이 좀 쓰였어.”',
            principleExpectedCard: '걱정을 나누는 대화로 이어지며 정서적 거리가 가까워짐.',
            principleEndTag: '속마음 공유 (추정)',
            perspSelf: '가족 건강이 걱정돼 도움이 될 생활 습관을 바로 알려주고 싶었다.',
            perspOther: '불안한 마음을 나누고 싶었는데 할 일 목록처럼 들려 대화를 닫았을 수 있다.',
            sceneState: '걱정되는 속마음을 가볍게 꺼내며 들어주길 바라는 상태',
            highlightPhrase: '커피를 줄여야지',
            takeawayNote: '건강을 챙기는 따뜻한 마음이었지만, 조언이 먼저 나가며 대화가 일찍 닫혔습니다.',
            actionTips: '조언 전 20초 멈춤 · 열린 질문 하나 · 걱정 먼저 인정하기',
            structureLine: '수면 고충 공감 → 20초 여백 → 열린 질문 하나',
            standardScript: '밤에 잠을 잘 못 주무셔서 많이 피곤하시겠어요. 요즘 유독 신경 쓰이거나 마음 가는 일이 있으셨어요?',
            friendlyScript: '밤에 잠 못 주무셔서 피곤하시겠어요. 요즘 유독 마음 쓰이는 일이 있으셨어요?',
            principles: [
              {
                title: '조언 전 20초 먼저 듣기',
                source: '마이클 니콜스, 『경청의 심리학』 · p.102',
                why: '가까운 가족일수록 걱정에서 나온 조언이 평가나 잔소리처럼 들려 속마음을 닫게 만들 수 있다.'
              },
              {
                title: '‘어떻게’보다 ‘요즘 어떤 일이’ 묻기',
                source: '이어지는 질문 · Huang 외 (2017)',
                why: '행동 지시 대신 배경을 묻는 질문 하나가 상대가 스스로 걱정을 털어놓는 안전감을 만든다.'
              }
            ]
          }
        }
      ],
      initialChat: [
        { role: 'ai', text: '“걱정하는 마음이 먼저 나가셨던 순간이에요. 이미 저장된 가족 원칙이 있습니다.”' }
      ],
      draftSolution: {
        id: 'sol_family_prev',
        trigger: '가족과 통화가 길어지며 조언하고 싶을 때',
        target: '가족',
        action: '20초 먼저 듣고 질문 하나만 건네기',
        condition: '도움을 요청받기 전까지 해결책 보류',
        reason: '걱정하는 마음이 잔소리로 들리지 않게 하고 싶음',
        source: '경청의 심리학 + 사용자 수정'
      },
      report: {
        headline: '건강을 챙기는 따뜻한 마음이 조언처럼 들려 대화가 일찍 닫힌 통화였어요',
        summary: '11분 5초 동안 말 겹침 없이 차분하게 이어졌지만, 2장에서 수면 고민에 생활 습관 조언이 바로 나가며 짧은 답으로 정리됐습니다.',
        tags: ['가족 배려', '겹침 0회', '20초 듣고 질문 하나'],
        speakingShare: { mePct: 40, otherPct: 60, caption: '상대 이야기를 충분히 들었어요' },
        chapterArc: [
          { chId: 'fc_ch1', short: '1장', level: 1, label: '다정함', note: '방문 시간과 차편을 편안하게 주고받았어요.' },
          { chId: 'fc_ch2', short: '2장', level: 3, label: '조언 엇갈림', note: '수면 고민에 생활 습관 조언이 먼저 나가며 짧게 닫혔어요.' },
          { chId: 'fc_ch3', short: '3장', level: 1, label: '정리', note: '배려하는 인사로 차분하게 통화를 마무리했어요.' }
        ],
        perceivedImpact: '걱정에서 나온 해결책보다 요즘 신경 쓰이는 속마음을 먼저 물어봐 주길 바랐을 가능성이 있어요 (5회 중 4회 · 근거 04:16).',
        keyAlternative: '“요즘 유독 신경 쓰이는 일이 있으셨어요?”',
        strengths: [
          { at: '00:24', text: '말 겹침 0회로 상대 속도에 맞춰 차분하게 들었어요.' },
          { at: '01:02', text: '방문 일정을 구체적으로 공유해 상대가 편하게 준비하도록 도왔어요.' }
        ],
        nextExperiment: '가족이 컨디션 고민을 꺼낼 때는 해결 방법 전에 20초 더 듣고 열린 질문 하나만 먼저 건네보세요.'
      }
    }
  ],

  featuredReportInsight: {
    eyebrow: '반복된 패턴',
    title: '공감·질문 전 해결책이 먼저 나감',
    countLabel: '최근 4건 중 3건'
  },

  weeklyRhythm: [
    {
      id: 'w_current',
      label: '이번 주',
      range: '12.27 – 01.02',
      streakDays: 4,
      goalPerDay: 1,
      avgLabel: '이번 주 5회 복기',
      days: [
        { day: '일', date: '12.27', count: 2, minutes: 29, note: '주말 약속 통화 복기 · 리포트 완료' },
        { day: '월', date: '12.28', count: 1, minutes: 14, note: '팀 주간 회의 대화 점검' },
        { day: '화', date: '12.29', count: 1, minutes: 18, note: '협업 일정 조율 복기' },
        { day: '수', date: '12.30', count: 1, minutes: 18, isToday: true, note: '오늘 · 마감 2주 전 설득 복기 대기' },
        { day: '목', date: '12.31', count: 0, minutes: 0, note: '예정' },
        { day: '금', date: '01.01', count: 0, minutes: 0, note: '예정' },
        { day: '토', date: '01.02', count: 0, minutes: 0, note: '예정' }
      ]
    },
    {
      id: 'w_prev',
      label: '지난 주',
      range: '12.20 – 12.26',
      streakDays: 4,
      goalPerDay: 1,
      avgLabel: '지난 주 5회 복기',
      days: [
        { day: '일', date: '12.20', count: 0, minutes: 0, note: '복기 쉬어간 날' },
        { day: '월', date: '12.21', count: 1, minutes: 16, note: '주간 계획 회의 복기' },
        { day: '화', date: '12.22', count: 1, minutes: 11, note: '가족 안부 통화 돌아보기' },
        { day: '수', date: '12.23', count: 1, minutes: 21, note: '코드 리뷰 논의 복기' },
        { day: '목', date: '12.24', count: 2, minutes: 26, note: '일정 지연 대화 복기 · 리포트 완료' },
        { day: '금', date: '12.25', count: 0, minutes: 0, note: '복기 쉬어간 날' },
        { day: '토', date: '12.26', count: 0, minutes: 0, note: '복기 쉬어간 날' }
      ]
    }
  ]
};
