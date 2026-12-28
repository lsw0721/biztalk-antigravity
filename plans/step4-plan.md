# STEP 4. 배포 계획 (Plan)

> 본 문서는 `AGENTS.md` 9번 규칙에 따라 **배포 설정 작성 전** 수립한 `STEP 4. 배포` 계획입니다. 승인 후 진행합니다.

## 1. 사전 확인 결과
- **GitHub 원격 저장소**: `origin/main` 최신 커밋 푸시 완료 (`https://github.com/lsw0721/biztalk-antigravity.git`)
- **로컬 Vercel CLI**: 미설치 (`vercel` 명령어 없음)
- **현재 프론트엔드 API 경로**: `frontend/js/app.js`가 이미 `window.location.origin`을 사용하므로, 동일 도메인으로 프론트엔드·백엔드를 함께 배포하면 별도 `API_BASE` 하드코딩 없이 동작합니다.

## 2. Vercel 배포 구성 (2026-12-28 수정·승인)
`vercel.json` 없이 Vercel의 FastAPI 자동 인식(zero-config)을 사용합니다. 기존 코드는 수정하지 않습니다.

1. **루트 `app.py` 추가**: `backend/`를 `sys.path`에 넣고 `main.app`을 노출 (Vercel은 `backend/main.py`를 자동 인식하지 않음)
2. **루트 `requirements.txt` 추가**: `backend/requirements.txt`와 동일한 패키지 목록 (버전 변경 시 둘 다 수정)
3. **화면 파일**: 지금처럼 FastAPI가 `/`, `/css`, `/js`를 서빙
4. **CORS**: 동일 도메인 배포이므로 현행 유지

변경 사유: 기존 안의 `builds`는 Vercel이 권장하지 않는 legacy 설정입니다.
참고: [FastAPI on Vercel](https://vercel.com/docs/frameworks/backend/fastapi), [Python Runtime](https://vercel.com/docs/functions/runtimes/python)

### 알려진 위험
- 배포 URL을 아는 누구나 `/api/convert`를 호출할 수 있고 입력 길이 제한이 없어 Upstage 크레딧이 소모될 수 있습니다.

## 3. 배포 진행 방식 (선택 필요)
로컬에 Vercel CLI가 설치되어 있지 않으므로 아래 두 방식 중 하나를 선택합니다.

- **방식 A (권장 — GitHub 연동 배포)**:
  1. 위 파일(`app.py`, 루트 `requirements.txt`)을 GitHub에 커밋·푸시
  2. 사용자가 Vercel 대시보드(`vercel.com/new`)에서 `lsw0721/biztalk-antigravity` 레포지토리를 Import
  3. Vercel 프로젝트 설정 → **Environment Variables**에 `UPSTAGE_API_KEY` 추가 후 Deploy
- **방식 B (Vercel CLI 배포)**:
  - `npx vercel` 또는 `npm i -g vercel` 설치 후 로그인 및 CLI 배포 진행

## 4. 배포 후 검증 계획 (완료 기준)
1. 배포된 Vercel URL 접속 → 메인 화면 정상 렌더링 확인
2. 배포된 URL에서 실제 말투 변환(`POST /api/convert`) 및 `[복사하기]` 동작 확인
3. `GET /health` 및 `GET /docs` 응답 확인
4. `PRD_업무말투변환기.md` (`2. 완료 체크리스트` 배포 항목 및 `8. 단계별 구현 순서` `STEP 4`)와 `AGENTS.md` 최신화

## 5. 로컬 검증 결과 (배포 전)
- 루트에서 `app:app` 임포트 (TestClient): `/health`, `/`, `/css/style.css`, `/js/app.js`, `/docs`, `/openapi.json` → `200`
- 빈 `text`, 잘못된 `target_audience` → `422`
- `pip install --dry-run -r requirements.txt` → 의존성 해석 확인
- 미검증: 실제 LLM 호출(이번 단계에서 미실행), Vercel 빌드·런타임 동작 (첫 배포에서 확인)

## 6. 배포 기록
- 1차 배포 실패: `PYTHON_REQUIREMENTS_PARSE_ERROR`. Vercel이 루트 `requirements.txt`의 `-r backend/requirements.txt` 참조를 해석하지 못해, 패키지 목록을 직접 기재하도록 수정
- 환경 변수 `UPSTAGE_API_KEY` 미등록으로 변환 시 500 발생 → 등록 후 재배포하여 해결
- 배포 완료: https://biztalk-antigravity-tau.vercel.app/
- 검증 (2026-12-28): `/`, `/css/style.css`, `/js/app.js`, `/health`, `/docs`, `/openapi.json` → `200`, 빈 입력 → `422`, 실제 변환(`boss`) → `200`
- 배포별 주소(`*-leesw2.vercel.app`)는 Vercel 인증으로 보호되어 외부에서는 `401`. 공유에는 위 URL 사용
