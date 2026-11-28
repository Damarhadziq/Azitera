import * as React from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "outline" | "accent" | "ghost";
export type ButtonSize = "md" | "lg";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[#1B4D3E] text-white border border-[#1B4D3E] hover:bg-[#153d31] active:bg-[#113127]",
  secondary:
    "bg-[#F5F6F0] text-[#1B4D3E] border border-[#E5E7EB] hover:bg-[#ebede4]",
  outline:
    "bg-white text-[#1B4D3E] border border-[#1B4D3E] hover:bg-[#F5F6F0]",
  accent:
    "bg-[#C2783B] text-white border border-[#C2783B] hover:bg-[#ab6831]",
  ghost:
    "bg-transparent text-[#1B4D3E] border border-transparent hover:bg-[#F5F6F0]",
};

const sizeStyles: Record<ButtonSize, string> = {
  md: "h-12 px-5 text-base",
  lg: "h-14 px-6 text-lg",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      fullWidth = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E] disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
          variantStyles[variant],
          sizeStyles[size],
          fullWidth && "w-full",
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
