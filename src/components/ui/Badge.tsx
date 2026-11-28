import * as React from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant = "neutral" | "pending" | "confirmed" | "cancelled";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const badgeVariants: Record<BadgeVariant, string> = {
  neutral: "bg-[#F2ECE4] text-[#231F1C] border-[#E6DDD3]",
  pending: "bg-[#FDF3E7] text-[#9A581B] border-[#F3D7B6]",
  confirmed: "bg-[#EAF4EC] text-[#2E6F40] border-[#C5E1CD]",
  cancelled: "bg-[#FBEAEA] text-[#A83232] border-[#F2C6C6]",
};

export function Badge({
  className,
  variant = "neutral",
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium",
        badgeVariants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
