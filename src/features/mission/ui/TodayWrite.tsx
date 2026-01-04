import { SquarePen } from "lucide-react";
import Button from "../../../components/share/Button";
function TodayWriteCard() {
  return (
    <div className="rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.10)] p-4 flex flex-col gap-4">
      <div className=" flex gap-2 items-center justify-start">
        <span className="bg-[#c4e0c9] w-8 h-8 flex items-center justify-center rounded-full">
          <SquarePen size={18} color="white" />
        </span>

        <span>오늘의 감정 한마디</span>
      </div>

      <form>
        <textarea
          className="min-w-[100%] bg-gray-200  min-h-28 rounded-xl p-4 text-sm text-gray-600 focus:border-[#b8d5c0] 
    focus:ring-0 
    outline-none"
          placeholder="오늘은 쉬어가도 좋아요. 지금 느끼는 마음만 적어도 충분해요"
        ></textarea>
        <Button
          className="bg-[var(--color-button-green)] text-sm text-white min-w-[40%] h-10"
          type="submit"
        >
          기록했어요
        </Button>
      </form>
    </div>
  );
}

export default TodayWriteCard;
