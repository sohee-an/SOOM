import { Sun, Camera, CloudRainWind, CircleQuestionMark } from "lucide-react";
import Button from "../../components/share/Button";
import type { EmotionScore } from "../../type/journal/emotions";
import { useState } from "react";
import HelpModal from "../../components/modal/HelpModal";
import NegativeHelpModal from "../../components/modal/NegativeHelpModal";

type WriteProps = {
  onClickModal: (state: string) => void;
};

function PositiveWrite({ onClickModal }: WriteProps) {
  return (
    <div className="rounded-lg p-4 bg-[var(--color-green-light)] flex flex-col gap-2">
      <div className="flex justify-between">
        <div className="flex gap-2 items-center">
          <Sun color="white" /> <h2>오늘 좋았던 순간</h2>
        </div>
        <CircleQuestionMark
          onClick={() => onClickModal("positive")}
          size={18}
          color="#927abd"
          className="cursor-pointer"
        />
      </div>

      <div className="bg-white rounded-lg p-3 h-40 flex items-center justify-center border border-dashed border-gray-300">
        <div className="flex flex-col gap-1 items-center">
          <Camera />
          <span>사진을 추가해보세요</span>
          <span className="text-sm text-gray-500">
            아름다운 순간을 담아보세요
          </span>
        </div>
      </div>

      <textarea
        className="bg-white p-3 rounded-lg text-sm h-20"
        placeholder="오늘 어떤 순간이 좋았나요? 자유롭게 적어보세요..."
      />
    </div>
  );
}

const scores: EmotionScore[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function NegativeWrite({ onClickModal }: WriteProps) {
  const [selected, setSelected] = useState<EmotionScore | null>(null);

  return (
    <div className="rounded-lg p-4 bg-gray-300 flex flex-col gap-4">
      <div className="flex justify-between">
        <div className="flex gap-2 items-center">
          <CloudRainWind color="gray" /> <h2>오늘 힘들었던 순간</h2>
        </div>
        <CircleQuestionMark
          onClick={() => onClickModal("negative")}
          size={18}
          color="#927abd"
          className="cursor-pointer"
        />
      </div>

      <textarea
        className="bg-white p-2 rounded-lg text-sm h-20"
        placeholder="오늘 어떤 순간이 힘들었나요? 자유롭게 적어보세요..."
      />

      <div className="flex flex-col gap-2">
        <span className="text-sm">힘든 정도는 어느 정도였나요?</span>

        <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
          {scores.map((score) => (
            <Button
              key={score}
              onClick={() => setSelected(score)}
              className={
                "h-9 rounded-xl text-sm " +
                (selected === score
                  ? "bg-gray-400 text-white shadow-md"
                  : "bg-white text-gray-700")
              }
            >
              {score}
            </Button>
          ))}
        </div>

        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>괜찮았어요</span>
          <span>많이 힘들었어요</span>
        </div>
      </div>
    </div>
  );
}

function JounalEmotionsWrite() {
  const [isHelpModal, setHelpIsModal] = useState(false);
  const [isNegativeHelpModal, setNegativeHelpIsModal] = useState(false);

  const handleHelpModal = (state: string) => {
    if (state === "positive") {
      setHelpIsModal((prev) => !prev);
    } else {
      setNegativeHelpIsModal((prev) => !prev);
    }
  };
  return (
    <div className="flex flex-col gap-2">
      <PositiveWrite onClickModal={handleHelpModal} />
      <NegativeWrite onClickModal={handleHelpModal} />
      <Button className="mt-4 bg-[var(--color-button-green)] text-white">
        기록했어요
      </Button>
      {isHelpModal && (
        <HelpModal open={isHelpModal} onClose={() => setHelpIsModal(false)} />
      )}
      {isNegativeHelpModal && (
        <NegativeHelpModal
          open={isNegativeHelpModal}
          onClose={() => setNegativeHelpIsModal(false)}
        />
      )}
    </div>
  );
}

export default JounalEmotionsWrite;
