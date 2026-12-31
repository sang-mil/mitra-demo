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
| `data.js` | 예시 대화 4건 |
| `corpus_data.js` | 한국어 일상 대화 코퍼스 11건 |
| `server.js` | Cloud Run용 정적 파일 서버 |
| `test/` | 데이터 정합성 검사 |

## 화면 폭

- 600px 미만: 하단 탭
- 600px 이상: 왼쪽 메뉴
- 840px 이상: 목록과 내용을 나란히 표시

## 배포

Cloud Run 서비스 `mitra-demo` (`asia-southeast1`)

```bash
gcloud run deploy mitra-demo --source . --region asia-southeast1 --project automated-involution-0tpdm
```

## 데이터 주의

`corpus_data.js`는 MagicHub 한국어 대화 코퍼스를 비식별 가공한 것이고, 원본은 비상업 연구용입니다. 저장소를 공개로 바꾸기 전에 재배포가 허용되는지 확인하거나 이 파일을 빼야 합니다.
