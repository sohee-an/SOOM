import { Heart, CloudRain } from "lucide-react";

import type {
  EmotionJournalEntry,
  NegativeMoment,
  PositiveMoment,
} from "../../../type/journal/emotions";

type TodayEmotionsProps = {
  data: EmotionJournalEntry;
};

type TextEmotionProps =
  | {
      type: "positive";
      data: PositiveMoment;
    }
  | {
      type: "negative";
      data: NegativeMoment;
    };

const TextEmotion = ({ type, data }: TextEmotionProps) => {
  const isPositive = type === "positive";

  return (
    <div className="flex flex-col gap-1">
      <div className="flex gap-2 items-center font-semibold">
        {isPositive ? (
          <Heart size={15} className="text-[var(--color-text-green)]" />
        ) : (
          <CloudRain size={15} className="text-gray-500" />
        )}
        <span
          className={
            isPositive ? "text-[var(--color-text-green)]" : "text-gray-500"
          }
        >
          {isPositive ? "좋았던 순간" : "힘들었던 순간"}
        </span>
        {!isPositive && (
          <span className="py-1 px-2 text-white text-sm bg-gray-400 rounded-2xl">
            힘들었던 정도 {data.score}
          </span>
        )}
      </div>

      <div className="text-gray-500 ">{data.text}</div>
    </div>
  );
};

function TodayEmotions({ data }: TodayEmotionsProps) {
  return (
    <div className="rounded-lg bg-white  p-4 flex flex-col gap-4">
      <div className="font-semibold">{data.date}</div>

      {/* 좋았던 순간 */}

      {data.positive?.image && (
        <img src={data.positive.image} className="rounded-lg" />
      )}

      {data.positive && <TextEmotion type="positive" data={data.positive} />}

      {data.negative && <TextEmotion type="negative" data={data.negative} />}
    </div>
  );
}

export default TodayEmotions;
