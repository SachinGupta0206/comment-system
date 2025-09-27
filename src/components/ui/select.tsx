import * as React from "react";
import { cn } from "@/lib/utils";

// Simple HTML select component that works with standard HTML
const Select = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement> & {
    onValueChange?: (value: string) => void;
  }
>(({ className, children, onValueChange, ...props }, ref) => {
  return (
    <select
      className={cn(
        "flex h-10 items-center justify-between rounded-md border border-input bg-grey-50 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#3c83f6] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1 w-full focus:border-[#3c83f6] transition-colors",
        className
      )}
      ref={ref}
      onChange={(e) => onValueChange?.(e.target.value)}
      {...props}
    >
      {children}
    </select>
  );
});
Select.displayName = "Select";

// For compatibility with the existing API, but these won't be used in the simple select
const SelectTrigger = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => <div className={className}>{children}</div>;

const SelectValue = ({ placeholder }: { placeholder?: string }) => (
  <span>{placeholder}</span>
);

const SelectContent = ({ children }: { children: React.ReactNode }) => (
  <>{children}</>
);

const SelectItem = ({
  children,
  value,
  ...props
}: {
  children: React.ReactNode;
  value: string;
  key?: React.Key;
}) => (
  <option value={value} {...props}>
    {children}
  </option>
);

export { Select, SelectTrigger, SelectValue, SelectContent, SelectItem };
