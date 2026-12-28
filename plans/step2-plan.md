# STEP 2. 백엔드 구현 계획 (Plan)

> 본 문서는 `AGENTS.md` 9번 규칙에 따라 **코드 작성 전** 수립한 `STEP 2. 백엔드 구현` 계획입니다. 승인 후 구현을 진행합니다.

## 1. 사전 조사 결과 (`context7` 기준)
- **`langchain-upstage==0.7.7`의 `ChatUpstage`**
  - `from langchain_upstage import ChatUpstage`
  - `from langchain_core.messages import SystemMessage, HumanMessage`
  - 환경 변수 `UPSTAGE_API_KEY`를 자동 인식 (`python-dotenv`의 `load_dotenv()`로 프로젝트 루트 `.env` 로드)
  - 호출 패턴: `response = chat.invoke([SystemMessage(content=system_prompt), HumanMessage(content=text)])` → `response.content`
- **모델명 확인**: Upstage 공식 문서(`console.upstage.ai`) 기준 소문자 `solar-pro4` 사용. 구현 후 실제 API 호출 검증 시 동작을 확인합니다.

## 2. 구현 범위 및 파일 목록
PRD `8. 단계별 구현 순서`의 STEP 2 순서를 그대로 따릅니다. (Out of Scope인 로그인/DB/복잡한 재시도 로직은 제외)

1. **`backend/models/schemas.py`**
   - `TargetAudience = Literal["boss", "colleague", "client", "team"]`
   - `ConvertRequest`: `text: str = Field(..., min_length=1)`, `target_audience: TargetAudience`
   - `ConvertResponse`: `converted_text: str`, `target_audience: TargetAudience`, `original_text: str`
2. **`backend/prompts/templates.py`**
   - `PROMPTS: dict[str, str]` — `boss`, `colleague`, `client`, `team` 4종 시스템 프롬프트
   - 원문의 핵심 의미는 유지하고, 부가 설명 없이 변환된 메시지만 출력하도록 간결하게 작성
3. **`backend/services/tone_converter.py`**
   - 프로젝트 루트 `.env` 로드 (`load_dotenv`)
   - `convert_tone(text: str, target_audience: str) -> str`
   - `ChatUpstage(model="solar-pro4")`로 `SystemMessage` + `HumanMessage` 호출 후 `response.content` 반환
4. **`backend/routers/convert.py`**
   - `APIRouter()` 정의 및 `POST /convert` 엔드포인트 구현 (`main.py`에서 `prefix="/api"`로 마운트 → `/api/convert`)
   - LLM 호출 실패 시 `HTTPException(status_code=500, detail="LLM API 호출 중 오류가 발생했습니다.")` 반환
5. **`backend/main.py`**
   - FastAPI 앱 생성 (title: `"업무 말투 변환기 API"`)
   - `CORSMiddleware` 설정 (`allow_origins=["*"]`, `allow_methods=["*"]`, `allow_headers=["*"]` — 배포 시 실제 도메인으로 제한 예정)
   - `GET /health` → `{"status": "ok"}`
   - `app.include_router(convert.router, prefix="/api")`
   - 정적 파일 라우팅: `frontend/css`, `frontend/js` 마운트 및 `GET /`에서 `frontend/index.html` 반환 (파일 존재 시)

## 3. 검증 계획 (완료 기준)
구현 완료 후 `.venv` 환경에서 아래 항목을 검증합니다.

1. `GET /health` → `200 OK`, `{"status": "ok"}`
2. `GET /docs` → `200 OK` (Swagger UI 응답 확인)
3. `POST /api/convert` 유효성 오류 검증:
   - 빈 `text` 또는 잘못된 `target_audience` 요청 → `422 Unprocessable Entity`
4. `POST /api/convert` 정상 호출 검증 (사용자 승인 후 외부 API 호출):
   - `"내일까지 보고서 제출 어려울 것 같음"` + `"boss"` → `200 OK`, `converted_text` 포함 확인
   - 만약 모델명(`solar-pro4`) 오류가 발생하면 원인을 먼저 분석·보고하고 수정

## 4. 문서 최신화 (`AGENTS.md` 8번 규칙)
검증 완료 후 아래 문서를 업데이트합니다.
- `PRD_업무말투변환기.md`: `2. 완료 체크리스트`(백엔드 항목) 및 `8. 단계별 구현 순서` `STEP 2` 체크 표시
- `AGENTS.md`: 현재 프로젝트 상태 및 확정된 모델명 반영
- `plans/step2-plan.md`: 검증 결과 기록

## 5. 실행 및 검증 결과 (완료)
- 구현 파일 5개 작성 완료 (`schemas.py`, `templates.py`, `tone_converter.py`, `convert.py`, `main.py`)
- 엔드포인트 검증 결과 (FastAPI `TestClient` 기준):
  - `GET /health` → `200 OK`, `{"status": "ok"}`
  - `GET /docs` → `200 OK`
  - `POST /api/convert` (빈 `text`) → `422 Unprocessable Entity`
  - `POST /api/convert` (잘못된 `target_audience`) → `422 Unprocessable Entity`
  - `POST /api/convert` (`"내일까지 보고서 제출 어려울 것 같음"`, `"boss"`) → `200 OK`
    - 응답: `{'converted_text': '죄송합니다. 검토해 보니 내일까지 보고서 제출이 어려울 것 같습니다. 양해 부탁드립니다.', 'target_audience': 'boss', 'original_text': '내일까지 보고서 제출 어려울 것 같음'}`
- 확정 모델명: `solar-pro4`
- `PRD_업무말투변환기.md` 및 `AGENTS.md` 최신화 완료
