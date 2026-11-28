import * as React from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant = "default" | "primary" | "pending" | "outline";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const badgeVariants: Record<BadgeVariant, string> = {
  default: "bg-[#F5F6F0] text-[#1B4D3E] border-[#E5E7EB]",
  primary: "bg-[#1B4D3E] text-white border-[#1B4D3E]",
  pending: "bg-[#C2783B]/15 text-[#C2783B] border-[#C2783B]/40",
  outline: "bg-white text-[#6B7280] border-[#E5E7EB]",
};

export function Badge({
  className,
  variant = "default",
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-3 py-1 text-sm font-semibold",
        badgeVariants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
