"""Vercel 진입점: backend/ 를 import 경로에 추가하고 FastAPI app 을 노출한다."""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent / "backend"))

from main import app  # noqa: E402
