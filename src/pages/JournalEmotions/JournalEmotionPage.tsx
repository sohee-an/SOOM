import { useState } from "react";
import TodayEmotions from "./components/TodayEmotions";
import WeeklyEmotionCard from "./components/WeeklyEmotionCard";
export const emotionJournalDummy = [
  {
    id: 1,
    date: "2025-02-14",
    positive: {
      text: "햇살이 따뜻해서 작은 산책이 너무 좋았어요.",
      image: "https://vrthumb.imagetoday.co.kr/2016/11/09/tip249t002308.jpg",
    },
    negative: {
      text: "아침에 너무 일찍 깨서 잠이 부족했어요.",
      score: 3,
    },
  },
  {
    id: 2,
    date: "2025-02-13",
    positive: {
      text: "커피향이 좋아서 기분이 확 밝아졌어요.",
      image: null,
    },
    negative: null,
  },
  {
    id: 3,
    date: "2025-02-12",
    positive: null,
    negative: {
      text: "업무가 몰려서 마음이 무거웠어요.",
      score: 7,
    },
  },
  {
    id: 4,
    date: "2025-02-11",
    positive: {
      text: "좋아하는 음악과 함께 쉬니까 마음이 편안했어요.",
      image: "https://vrthumb.imagetoday.co.kr/2016/11/09/tip249t002308.jpg",
    },
    negative: null,
  },
  {
    id: 5,
    date: "2025-02-10",
    positive: {
      text: "점심시간에 산책하며 기분이 정리됐어요.",
      image: "https://vrthumb.imagetoday.co.kr/2016/11/09/tip249t002308.jpg",
    },
    negative: {
      text: "오전 일정이 예상보다 너무 많아서 조금 벅찼어요.",
      score: 5,
    },
  },
  {
    id: 6,
    date: "2025-02-09",
    positive: {
      text: "친구랑 짧게 통화했는데 그게 큰 위로가 되었어요.",
      image: "https://vrthumb.imagetoday.co.kr/2016/11/09/tip249t002308.jpg",
    },
    negative: {
      text: "몸이 무거워서 컨디션이 살짝 안 좋았어요.",
      score: 4,
    },
  },
];

type TabButtonProps = {
  handleTab: (tab: number) => void;
  tab: number;
  tabState: boolean;
  text: string;
};

const TabButton = ({ handleTab, tab, tabState, text }: TabButtonProps) => {
  return (
    <button
      onClick={() => handleTab(tab)}
      className={`rounded-2xl min-w-12 px-3 py-[2px] text-sm 
      ${
        tabState
          ? "bg-[var(--color-primary)] text-white shadow-md"
          : "bg-white text-[var(--color-primary)] border border-[var(--color-primary)]"
      }
    `}
    >
      {text}
    </button>
  );
};
function JounalEmotions() {
  const [tabState, setTabState] = useState(0);

  const handleTab = (tab: number) => {
    setTabState(tab);
  };
  return (
    <div className="flex flex-col gap-4 ">
      <WeeklyEmotionCard />
      <div className="flex h-8 gap-2">
        <TabButton
          text="전체"
          tab={0}
          handleTab={handleTab}
          tabState={tabState === 0}
        />
        <TabButton
          text="좋았던 순간"
          tab={1}
          handleTab={handleTab}
          tabState={tabState === 1}
        />
        <TabButton
          text="힘들었던 순간"
          handleTab={handleTab}
          tab={2}
          tabState={tabState === 2}
        />
      </div>

      {emotionJournalDummy.map((data) => {
        return <TodayEmotions id={data.id} data={data} />;
      })}
    </div>
  );
}

export default JounalEmotions;
