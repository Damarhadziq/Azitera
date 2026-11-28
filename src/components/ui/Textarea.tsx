import * as React from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  error?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, helperText, error, id, rows = 4, ...props }, ref) => {
    const textareaId = id || React.useId();

    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label
            htmlFor={textareaId}
            className="text-sm font-medium text-[#231F1C]"
          >
            {label}
          </label>
        )}
        <textarea
          id={textareaId}
          ref={ref}
          rows={rows}
          className={cn(
            "min-h-12 w-full rounded-xl border border-[#E6DDD3] bg-[#FFFFFF] p-4 text-base text-[#231F1C] placeholder:text-[#6B625B] transition-colors focus:border-[#8C6D4F] focus:outline-none focus:ring-2 focus:ring-[#8C6D4F]/20 disabled:bg-[#F2ECE4] disabled:cursor-not-allowed",
            error &&
              "border-[#A83232] focus:border-[#A83232] focus:ring-[#A83232]/20",
            className
          )}
          {...props}
        />
        {helperText && !error && (
          <span className="text-sm text-[#6B625B]">{helperText}</span>
        )}
        {error && (
          <span className="text-sm font-medium text-[#A83232]">{error}</span>
        )}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";
