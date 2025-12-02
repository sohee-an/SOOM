import { ChartSpline } from "lucide-react";
import Button from "../../../components/share/Button";
import { useNavigate } from "react-router-dom";

function WeeklyEmotionCard() {
  const navigate = useNavigate();

  const handleWriteNav = () => {
    navigate("write");
  };
  return (
    <div className="bg-white rounded-lg p-4 flex flex-col mb-2 ">
      <div className="flex items-center justify-between mb-2 ">
        <div className="flex gap-2 items-center ">
          <ChartSpline size={15} /> <span>최근 일주일</span>
        </div>
        <Button
          onClick={handleWriteNav}
          className="text-sm bg-[var(--color-text-green)] text-white"
        >
          오늘 기록하기
        </Button>
      </div>
      <div>
        좋았던 날 : <span className="text-green-500">3일</span>
      </div>
      <div className="flex gap-2">
        <span>
          힘들었 날 : <span className="text-gray-500">2일</span>
        </span>
        <span>
          평균 힘듦 : <span className="text-gray-500">4/10</span>
        </span>
      </div>
    </div>
  );
}

export default WeeklyEmotionCard;
