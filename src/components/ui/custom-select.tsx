"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { ChevronDownIcon, CheckIcon } from "@/components/icons";

interface Option {
  value: string;
  label: string | React.ReactNode;
  name?: string;
  email?: string;
}

interface CustomSelectProps {
  options: Option[];
  value: string;
  onValueChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  showAvatars?: boolean;
}

export const CustomSelect: React.FC<CustomSelectProps> = ({
  options,
  value,
  onValueChange,
  placeholder = "Select an option...",
  className,
  showAvatars = false,
}) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [highlightedIndex, setHighlightedIndex] = React.useState(-1);
  const selectRef = React.useRef<HTMLDivElement>(null);
  const buttonRef = React.useRef<HTMLButtonElement>(null);
  const [shouldShowFocusRing, setShouldShowFocusRing] = React.useState(false);

  const selectedOption = options.find((option) => option.value === value);

  // Avatar utility functions
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const getAvatarColor = () => {
    // Always return the same color for all avatars
    return "bg-[#1d2839]";
  };

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        selectRef.current &&
        !selectRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (!isOpen) {
      if (
        event.key === "Enter" ||
        event.key === " " ||
        event.key === "ArrowDown"
      ) {
        event.preventDefault();
        setIsOpen(true);
        setHighlightedIndex(0);
      }
      return;
    }

    switch (event.key) {
      case "Escape":
        setIsOpen(false);
        break;
      case "ArrowDown":
        event.preventDefault();
        setHighlightedIndex((prev) =>
          prev < options.length - 1 ? prev + 1 : prev
        );
        break;
      case "ArrowUp":
        event.preventDefault();
        setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : prev));
        break;
      case "Enter":
        event.preventDefault();
        if (highlightedIndex >= 0) {
          onValueChange(options[highlightedIndex].value);
          setIsOpen(false);
          // Blur the button to remove focus ring
          setTimeout(() => {
            buttonRef.current?.blur();
          }, 0);
        }
        break;
    }
  };

  return (
    <div ref={selectRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => {
          setIsOpen(!isOpen);
          setShouldShowFocusRing(false);
        }}
        onKeyDown={handleKeyDown}
        className={cn(
          "flex h-10 items-center justify-between rounded-md border border-gray-200 bg-gray-50 px-3 py-2 text-sm w-full",
          shouldShowFocusRing &&
            "focus:outline-none focus:ring-2 focus:ring-[#3c83f6] focus:ring-offset-2 transition-colors",
          className
        )}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-2">
          {showAvatars &&
            selectedOption &&
            selectedOption.name &&
            selectedOption.email && (
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-white font-semibold text-xs  ${getAvatarColor()}`}
              >
                {getInitials(selectedOption.name)}
              </div>
            )}
          <span className={selectedOption ? "text-gray-900" : "text-gray-600"}>
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </div>
        <ChevronDownIcon className="h-4 w-4 text-gray-400" />
      </button>

      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg">
          {options.map((option, index) => (
            <div
              key={option.value}
              onClick={() => {
                onValueChange(option.value);
                setIsOpen(false);
                setShouldShowFocusRing(true); // Enable ring
                setTimeout(() => {
                  buttonRef.current?.focus(); // Focus after selection
                }, 0);
              }}
              onMouseEnter={() => setHighlightedIndex(index)}
              className={cn(
                "flex items-center px-3 py-2 text-sm cursor-pointer",
                value === option.value
                  ? "bg-slate-800 text-white"
                  : "text-gray-700 hover:bg-gray-50",
                highlightedIndex === index &&
                  value !== option.value &&
                  "bg-gray-50"
              )}
              role="option"
              aria-selected={value === option.value}
            >
              <div className="flex items-center w-full">
                <div className="w-4 h-4 mr-2 flex items-center justify-center">
                  {value === option.value && (
                    <CheckIcon className="h-4 w-4 text-white" />
                  )}
                </div>
                {showAvatars && option.name && option.email && (
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-white font-semibold text-xs mr-2 ${getAvatarColor()}`}
                  >
                    {getInitials(option.name)}
                  </div>
                )}
                <span>{option.label}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
