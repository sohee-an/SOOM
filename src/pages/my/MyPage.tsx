import { User, KeyRound, ChevronRight } from "lucide-react";

import type { ReactNode } from "react";
import NotificationSettingsCard from "./NotificationSettingsCard";
import { supabase } from "../../lib/supbaseClient";

type SettingItemProps = {
  icon: ReactNode;
  title: string;
  description?: string;
  onClick?: () => void;
  showArrow?: boolean;
};

function SettingItem({
  icon,
  title,
  description,
  onClick,
  showArrow = true,
}: SettingItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full flex items-center justify-between py-3 px-4 h-15 "
    >
      <div className="flex flex-col">
        <div className="flex items-center gap-3">
          <span className="text-[#AC9CD4]">{icon}</span>

          <span className=" font-medium text-gray-800">{title}</span>
        </div>

        {description && (
          <span className="text-xs text-gray-500 pl-7">{description}</span>
        )}
      </div>

      {showArrow && (
        <ChevronRight size={18} className="text-gray-400 shrink-0" />
      )}
    </button>
  );
}

function MyPage() {
  return (
    <div className="flex flex-col gap-5">
      <div className="bg-white flex flex-col p-4 rounded-2xl gap-2 items-center">
        <h2>민지</h2>
        <div className="text-sm text-gray-400">
          오늘도 한 걸음씩 나아가는 중이예요
        </div>
      </div>
      {/* 개인정보 수정 */}
      <div className="flex flex-col divide-y divide-gray-100 bg-white rounded-2xl">
        <SettingItem
          icon={<User size={18} />}
          title="로그아웃"
          onClick={async () => {
            const { error } = await supabase.auth.signOut();
            if (error) {
              console.error("로그아웃 실패:", error.message);
            } else {
              window.location.href = "/auth";
            }
          }}
        />

        <SettingItem
          icon={<User size={18} />}
          title="닉네임 수정"
          onClick={() => console.log("닉변")}
        />

        <SettingItem
          icon={<KeyRound size={18} />}
          title="비밀번호 변경"
          description="나만 알 수 있도록 안전하게 변경할 수 있어요"
          onClick={() => console.log("비번 변경")}
        />
      </div>
      <NotificationSettingsCard />
    </div>
  );
}

export default MyPage;
