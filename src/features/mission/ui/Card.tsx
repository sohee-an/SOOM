import { Check, RefreshCcw } from "lucide-react";
import Button from "../../../components/share/Button";
import { useTodayMissionQuery } from "../hooks/useMissionQuery";

function Card() {
  const { data, reroll, isLoading, rerollPending, confirm, confirmPending } =
    useTodayMissionQuery();

  console.log("data", data);

  if (isLoading || !data) {
    return (
      <div className="bg-white rounded-2xl h-40 mb-4 items-center  flex justify-center p-4 shadow-sm text-xs text-gray-500">
        오늘의 미션을 고르는 중이에요...
      </div>
    );
  }

  const isPending = data.status === "pending";

  const handleRefresh = () => {
    reroll();
  };

  return (
    <div
      className="px-4 mb-4 pt-4 pb-3 bg-gradient-to-b 
from-[#F7F2F8] to-[#F0ECE7] rounded-xl shadow-lg"
    >
      <span className="bg-white px-2 py-1 text-xs rounded-xl text-[var(--color-text-primary)] ">
        오늘의 한걸음
      </span>
      <h1 className="my-4 ">{data?.title}</h1>
      <div className="text-gray-500 text-sm mb-4">{data?.description}</div>
      {isPending ? (
        <div className="flex gap-2 justify-center items-center w-[100%]">
          <Button className="bg-[var(--color-button-green)]  min-w-[80%] text-white text-sm shadow-lg ">
            이 한걸음을 선택할래요
          </Button>
          <Button
            onClick={handleRefresh}
            className="bg-white  min-w-[15%]   text-[var(--color-text-primary)] shadow-lg"
          >
            <RefreshCcw size={15} />
          </Button>
        </div>
      ) : (
        <div>
          <Button className="bg-[var(--color-button-green)]  text-white text-sm shadow-lg ">
            <Check size={15} />
            한걸음 달성
          </Button>
        </div>
      )}
    </div>
  );
}

export default Card;
