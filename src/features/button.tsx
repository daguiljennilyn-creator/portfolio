import { cn } from "../lib/cn";
import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost";
}

export function Button({ variant = "primary", className, children, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "px-5 py-2.5 rounded-lg font-medium transition-colors",
        variant === "primary" && "bg-indigo-600 text-white hover:bg-indigo-700",
        variant === "outline" && "border border-indigo-600 text-indigo-600 hover:bg-indigo-50",
        variant === "ghost" && "text-gray-600 hover:text-indigo-600",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}