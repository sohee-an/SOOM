import { Check, RefreshCcw } from "lucide-react";
import Button from "../../../components/share/Button";

function Card() {
  return (
    <div
      className="px-4 mb-4 pt-4 pb-3 bg-gradient-to-b 
from-[#F7F2F8] to-[#F0ECE7] rounded-xl shadow-lg"
    >
      <span className="bg-white px-2 py-1 text-xs rounded-xl text-[var(--color-text-primary)] ">
        오늘의 한걸음
      </span>
      <h1 className="my-4 ">밖에 있는 바람을 느껴보세요</h1>
      <div className="text-gray-500 text-sm mb-4">
        창문을 열고 잠시 바람을 느껴보세요. 오늘의 공기가 어떤지 천천히 느껴보는
        것만으로도 마음이 가벼워져요.
      </div>
      <div className="flex gap-2 justify-center items-center w-[100%]">
        <Button className="bg-[var(--color-button-green)]  min-w-[80%] text-white text-sm shadow-lg ">
          <Check size={15} />
          한걸음 달성
        </Button>
        <Button className="bg-white  min-w-[15%]   text-[var(--color-text-primary)] shadow-lg">
          <RefreshCcw size={15} />
        </Button>
      </div>
    </div>
  );
}

export default Card;
