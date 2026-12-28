# STEP 3. 프론트엔드 구현 계획 (Plan)

> 본 문서는 `AGENTS.md` 9번 규칙에 따라 **코드 작성 전** 수립한 `STEP 3. 프론트엔드 구현` 계획입니다. 승인 후 구현을 진행합니다.

## 1. 구현 범위 (PRD 완료 체크리스트 기준)
프레임워크/빌드 도구 없이 HTML5 / CSS3 / Vanilla JS(ES6+)로 구현합니다. (Out of Scope인 로그인, 이력 저장/DB, 과도한 디자인 고도화는 제외)

- 텍스트 입력창 (`textarea`)
- 수신 대상 선택 버튼 4종 (단일 선택 토글: `boss` 상사/임원, `colleague` 타팀 동료, `client` 고객/외부, `team` 팀 내 동료)
- `[변환하기]` 버튼 클릭 시 `POST /api/convert` 호출
- 처리 중 로딩 표시 (버튼 비활성화 + 상태 텍스트/스피너)
- 변환 결과 화면 출력 (`textarea` 읽기 전용 또는 출력 영역)
- `[복사하기]` 버튼 (클립보드 복사 + 복사 완료 피드백)

## 2. 디자인 방향 (`frontend-design` 기본 품질 기준 반영)
- **톤앤매너**: 한국어 비즈니스 도구에 어울리는 차분하고 신뢰감 있는 미니멀 라이트 테마 (과도한 그라데이션·그림자·장식 배제)
- **컬러 팔레트 (5색)**:
  - 배경: `#F7F8FA` (연한 슬레이트 그레이)
  - 표면(카드/입력창): `#FFFFFF`
  - 기본 텍스트: `#1F2937`
  - 보조 텍스트/테두리: `#6B7280` / `#D1D5DB`
  - 포인트(선택 버튼·CTA): `#1D4ED8` (진한 블루, 호버 `#1E40AF`)
- **타이포그래피**: 시스템 한국어 산세리프 (`"Pretendard", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif`), 본문 `15px~16px`, 명확한 계층
- **레이아웃**: 단일 컬럼 중앙 정렬(최대 너비 `680px`), 모바일 반응형(수신 대상 버튼 4열 → 모바일 2×2 그리드)
- **접근성/UX**:
  - 모든 버튼/입력 요소에 명확한 키보드 `:focus-visible` 스타일
  - 활성화된 수신 대상 버튼에 `aria-pressed="true"` 적용
  - 입력 검증 및 오류 메시지는 `alert()` 대신 인라인 안내 문구로 표시 (`role="alert"`)
  - 복사 완료 시 버튼 문구/피드백 일시 전환 (`복사하기` → `복사 완료`)
  - `prefers-reduced-motion` 존중

## 3. 생성할 파일 (3개)
1. **`frontend/index.html`**
   - 시맨틱 구조 (`header`, `main`)
   - 수신 대상 버튼 4종 (`data-target="boss|colleague|client|team"`) — 기본 선택 `boss`
   - 원문 입력 `textarea`, `[변환하기]` 버튼, 인라인 상태/오류 안내 영역
   - 변환 결과 `textarea`, `[복사하기]` 버튼
   - `css/style.css`, `js/app.js` 연결
2. **`frontend/css/style.css`**
   - CSS 변수 기반 토큰 정의, 단일 컬럼 레이아웃, 수신 대상 토글 상태, 로딩 스피너, 반응형 미디어 쿼리, 포커스 스타일
3. **`frontend/js/app.js`**
   - `const API_BASE = window.location.origin;` (FastAPI가 `/`로 서빙할 때와 동일 오리진으로 자동 연결; `file://`로 직접 열 경우 `http://localhost:8000` fallback)
   - 수신 대상 버튼 단일 선택 토글 (`active` 클래스 + `aria-pressed`)
   - `convertTone()`: 입력 확인 → 로딩 상태 전환 → `POST ${API_BASE}/api/convert` 호출 → 결과 출력 / 오류 안내
   - `copyResult()`: `navigator.clipboard.writeText()` 클립보드 복사 및 완료 피드백

## 4. 검증 계획 (완료 기준)
1. FastAPI 서버(`http://localhost:8000`)에서 `/` 접속 시 `index.html`, `/css/style.css`, `/js/app.js` 정상 로드 (`200 OK`)
2. Playwright로 브라우저 동작 검증:
   - 수신 대상 4종 버튼 단일 선택 토글 확인
   - 빈 입력 시 인라인 안내 메시지 표시 확인
   - 원문 입력 후 `[변환하기]` 클릭 → 로딩 표시 → 실제 변환 결과 출력 확인
   - `[복사하기]` 버튼 동작 및 피드백 확인
   - 스크린샷 저장 (`test_results/frontend/`)
3. 문서 최신화 (`AGENTS.md` 8번 규칙):
   - `PRD_업무말투변환기.md`: 프론트엔드 완료 체크리스트(6개) 및 `STEP 3` 완료 체크
   - `AGENTS.md`: 현재 프로젝트 상태 업데이트
   - `plans/step3-plan.md`: 검증 결과 기록

## 5. 실행 및 검증 결과 (완료)
- 구현 파일 3개 작성 완료 (`frontend/index.html`, `frontend/css/style.css`, `frontend/js/app.js`)
- Playwright 브라우저 통합 검증 (`http://localhost:8000` 기준):
  - 빈 입력 상태에서 `[변환하기]` 클릭 → 인라인 안내(`"변환할 내용을 입력해주세요."`) 출력 확인
  - 수신 대상 버튼(`타팀 동료`, `colleague`) 단일 선택 토글 확인
  - `"내일까지 보고서 제출 어려울 것 같음"` 입력 후 `[변환하기]` 클릭 → `POST /api/convert` 호출 및 결과 출력 확인 (`"안녕하세요. 내일까지 보고서 제출이 어려울 것 같아 미리 말씀드립니다. 양해 부탁드립니다."`)
  - `[복사하기]` 클릭 → 클립보드 복사 및 `"클립보드에 복사되었습니다."` 상태 안내 확인
  - 스크린샷 저장: `test_results/frontend/frontend_convert_result-*.png`, `test_results/frontend/frontend_copy_feedback-*.png`
- `PRD_업무말투변환기.md` 및 `AGENTS.md` 최신화 완료
