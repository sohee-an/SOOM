import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "../../store/useAuthStore";

export default function ProtectedLayout() {
  const user = useAuthStore((s) => s.user);
  const loading = useAuthStore((s) => s.loading);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-sm text-gray-500">
        잠시만 기다려주세요...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  // 여기 안에 자식 라우트들이 렌더링됨
  return <Outlet />;
}
