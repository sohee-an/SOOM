import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../lib/supbaseClient";

function AuthPage() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [oauthLoading, setOauthLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const navigate = useNavigate();

  const toggleMode = () => {
    setErrorMsg(null);
    setMode((prev) => (prev === "login" ? "signup" : "login"));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    try {
      if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
        });
        if (error) throw error;
      }
      navigate("/", { replace: true });
    } catch (err: any) {
      setErrorMsg(err.message ?? "문제가 발생했어요. 다시 시도해 주세요.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setOauthLoading(true);
      await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: window.location.origin,
        },
      });
      // redirect 후 onAuthStateChange + initAuth로 user 셋팅됨
    } finally {
      setOauthLoading(false);
    }
  };

  // const handleKakaoLogin = async () => {};

  return (
    <div className="min-h-screen  px-4 py-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-md p-6 space-y-4">
        <h1 className="text-lg font-semibold text-gray-900 mb-2">
          {mode === "login" ? "다시 오셨군요 👋" : "처음 오셨나요? 🌿"}
        </h1>
        <p className="text-xs text-gray-500 mb-4">
          하루 한 걸음씩, 가볍게 시작해봐요.
        </p>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="space-y-1">
            <label className="text-xs text-gray-600">이메일</label>
            <input
              type="email"
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs text-gray-600">비밀번호</label>
            <input
              type="password"
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent"
              placeholder="8자 이상 입력해 주세요"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {errorMsg && (
            <div className="text-xs text-red-500 bg-red-50 rounded-lg px-3 py-2">
              {errorMsg}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 w-full h-10 rounded-xl bg-[var(--color-button-green)] text-white text-sm font-medium shadow-sm disabled:opacity-60"
          >
            {loading
              ? "처리 중..."
              : mode === "login"
              ? "로그인하기"
              : "가입하고 시작하기"}
          </button>
        </form>

        <div className="flex items-center gap-2 py-2">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-[11px] text-gray-400">또는</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={oauthLoading}
          className="w-full h-10 rounded-xl border border-gray-200 bg-white text-sm text-gray-700 flex items-center justify-center gap-2 disabled:opacity-60"
        >
          <span className="text-xs">Google 계정으로 계속하기</span>
        </button>

        {/* <button
          type="button"
          onClick={handleKakaoLogin}
          disabled={oauthLoading}
          className="w-full h-10 rounded-xl border border-gray-200 bg-white text-sm text-gray-700 flex items-center justify-center gap-2 disabled:opacity-60"
        >
          <span className="text-xs">카카오 계정으로 계속하기</span>
        </button> */}

        <div className="text-[11px] text-gray-500 text-center pt-2">
          {mode === "login" ? (
            <>
              아직 계정이 없으신가요?{" "}
              <button
                type="button"
                onClick={toggleMode}
                className="text-[var(--color-primary)] font-medium"
              >
                가볍게 가입하기
              </button>
            </>
          ) : (
            <>
              이미 계정이 있으신가요?{" "}
              <button
                type="button"
                onClick={toggleMode}
                className="text-[var(--color-primary)] font-medium"
              >
                로그인하기
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default AuthPage;
