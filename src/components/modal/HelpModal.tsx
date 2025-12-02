type HelpModalProps = {
  open: boolean;
  onClose: () => void;
};

function HelpModal({ open, onClose }: HelpModalProps) {
  if (!open) return null;

  return (
    // 어두운 배경 (전체 화면)
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 ">
      {/* 실제 모달 박스 */}
      <div
        className="w-[90%] max-w-sm bg-[var(--color-button-green)] rounded-2xl px-4 pb-4 pt-2 shadow-lg 
     max-h-[80vh] overflow-y-auto"
      >
        <div className="flex justify-end items-center  ">
          {/* <h2 className="text-sm font-semibold text-gray-800">도움말</h2> */}
          <button onClick={onClose} className="text-xs text-white mb-1">
            닫기
          </button>
        </div>
        <div className="bg-white rounded-lg p-2">
          <div className="text-sm text-gray-600 space-y-4">
            {/* 제목 */}
            <h2 className="text-base font-semibold text-gray-800">
              무엇을 적어야 할지 망설여지시나요?
            </h2>

            {/* 1단계 - 부담 제거 */}
            <p>
              거창한 일을 쓰지 않아도 괜찮아요. 오늘 하루 중 잠깐이라도 마음이
              가벼워졌던 순간을 떠올려 보세요.
            </p>

            <ul className="list-disc list-inside space-y-1 text-[var(--color-text-green)] font-medium">
              <li>일하다가 잠깐 산책했는데 바람이 기분 좋았던 순간</li>
              <li>오늘 마신 커피 맛이 유난히 좋았던 순간</li>
            </ul>

            <p className="font-semibold text-gray-700">
              이렇게 사소하지만 따뜻했던 장면만 적어도 충분해요.
            </p>

            <p>
              그리고 오늘 했던 미션을 하고 느낀 감정을 기록해도 좋아요. 말로
              표현하기 어렵다면,{" "}
              <span className="font-medium text-[#a58ccd]">
                사진이나 영상만 남겨도 괜찮아요.
              </span>
            </p>

            <img
              className="rounded-lg shadow-sm"
              src="https://img.freepik.com/premium-photo/new-sprouts-sunny-day-garden-summer_661495-1832.jpg"
            />

            <div className="text-black font-medium">
              키우는 식물이 드디어 새싹이!!
            </div>

            {/* 3단계 - 핵심 메시지 강조 */}
            <p className="text-base font-semibold text-[var(--color-text-green)]">
              기록은 평가가 아니라,
              <br />
              오늘의 나를 부드럽게 돌보는 시간이니까요.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HelpModal;
