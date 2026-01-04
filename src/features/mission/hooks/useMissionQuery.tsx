import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { missionApi, type TodayMission } from "../api/mission";
import { useAuthStore } from "../../../store/useAuthStore";

export function useTodayMissionQuery() {
  const user = useAuthStore((s) => s.user);
  const queryClient = useQueryClient();

  /**
   *  오늘 미션(후보 or 확정) 가져오기
   *  */
  const query = useQuery<TodayMission | null>({
    queryKey: ["today-mission", user?.id],
    enabled: !!user?.id,
    queryFn: async () => {
      if (!user?.id) return null;
      return missionApi.getTodayMission(user.id);
    },
    staleTime: Infinity,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    refetchOnMount: false,
  });

  //  리롤 mutation 아예 새로운 미션 가지고오기
  const rerollMutation = useMutation({
    mutationFn: async () => {
      if (!user?.id) throw new Error("No user");
      return missionApi.rerollTodayMission(user.id);
    },
    onSuccess: (data) => {
      // 방법 1) invalidate 해서 서버에서 다시 읽기
      queryClient.invalidateQueries({
        queryKey: ["today-mission", user?.id],
      });

      // 방법 2) 리턴값으로 바로 캐시 업데이트도 가능
      // if (data) {
      //   queryClient.setQueryData<TodayMission | null>(
      //     ["today-mission", user?.id],
      //     data
      //   );
      // }
    },
  });

  // ✅ 확정 mutation
  const confirmMutation = useMutation({
    mutationFn: async () => {
      if (!user?.id) throw new Error("No user");
      await missionApi.confirmTodayMission(user.id);
    },
    onSuccess: () => {
      // 확정 후에는 status가 'confirmed'로 바뀌어야 하니까
      // 다시 오늘 미션 쿼리를 새로 읽어오게 하거나
      queryClient.invalidateQueries({
        queryKey: ["today-mission", user?.id],
      });

      // 또는 로컬 캐시만 수정해도 됨 (조금 더 빠름)
      // queryClient.setQueryData<TodayMission | null>(
      //   ["today-mission", user?.id],
      //   (prev) => (prev ? { ...prev, status: "confirmed" } : prev)
      // );
    },
  });

  return {
    ...query,
    reroll: rerollMutation.mutate,
    rerollPending: rerollMutation.isPending,
    confirm: confirmMutation.mutate,
    confirmPending: confirmMutation.isPending,
  };
}
