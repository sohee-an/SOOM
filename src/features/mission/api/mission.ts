import { supabase } from "../../../lib/supbaseClient";

export type TodayMission = {
  journal_id: number;
  day_local: string;
  reroll_count: number;
  status: string; // 'candidate' | 'confirmed' | ... 이런 식으로 좁혀도 됨
  mission_id: string;
  mission_code: string;
  title: string;
  description: string | null;
  category_id: number;
  category_key: string;
  category_name: string;
  level: number;
  duration_sec: number;
};

export const missionApi = {
  // 홈 진입/새로고침 시: 오늘 후보/확정 미션 가져오기
  async getTodayMission(userId: string): Promise<TodayMission | null> {
    const today = new Date().toISOString().slice(0, 10);
    const { data, error } = await supabase.rpc(
      "get_or_create_today_candidate_mission", // 함수 이름 변경
      {
        p_user_id: userId,
        p_day_local: today,
      }
    );
    console.log("data22", data);

    if (error) {
      console.error("getTodayMission error:", error.message);
      throw error;
    }

    const row = (data ?? [])[0] as TodayMission | undefined;
    return row ?? null;
  },

  // 🔁 리롤: 오늘 후보 미션만 바꾸는 함수 (이미 있다고 가정)
  async rerollTodayMission(userId: string): Promise<TodayMission | null> {
    const { data, error } = await supabase.rpc("reroll_today_mission", {
      p_user_id: userId,
    });

    if (error) {
      console.error("rerollTodayMission error:", error.message);
      throw error;
    }

    const row = (data ?? [])[0] as TodayMission | undefined;
    return row ?? null;
  },

  // ✅ 확정: "오늘 이 미션 할래요" 눌렀을 때
  async confirmTodayMission(userId: string): Promise<void> {
    const { error } = await supabase.rpc("confirm_today_mission", {
      p_user_id: userId,
    });

    if (error) {
      console.error("confirmTodayMission error:", error.message);
      throw error;
    }
  },
};
