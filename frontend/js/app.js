const API_BASE =
  window.location.protocol === "file:" ? "http://localhost:8000" : window.location.origin;

const targetButtons = document.querySelectorAll(".target-btn");
const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const convertBtn = document.getElementById("convertBtn");
const convertBtnLabel = convertBtn.querySelector(".btn-label");
const copyBtn = document.getElementById("copyBtn");
const statusMessage = document.getElementById("statusMessage");

function setStatus(message, isSuccess = false) {
  statusMessage.textContent = message;
  statusMessage.classList.toggle("success", isSuccess);
}

function setLoading(isLoading) {
  convertBtn.disabled = isLoading;
  convertBtn.classList.toggle("loading", isLoading);
  convertBtnLabel.textContent = isLoading ? "변환 중..." : "변환하기";
}

targetButtons.forEach((button) => {
  button.addEventListener("click", () => {
    targetButtons.forEach((btn) => {
      const isSelected = btn === button;
      btn.classList.toggle("active", isSelected);
      btn.setAttribute("aria-pressed", String(isSelected));
    });
  });
});

async function convertTone() {
  const text = inputText.value.trim();
  const activeButton = document.querySelector(".target-btn.active");
  const targetAudience = activeButton?.dataset.target;

  if (!text) {
    setStatus("변환할 내용을 입력해주세요.");
    inputText.focus();
    return;
  }

  if (!targetAudience) {
    setStatus("수신 대상을 선택해주세요.");
    return;
  }

  setStatus("");
  setLoading(true);
  copyBtn.disabled = true;

  try {
    const response = await fetch(`${API_BASE}/api/convert`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, target_audience: targetAudience }),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.detail || "변환 요청 처리에 실패했습니다.");
    }

    outputText.value = data.converted_text;
    copyBtn.disabled = !data.converted_text;
  } catch (error) {
    setStatus(error.message || "변환 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.");
  } finally {
    setLoading(false);
  }
}

async function copyResult() {
  const text = outputText.value;
  if (!text) {
    return;
  }

  try {
    await navigator.clipboard.writeText(text);
    const originalLabel = copyBtn.textContent;
    copyBtn.textContent = "복사 완료";
    setStatus("클립보드에 복사되었습니다.", true);
    setTimeout(() => {
      copyBtn.textContent = originalLabel;
    }, 1500);
  } catch {
    setStatus("클립보드 복사에 실패했습니다. 직접 선택해 복사해주세요.");
  }
}

convertBtn.addEventListener("click", convertTone);
copyBtn.addEventListener("click", copyResult);
