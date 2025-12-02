import { formatDate } from "../../utiles/formatDate";
import { Bell } from "lucide-react";
const comments = [
  { id: 1, text: "꾸준히 이어지고 있어요 " },
  { id: 2, text: "좋은 흐름이예요 " },
  { id: 3, text: "오늘도 오셨네요  " },
  { id: 4, text: "좋은 하루예요 " },
] as const;

const userLocale = navigator.language || "en-US";

const initialMessage =
  comments[Math.floor(Math.random() * comments.length)].text;
function Header() {
  //from-[#D7CAEB] to-[#F6F2E9]
  const today = formatDate(new Date(), userLocale);
  return (
    <header className="px-4 pt-4 pb-3 bg-gradient-to-b  from-[#D7CAEB] to-[#F6F2E9]">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-gray-500">{today}</p>
          <h1 className="text-xl font-semibold">{initialMessage}</h1>
        </div>
        <div className="h-8 w-8 rounded-full bg-[#AC9CD4] text-white flex items-center justify-center text-sm">
          <Bell size={18} />
        </div>
      </div>
    </header>
  );
}

export default Header;
