import { NavLink } from "react-router-dom";
import { Home, Grid3X3, User } from "lucide-react";
import clsx from "clsx";

function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 border-t border-gray-200 bg-white/90 backdrop-blur-sm">
      <div className="mx-auto max-w-md flex justify-around py-2">
        <NavItem to="/" label="홈" icon={<Home size={20} />} />
        <NavItem to="/journal" label="기록" icon={<Grid3X3 size={20} />} />
        <NavItem to="/me" label="마이페이지" icon={<User size={20} />} />
      </div>
    </nav>
  );
}

type NavItemProps = {
  to: string;
  label: string;
  icon: React.ReactNode;
};

function NavItem({ to, label, icon }: NavItemProps) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        clsx(
          "flex flex-col items-center gap-1 text-xs",
          "text-gray-400",
          isActive && "text-[var(--color-text-primary)]"
        )
      }
    >
      {icon}
      <span>{label}</span>
    </NavLink>
  );
}

export default BottomNav;
