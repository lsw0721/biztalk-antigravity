# Swagger UI API 테스트 결과 보고서

- **테스트 일시**: 2026-12-28 15:43 ~ 15:45 (KST)
- **테스트 대상**: `http://localhost:8000/docs` (FastAPI Swagger UI — `업무 말투 변환기 API 0.1.0`)
- **테스트 도구**: Playwright (Chromium)
- **결과 요약**: **총 4건 중 4건 통과 (PASS)**

---

## 1. 테스트 결과 요약표

| ID | 엔드포인트 | 케이스 | 기대 상태 | 실제 상태 | 결과 |
|----|-----------|--------|-----------|-----------|------|
| TC-01 | `GET /health` | 헬스 체크 | `200 OK` | `200 OK` | PASS |
| TC-02 | `POST /api/convert` | 정상 변환 (`target_audience: "boss"`) | `200 OK` | `200 OK` | PASS |
| TC-03 | `POST /api/convert` | 잘못된 `target_audience` (`"invalid"`) | `422 Unprocessable Entity` | `422 Unprocessable Entity` | PASS |
| TC-04 | `POST /api/convert` | 빈 `text` (`""`) | `422 Unprocessable Entity` | `422 Unprocessable Entity` | PASS |

---

## 2. 상세 테스트 결과

### TC-01. `GET /health` — 헬스 체크
- **Request URL**: `http://localhost:8000/health`
- **Status Code**: `200 OK`
- **Response Body**:
  ```json
  {
    "status": "ok"
  }
  ```
- **Response Headers (주요)**: `content-type: application/json`, `server: uvicorn`, `vary: Origin`
- **스크린샷**: `health_check_result-2026-12-28T06-43-57-690Z.png`

---

### TC-02. `POST /api/convert` — 정상 변환 (`boss`)
- **Request URL**: `http://localhost:8000/api/convert`
- **Request Body**:
  ```json
  {
    "text": "내일까지 보고서 제출 어려울 것 같음",
    "target_audience": "boss"
  }
  ```
- **Status Code**: `200 OK`
- **Response Body**:
  ```json
  {
    "converted_text": "상사님, 내일 보고서 제출이 어려울 것 같습니다. 양해 부탁드립니다.",
    "target_audience": "boss",
    "original_text": "내일까지 보고서 제출 어려울 것 같음"
  }
  ```
- **Response Headers (주요)**: `access-control-allow-origin: *`, `content-type: application/json`, `server: uvicorn`
- **비고**: Upstage Solar-Pro4(`solar-pro4`) 호출 및 CORS 헤더 정상 응답 확인
- **스크린샷**: `convert_200_boss_result-2026-12-28T06-44-35-044Z.png`

---

### TC-03. `POST /api/convert` — 잘못된 `target_audience` 검증
- **Request URL**: `http://localhost:8000/api/convert`
- **Request Body**:
  ```json
  {
    "text": "내일까지 보고서 제출 어려울 것 같음",
    "target_audience": "invalid"
  }
  ```
- **Status Code**: `422 Unprocessable Entity`
- **Response Body**:
  ```json
  {
    "detail": [
      {
        "type": "literal_error",
        "loc": ["body", "target_audience"],
        "msg": "Input should be 'boss', 'colleague', 'client' or 'team'",
        "input": "invalid",
        "ctx": {
          "expected": "'boss', 'colleague', 'client' or 'team'"
        }
      }
    ]
  }
  ```
- **스크린샷**: `convert_422_invalid_target-2026-12-28T06-44-49-728Z.png`

---

### TC-04. `POST /api/convert` — 빈 `text` 검증
- **Request URL**: `http://localhost:8000/api/convert`
- **Request Body**:
  ```json
  {
    "text": "",
    "target_audience": "boss"
  }
  ```
- **Status Code**: `422 Unprocessable Entity`
- **Response Body**:
  ```json
  {
    "detail": [
      {
        "type": "string_too_short",
        "loc": ["body", "text"],
        "msg": "String should have at least 1 character",
        "input": "",
        "ctx": {
          "min_length": 1
        }
      }
    ]
  }
  ```
- **스크린샷**: `convert_422_empty_text-2026-12-28T06-45-08-147Z.png`

---

## 3. 결론
- `GET /health` 및 `POST /api/convert`의 정상 응답, Upstage Solar-Pro4 연동, Pydantic 기반 입력 검증(`422`), CORS 헤더(`access-control-allow-origin: *`)가 모두 명세대로 정상 동작함을 확인했습니다.
