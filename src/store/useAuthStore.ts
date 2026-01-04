import { create } from "zustand";
import { supabase } from "../lib/supbaseClient";
import type { User } from "@supabase/supabase-js";

type AuthState = {
  user: User | null;
  loading: boolean;
  // 내부용
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  // 외부에서 쓰는 액션
  initAuth: () => void;
  signOut: () => Promise<void>;
};

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  loading: true,
  setUser: (user) => set({ user }),
  setLoading: (loading) => set({ loading }),

  // 앱 시작 시 한 번만 호출해서 Supabase session 복구 + 리스너 등록
  initAuth: () => {
    const { setUser, setLoading } = get();

    // 초깃값 불러오기
    supabase.auth
      .getUser()
      .then(({ data, error }) => {
        if (!error) {
          setUser(data.user ?? null);
        }
      })
      .finally(() => {
        setLoading(false);
      });

    // 로그인/로그아웃 상태 변화 감지
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    // 필요하면 나중에 subscription을 밖에서 관리 가능
  },

  signOut: async () => {
    await supabase.auth.signOut();
    set({ user: null });
  },
}));
