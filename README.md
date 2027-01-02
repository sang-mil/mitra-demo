# MITRA 데모

대화를 복기하는 모바일 웹 프로토타입입니다. 빌드 과정 없이 정적 파일로 동작합니다.

## 실행

```bash
npm start   # http://localhost:8080
npm test    # 데이터 정합성 검사
```

Node.js 22 이상이 필요하고, 설치할 패키지는 없습니다.

## 파일

| 파일 | 역할 |
|---|---|
| `index.html`, `styles.css`, `app.js` | 화면 |
| `screens_data.js` | 화면에 나오는 예시 내용 |
| `paper.webp` | 종이 질감 배경 |
| `data.js` | 이전 화면의 예시 대화 4건 (지금 화면은 쓰지 않음) |
| `corpus_data.js` | 한국어 일상 대화 코퍼스 11건 (지금 화면은 쓰지 않음) |
| `server.js` | Cloud Run용 정적 파일 서버 |
| `test/` | 데이터 정합성 검사 |

## 화면

| 화면 | 주소 |
|---|---|
| 시작 | `#/` |
| 홈 · 대화 선택 | `#/home` |
| 대화 그래프 | `#/talk` |
| 적용할 원칙 3가지 | `#/talk/1/rules`, `#/talk/2/rules` |
| 구체적인 표현 예시 | `#/talk/1/words`, `#/talk/2/words` |
| 기록 (리포트 보관함) | `#/records`, 원칙별 `#/records/1`~`3` |
| 리포트 | `#/report` |

빨간 테두리는 막힌 지점, 점선은 상대 반응이나 추정입니다. 예시는 오후 3:10 대화 하나만 끝까지 이어집니다. 기록 30건은 목록만 있는 예시이고, 리포트의 횟수와 비율은 이 30건을 세어서 나옵니다.

휴대폰 폭에 맞춰 만들었고, 480px보다 넓으면 가운데에 휴대폰 폭으로 보여 줍니다. 상태 표시줄과 제스처 막대 자리는 `env(safe-area-inset-*)`로 비웁니다.

## 배포

Cloud Run 서비스 `mitra-demo` (`asia-southeast1`)

```bash
gcloud run deploy mitra-demo --source . --region asia-southeast1 --project automated-involution-0tpdm
```

## 데이터 주의

`corpus_data.js`는 MagicHub 한국어 대화 코퍼스를 비식별 가공한 것이고, 원본은 비상업 연구용입니다. 저장소를 공개로 바꾸기 전에 재배포가 허용되는지 확인하거나 이 파일을 빼야 합니다.
