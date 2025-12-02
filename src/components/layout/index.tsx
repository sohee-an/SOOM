import type { ReactNode } from "react";
import Header from "./Header";
import BottomNav from "./BottmNav";

type LayoutProps = {
  children: ReactNode;
};
function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex justify-center bg-[var(--color-bg-soft)]">
      <div className="w-full max-w-md relative flex flex-col min-h-screen">
        <header className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-md z-50 bg-white">
          <Header />
        </header>

        <main className="flex-1 overflow-y-auto pt-[80px] pb-[80px] px-4">
          {children}
        </main>

        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-50">
          <BottomNav />
        </nav>
      </div>
    </div>
  );
}

export default Layout;
