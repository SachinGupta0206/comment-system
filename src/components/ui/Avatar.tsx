import { getInitials, getAvatarColor } from "@/utils/data";

interface AvatarProps {
  name: string;
  size?: "sm" | "md" | "lg";
}

export const Avatar: React.FC<AvatarProps> = ({ name, size = "md" }) => {
  const initials = getInitials(name);
  const colorClass = getAvatarColor();

  const sizeClasses = {
    sm: "w-8 h-8 text-xs",
    md: "w-10 h-10 text-sm",
    lg: "w-12 h-12 text-base",
  };

  return (
    <div
      className={`${colorClass} ${sizeClasses[size]} rounded-full flex items-center justify-center text-white font-semibold`}
    >
      {initials}
    </div>
  );
};
