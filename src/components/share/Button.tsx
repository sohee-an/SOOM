import type { ComponentProps, ReactNode } from "react";
import { clsx } from "clsx";

type ButtonProps = {
  children: ReactNode;
  icon?: ReactNode;
  onClick?: () => void;
  className?: string;
} & ComponentProps<"button">;
function Button({ children, onClick, className, ...props }: ButtonProps) {
  return (
    <button
      className={clsx(
        "flex justify-center items-center gap-2 p-2 rounded-lg h-11 shadow-lg",
        className
      )}
      {...props}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
export default Button;
