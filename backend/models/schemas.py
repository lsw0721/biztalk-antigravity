from typing import Literal

from pydantic import BaseModel, Field

TargetAudience = Literal["boss", "colleague", "client", "team"]


class ConvertRequest(BaseModel):
    text: str = Field(..., min_length=1, description="변환할 원문 메시지")
    target_audience: TargetAudience = Field(..., description="수신 대상 코드")


class ConvertResponse(BaseModel):
    converted_text: str
    target_audience: TargetAudience
    original_text: str
