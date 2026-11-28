import * as React from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
export type ButtonSize = "md" | "lg";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  isLoading?: boolean;
  withArrow?: boolean;
  icon?: React.ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[#8C6D4F] text-[#FFFFFF] border border-[#8C6D4F] hover:bg-[#73573D] hover:border-[#73573D] active:bg-[#5f4731]",
  secondary:
    "bg-[#F2ECE4] text-[#231F1C] border border-[#E6DDD3] hover:bg-[#e7dfd4] active:bg-[#ddd3c5]",
  outline:
    "bg-transparent text-[#231F1C] border border-[#E6DDD3] hover:bg-[#F2ECE4] active:bg-[#e7dfd4]",
  ghost:
    "bg-transparent text-[#231F1C] border border-transparent hover:bg-[#F2ECE4]",
};

const sizeStyles: Record<ButtonSize, string> = {
  md: "h-12 px-6 text-base",
  lg: "h-14 px-7 text-lg",
};

const arrowCircleStyles: Record<ButtonVariant, string> = {
  primary: "bg-[#FFFFFF]/20 text-[#FFFFFF]",
  secondary: "bg-[#8C6D4F] text-[#FFFFFF]",
  outline: "bg-[#8C6D4F] text-[#FFFFFF]",
  ghost: "bg-[#F2ECE4] text-[#231F1C]",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      fullWidth = false,
      isLoading = false,
      withArrow = false,
      icon,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          "inline-flex items-center justify-center gap-2.5 rounded-full font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6D4F] disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
          variantStyles[variant],
          sizeStyles[size],
          withArrow && "pr-2.5",
          fullWidth && "w-full",
          className
        )}
        {...props}
      >
        {isLoading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin shrink-0" />
            <span>{children}</span>
          </>
        ) : (
          <>
            {icon && <span className="shrink-0">{icon}</span>}
            <span>{children}</span>
            {withArrow && (
              <span
                className={cn(
                  "ml-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors",
                  arrowCircleStyles[variant]
                )}
              >
                <ArrowRight className="w-4 h-4" />
              </span>
            )}
          </>
        )}
      </button>
    );
  }
);

Button.displayName = "Button";
