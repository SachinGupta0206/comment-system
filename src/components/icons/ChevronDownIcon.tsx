import React from "react";

interface IconProps {
  className?: string;
  size?: number;
}

export const ChevronDownIcon: React.FC<IconProps> = ({
  className = "w-4 h-4",
  size,
}) => {
  const sizeProps = size ? { width: size, height: size } : {};

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...sizeProps}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
};
