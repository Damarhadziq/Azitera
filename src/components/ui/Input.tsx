import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, helperText, error, id, ...props }, ref) => {
    const inputId = id || React.useId();

    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="text-base font-semibold text-[#111827]"
          >
            {label}
          </label>
        )}
        <input
          id={inputId}
          ref={ref}
          className={cn(
            "h-12 w-full rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] px-4 text-base text-[#111827] placeholder:text-[#6B7280] focus:border-[#1B4D3E] focus:outline-none focus:ring-2 focus:ring-[#1B4D3E]/20 disabled:bg-[#F5F6F0] disabled:cursor-not-allowed",
            error && "border-[#C2783B] focus:border-[#C2783B] focus:ring-[#C2783B]/20",
            className
          )}
          {...props}
        />
        {helperText && !error && (
          <span className="text-sm text-[#6B7280]">{helperText}</span>
        )}
        {error && (
          <span className="text-sm font-medium text-[#C2783B]">{error}</span>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
