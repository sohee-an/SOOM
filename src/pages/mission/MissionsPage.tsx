import { Footprints } from "lucide-react";

function MissionsPage() {
  return (
    <div>
      <div className="flex gap-2 items-center justify-center">
        <h1 className="mb-4">내가 한 걸음들</h1> <Footprints color="#c2e5be" />
      </div>

      <div className="flex flex-col gap-2">
        <div className="p-4 bg-[var(--color-button-green)] rounded-lg text-white">
          <div>날짜: 2025-12-02 화요일</div>
          <div>오늘의 걸음: 바람을 1분동안 느껴보기</div>
          <div>하면서 느낀 것들 : 바람을 맞아보니 생각보다 좋네 </div>
        </div>

        <div className="p-4 bg-[var(--color-button-green)] rounded-lg text-white">
          <div>날짜: 2025-12-02 화요일</div>
          <div>오늘의 걸음: 바람을 1분동안 느껴보기</div>
          <div>하면서 느낀 것들 : 바람을 맞아보니 생각보다 좋네 </div>
        </div>
        <div className="p-4 bg-[var(--color-button-green)] rounded-lg text-white">
          <div>날짜: 2025-12-02 화요일</div>
          <div>오늘의 걸음: 감정 한마디 </div>
          <div>오늘은 아침 커피맛이 너무 좋았다. </div>
        </div>
      </div>
    </div>
  );
}

export default MissionsPage;
