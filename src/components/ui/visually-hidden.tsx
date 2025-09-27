import * as React from "react";

interface VisuallyHiddenProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
}

export const VisuallyHidden = React.forwardRef<
  HTMLSpanElement,
  VisuallyHiddenProps
>(({ children, ...props }, ref) => {
  return (
    <span
      ref={ref}
      className="sr-only"
      style={{
        position: "absolute",
        border: "0px",
        width: "1px",
        height: "1px",
        padding: "0px",
        margin: "-1px",
        overflow: "hidden",
        clip: "rect(0px, 0px, 0px, 0px)",
        whiteSpace: "nowrap",
        overflowWrap: "normal",
      }}
      {...props}
    >
      {children}
    </span>
  );
});
VisuallyHidden.displayName = "VisuallyHidden";
