from pathlib import Path

from dotenv import load_dotenv
from langchain_core.messages import HumanMessage, SystemMessage
from langchain_upstage import ChatUpstage

from prompts.templates import PROMPTS

ENV_PATH = Path(__file__).resolve().parents[2] / ".env"
load_dotenv(ENV_PATH)

MODEL_NAME = "solar-pro4"


def convert_tone(text: str, target_audience: str) -> str:
    system_prompt = PROMPTS[target_audience]
    chat = ChatUpstage(model=MODEL_NAME)
    response = chat.invoke(
        [
            SystemMessage(content=system_prompt),
            HumanMessage(content=text),
        ]
    )
    return str(response.content).strip()
