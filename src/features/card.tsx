import { cn } from "../lib/cn";
import { useState } from "react";
import type { HTMLAttributes, ReactNode } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {}

export function Card({ className, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

interface CollapsibleCardProps {
  title: ReactNode;
  subtitle?: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
  className?: string;
}

export function CollapsibleCard({ title, subtitle, children, defaultOpen = false, className }: CollapsibleCardProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className={cn("rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-shadow", className)}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 p-6 text-left"
      >
        <div>
          <h4 className="font-semibold">{title}</h4>
          {subtitle && <span className="text-sm text-gray-500">{subtitle}</span>}
        </div>
        <span className={cn("transition-transform text-gray-400 flex-shrink-0", open && "rotate-180")}>
          ▼
        </span>
      </button>
      {open && <div className="px-6 pb-6 text-gray-600 text-sm">{children}</div>}
    </div>
  );
}