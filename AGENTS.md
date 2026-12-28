# AGENTS.md — 업무 말투 변환기 (biztalk_antigravity)

이 파일은 `biztalk_antigravity` 프로젝트에서 **Antigravity 에이전트**가 따라야 할 프로젝트 개요, 아키텍처 기준, 개발 원칙 및 안전 규칙을 정의합니다.

---

## 1. 프로젝트 개요

- **서비스명**: 업무 말투 변환기
- **형태**: One Day 실습 프로젝트 (바이브 코딩)
- **목적**: 사용자가 편하게 입력한 문장을 수신 대상에 맞는 적절한 비즈니스 업무 언어로 자동 변환하는 웹 서비스
- **핵심 가치**: "완벽한 서비스"보다 **"핵심 기능이 깔끔하게 작동하는 서비스"** 구현

### 현재 프로젝트 상태 (STEP 4 배포 완료)

환경 준비(`STEP 1`), FastAPI 백엔드 구현(`STEP 2`), Vanilla JS 프론트엔드 구현 및 Playwright 통합 검증(`STEP 3`)이 완료되었으며, Vercel 배포(`STEP 4`)까지 완료되었습니다. 배포 URL: https://biztalk-antigravity-tau.vercel.app/

```text
biztalk_antigravity/
├── .venv/                          # Python 3.12 가상환경 (git 제외)
├── AGENTS.md                       # 에이전트 작업 규칙 및 프로젝트 개요 (본 문서)
├── PRD_업무말투변환기.md             # 제품 요구사항 명세서 (완료 기준·API·구현 순서)
├── 개요서_업무말투변환기.md          # 프로그램 개요서 (배경·목표·사용자 흐름)
├── plans/
│   ├── step1-plan.md               # STEP 1 계획 및 검증 결과
│   ├── step2-plan.md               # STEP 2 계획 및 검증 결과
│   ├── step3-plan.md               # STEP 3 계획 및 검증 결과
│   └── step4-plan.md               # STEP 4 배포 계획
├── .gitignore                      # Git 제외 목록 (.env, .agents/mcp_config.json, .venv/ 등)
├── .env                            # API 키 환경 변수 (열람·출력·커밋 금지)
├── app.py                          # Vercel 진입점 (backend/main.py의 app 노출)
├── requirements.txt                # Vercel용 (backend/requirements.txt와 동일하게 유지)
├── backend/
│   ├── main.py                     # FastAPI 앱, CORS, 정적 파일 라우팅, /health
│   ├── models/
│   │   └── schemas.py              # Pydantic 요청/응답 스키마
│   ├── prompts/
│   │   └── templates.py            # 수신 대상 4종 시스템 프롬프트
│   ├── routers/
│   │   └── convert.py              # POST /api/convert 라우터
│   ├── services/
│   │   └── tone_converter.py       # LangChain + ChatUpstage(model="solar-pro4")
│   └── requirements.txt            # 최신 의존성 버전 명시
├── frontend/
│   ├── index.html                  # 메인 화면 (수신 대상 선택, 입력, 결과, 복사)
│   ├── css/
│   │   └── style.css               # 미니멀 라이트 테마 및 반응형 스타일
│   └── js/
│       └── app.js                  # 토글, /api/convert 호출, 로딩, 클립보드 복사
└── .agents/
    ├── mcp_config.json             # MCP 설정 (열람·수정·커밋 금지)
    └── skills/
        ├── karpathy-guidelines/    # 코딩 행동 지침
        └── frontend-design/        # UI 설계 지침
```

> **모델명 확정**: `개요서_업무말투변환기.md`에는 `Solar-Pro3`와 `Solar-Pro4` 표기가 혼용되어 있으나, 실제 Upstage API 호출 검증(`POST /api/convert` → `200 OK`)을 통해 `solar-pro4` 모델명으로 정상 동작함을 확인했습니다.

---

## 2. 참조 문서 및 에이전트 스킬

- 구현 명세와 완료 기준: [`PRD_업무말투변환기.md`](./PRD_업무말투변환기.md)
- 서비스 배경과 사용자 흐름: [`개요서_업무말투변환기.md`](./개요서_업무말투변환기.md)
- 코딩 작업 시 적용 스킬: [`.agents/skills/karpathy-guidelines/SKILL.md`](./.agents/skills/karpathy-guidelines/SKILL.md)
- 프론트엔드 UI 작업 시 참고 스킬: [`.agents/skills/frontend-design/SKILL.md`](./.agents/skills/frontend-design/SKILL.md)

---

## 3. 기술 스택 및 목표 디렉토리 구조

### 기술 스택

| 영역 | 기술 | 비고 |
|------|------|------|
| 프론트엔드 | HTML5 / CSS3 / JavaScript (ES6+) | 프레임워크 없음 (Vanilla JS) |
| 백엔드 | Python 3.11+ / FastAPI / Uvicorn | 가상환경 `.venv/` 사용 |
| AI 연동 | `langchain` / `langchain-upstage` | Upstage Solar-Pro 계열 모델 |
| 환경 변수 | `python-dotenv` | `.env`의 `UPSTAGE_API_KEY` 로드 |
| 버전 관리 | Git / GitHub | 민감 파일 절대 제외 |
| 배포 | Vercel | 프론트엔드·백엔드 함께 배포 |

### 목표 디렉토리 구조 (PRD 기준)

```text
biztalk_antigravity/
├── .venv/                          # Python 가상환경 (git 제외)
├── backend/
│   ├── main.py                     # FastAPI 앱, CORS, 정적 파일(index.html) 라우팅
│   ├── routers/
│   │   └── convert.py              # /api/convert 라우터
│   ├── services/
│   │   └── tone_converter.py       # LangChain + Upstage Solar-Pro 연동
│   ├── prompts/
│   │   └── templates.py            # 수신 대상(4종)별 프롬프트 템플릿
│   ├── models/
│   │   └── schemas.py              # Pydantic 요청/응답 스키마
│   └── requirements.txt            # 의존성 및 버전 명시
├── frontend/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── app.js
├── app.py                          # Vercel 진입점
├── requirements.txt                # backend/requirements.txt와 동일하게 유지
├── .env                            # API 키 (git 제외)
├── .gitignore
├── AGENTS.md
├── PRD_업무말투변환기.md
└── 개요서_업무말투변환기.md
```

---

## 4. 구현 범위 및 API 명세

### 필수 기능 (In Scope)

- **백엔드**
  - FastAPI 서버 로컬 실행 (`uvicorn main:app --reload --port 8000`)
  - `GET /health` → `{"status": "ok"}`
  - `POST /api/convert` 엔드포인트 구현
  - 수신 대상 4종에 따른 서로 다른 시스템 프롬프트 적용
  - Upstage Solar-Pro API 호출 (`.env`에서 `UPSTAGE_API_KEY` 로드)
  - CORS 설정
  - 정적 페이지(`index.html`) 라우팅
  - Swagger UI(`/docs`) 제공
- **프론트엔드**
  - 텍스트 입력창
  - 수신 대상 선택 버튼 4종 (단일 선택 토글)
  - `[변환하기]` 버튼 클릭 시 API 호출
  - 처리 중 로딩 표시
  - 변환 결과 화면 출력
  - `[복사하기]` 버튼 (클립보드 복사)
- **배포**
  - GitHub 업로드 및 Vercel 프론트엔드/백엔드 배포 후 동작 확인

### 제외 기능 (Out of Scope — 요청 없이 구현 금지)

- 로그인 / 회원 / 인증 기능
- 변환 이력 저장 및 데이터베이스(DB) 구성
- 과도한 디자인 고도화 (PRD 범위 초과)
- 복잡한 에러 재시도 로직

### API 계약

#### `POST /api/convert`

요청 본문 (`application/json`):

```json
{
  "text": "내일까지 보고서 제출 어려울 것 같음",
  "target_audience": "boss"
}
```

- `text`: `string`, 필수, 1자 이상
- `target_audience`: `string`, 필수, 허용값 `boss` | `colleague` | `client` | `team`

| 코드 | 대상 | 프롬프트 방향 |
|------|------|--------------|
| `boss` | 상사 / 임원 | 격식 있는 경어체, 공손하고 간결하게 |
| `colleague` | 타팀 동료 | 정중하되 협조적인 업무 어조 |
| `client` | 고객 / 외부 | 친절하고 신뢰감을 주는 서비스 어조 |
| `team` | 팀 내 동료 | 간결하고 실무적인 어조 |

성공 응답 (`200 OK`):

```json
{
  "converted_text": "...",
  "target_audience": "boss",
  "original_text": "내일까지 보고서 제출 어려울 것 같음"
}
```

오류 응답:
- `422`: 필수 필드 누락 또는 유효하지 않은 값 (`detail` 메시지 포함)
- `500`: LLM API 호출 오류 (`detail` 메시지 포함)

#### `GET /health`

```json
{ "status": "ok" }
```

---

## 5. Antigravity 개발 원칙

### 5-1. 바이브 코딩 3원칙 (PRD 기준)

1. **완료 기준 먼저 정의**: 작업 시작 전 PRD의 완료 체크리스트를 기준으로 범위를 확정합니다. 요청받지 않은 기능은 추가하지 않습니다.
2. **조사 먼저, 구현 나중**: Upstage Solar-Pro 연동 방식, `langchain-upstage` 사용법, 패키지 버전, Vercel 배포 구성 등 외부 의존성은 코드를 작성하기 전에 공식 문서/현행 사양을 먼저 확인합니다.
3. **버그는 분석 먼저, 수정 나중**: 에러가 발생하면 즉시 코드를 고치지 말고 **원인을 먼저 설명**한 뒤, 합의 후 수정합니다.

### 5-2. 코딩 행동 지침 (Karpathy Guidelines)

- **Think Before Coding**: 가정은 명시적으로 드러내고, 불명확하거나 해석이 갈리는 지점(예: 모델명 불일치, 정적 파일 서빙 경로, Vercel 라우팅 방식)은 질문 후 진행합니다.
- **Simplicity First**: 문제를 해결하는 최소한의 코드만 작성합니다. 단일 용도 추상화, 불필요한 설정/유연성, 발생할 수 없는 시나리오의 방어 코드를 넣지 않습니다.
- **Surgical Changes**: 요청과 직접 연결된 파일과 줄만 수정합니다. 관련 없는 코드·주석·포맷팅을 임의로 리팩터링하지 않습니다. 자신의 변경으로 생긴 미사용 import/변수만 정리합니다.
- **Goal-Driven Execution**: 각 단계마다 검증 가능한 완료 기준을 두고 실행 후 확인합니다 (예: `GET /health` 응답 확인, `/docs` 접속 확인, 유효/무효 입력 테스트).

### 5-3. 구현 순서

1. **STEP 1. 환경 준비**: 디렉토리 생성, `.gitignore` 보완, `backend/requirements.txt` 작성(최신 버전 확인), `.venv` 생성 및 패키지 설치
2. **STEP 2. 백엔드 구현**: `schemas.py` → `templates.py` → `tone_converter.py` → `convert.py` → `main.py` → 로컬 실행 및 `/health`, `/docs`, `/api/convert` 검증
3. **STEP 3. 프론트엔드 구현**: `index.html` → `style.css` → `app.js` → 브라우저 동작 검증 (입력·선택·로딩·출력·복사)
4. **STEP 4. 배포**: GitHub 푸시 및 Vercel 배포 설정, 프로덕션 URL 기반 `API_BASE` 및 CORS 설정 확인

### 5-4. 프론트엔드 가이드

- PRD의 단순한 구조를 유지하되, UI를 새로 작성할 때는 `.agents/skills/frontend-design/SKILL.md`의 기본 품질 기준(명확한 타이포그래피, 모바일 반응형, 키보드 포커스, 과도한 장식 배제, 일관된 한국어 UX 문구)을 참고합니다.
- 과도한 디자인 고도화나 불필요한 프레임워크/빌드 도구 도입은 피합니다.

---

## 6. 보안, 환경 변수 및 Git 규칙

- **절대 열람·출력·수정·커밋 금지**:
  - `.env`, `.env.*` (API 키 등 민감 정보 노출 금지)
  - `.agents/mcp_config.json` (외부 MCP 설정 보호)
- **`.gitignore` 설정 완료**: `.env`, `.agents/mcp_config.json`, `.venv/`, `__pycache__/`, `*.pyc`, `.DS_Store`, `node_modules/`가 등록되어 있습니다.
- **사전 확인 필수**: 패키지 설치(`pip install` 등), Git 커밋/푸시, 외부 배포/네트워크 요청, 파일/디렉토리 삭제 전에는 영향 범위를 설명하고 사용자 승인을 받습니다.
- **작업 범위 격리**: 현재 프로젝트 루트(`./`) 내부에서만 작업합니다.
- **파괴적 명령 금지**: `git push --force`, `git reset --hard`, `git clean -fd`, 대규모 삭제 명령 등은 절대 자동 실행하지 않습니다.

---

## 7. 소통 및 출력 규칙

- 모든 설명과 응답은 **한국어**로 간결하고 명확하게 작성합니다.
- 필요한 경우 IT 전문 용어는 영문을 병기합니다.
- 작업 후에는 변경된 파일 목록과 검증 결과를 함께 보고합니다.

## 8. @PRD_업무말투변환기.md 문서와 AGENTS.md 문서 항상 최신화 하기
* 모든 변경사항이 발생하면 (예를 들어 기능이나 요구사항이 변경 되거나, 화면명세가 변경되거나, Source Code가 변경 되거나 라이브러리 버전이 변경되면) 관련된 markdown 문서들도 반드시 업데이트 합니다. 
* 구현이 완료된 사항들은 `@PRD_업무말투변환기.md\2. 완료 체크리스트`에 모두 체크표시를 해서 완료 되었음을 반드시 표시하세요.
* `@PRD_업무말투변환기.md\8. 단계별 구현 순서` 에서도 단계별로 구현이 완료되면 체크표시를 해서 완료 되었음을 반드시 표시하세요.

## 9. Plan 수립현 결과를 plans/ 폴더에 md 형식으로 저장하세요.
* 단계별 구현을 요청하면 먼저 단계별 plan markdown 문서를 @plans/ 폴더 아레에 작성하세요.
* plan을 먼저 작성하고 반드시 확인을 받으세요.