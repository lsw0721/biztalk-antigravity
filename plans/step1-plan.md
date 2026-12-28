# STEP 1. 환경 준비 계획 (Plan)

> 본 문서는 `AGENTS.md` 9번 규칙에 따라 `STEP 1. 환경 준비` 구현 계획과 완료 결과를 기록합니다.

## 1. 사전 점검 결과
- **Python**: `3.12.10` (`3.11+` 요구사항 충족)
- **GitHub 레포지토리**: `origin/main` 연결 완료 (`https://github.com/lsw0721/biztalk-antigravity.git`)
- **`.env`**: 루트에 존재 확인 (보안 규칙상 내용 미열람)
- **Upstage 모델명 확인**: `context7`(Upstage 공식 문서) 기준 소문자 `solar-pro4` 표기 확인 (`STEP 2`에서 실제 호출로 재확인 예정)

## 2. 실행 계획
1. [x] 디렉토리 구조 생성
   - `backend/routers/`, `backend/services/`, `backend/prompts/`, `backend/models/`
   - `frontend/css/`, `frontend/js/`
2. [x] `.gitignore` 보완
   - 기존 `.env`, `.agents/mcp_config.json` 유지
   - `.venv/`, `__pycache__/`, `*.pyc`, `.DS_Store`, `node_modules/` 추가
3. [x] `backend/requirements.txt` 작성 (`context7` 및 PyPI 최신 버전 기준)
   - `fastapi==0.169.1`
   - `uvicorn==0.58.0`
   - `langchain==1.7.1`
   - `langchain-upstage==0.7.7`
   - `python-dotenv==1.2.4`
   - `pydantic==2.14.4`
4. [x] `.venv` 가상환경 생성 및 패키지 설치
   - `python -m venv .venv`
   - `.\.venv\Scripts\python.exe -m pip install -r backend/requirements.txt`
5. [x] 설치 검증 및 문서 최신화
   - `.venv` 내 핵심 패키지 import 및 버전 확인
   - `PRD_업무말투변환기.md` (`8. 단계별 구현 순서` STEP 1 체크, 부록 `requirements.txt` 버전 동기화) 및 `AGENTS.md` 갱신

## 3. 검증 결과
- `.venv` 패키지 import 및 버전 검증 통과:
  ```text
  {'fastapi': '0.169.1', 'uvicorn': '0.58.0', 'langchain': '1.7.1', 'langchain-upstage': '0.7.7', 'python-dotenv': '1.2.4', 'pydantic': '2.14.4'}
  ```
