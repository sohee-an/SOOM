type HelpModalProps = {
  open: boolean;
  onClose: () => void;
};

function NegativeHelpModal({ open, onClose }: HelpModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
      onClick={onClose}
    >
      <div
        className="w-[90%] max-w-sm bg-gray-400 rounded-2xl px-4 pb-4 pt-2 shadow-lg 
        max-h-[80vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-end items-center mb-1 text-white">
          <button onClick={onClose} className="text-xs ">
            닫기
          </button>
        </div>
        <div className="bg-white rounded-lg p-3">
          <div className="text-sm text-gray-600 space-y-4 leading-relaxed">
            <h2 className="text-base font-semibold text-gray-800">
              힘들었던 순간을 어떻게 적어야 할지 막막하신가요?
            </h2>

            <p>
              아주 자세하게 쓰지 않아도 괜찮아요. 마음이 무거워졌던 장면을 한두
              줄만 남겨도 지금의 나를 이해하는 데 큰 도움이 돼요.
            </p>

            <div>
              <p className="mb-1 font-medium">예를 들면 이런 순간들이에요:</p>
              <ul className="list-disc list-inside space-y-1 text-[var(--color-button-green)] font-medium">
                <li>일이 잘 풀리지 않아 괜히 답답했던 순간</li>
                <li>누군가의 말이 오래 남아서 계속 신경 쓰였던 순간</li>
                <li>이유 없이 하루 종일 지치고 무기력했던 순간</li>
              </ul>
            </div>

            <p>
              짧아도 괜찮고, 흐릿한 기억이어도 괜찮아요.
              <span className="font-semibold text-gray-700">
                중요한 건 ‘그때의 나’를 부드럽게 돌아보는 것
              </span>
              이에요.
            </p>

            <p>
              아래의 1~10 점수는
              <span className="font-medium text-[var(--color-text-primary)]">
                “오늘은 이 정도로 힘들었구나”
              </span>
              하고 나 스스로에게 알려주는 작은 표시일 뿐이에요.
            </p>

            <p>
              이 숫자는 나를 평가하거나 비교하는 기준이 아니에요. 지금의 감정을
              조금 더 객관적으로 바라보게 해주는 아주 작은 도구일 뿐이에요.
            </p>

            <p className="text-base font-semibold text-[var(--color-text-primary)]">
              이 기록은 누군가에게 보여주기 위한 것이 아니라, 오늘의 나를 더
              부드럽게 돌보기 위한 시간이니까요.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NegativeHelpModal;
