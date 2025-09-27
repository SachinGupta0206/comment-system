import { Card } from "@/components/ui/card";

interface CommentProps {
  comment: {
    id: number;
    postId: number;
    name: string;
    email: string;
    body: string;
  };
  user?: {
    id: number;
    name: string;
    email: string;
    company: {
      name: string;
    };
  };
  isNew?: boolean;
  onUserClick?: (user: {
    id: number;
    name: string;
    email: string;
    company: { name: string };
  }) => void;
}

export const Comment = ({
  comment,
  user,
  isNew = false,
  onUserClick,
}: CommentProps) => {
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const displayName = user?.name || comment.name;
  const companyName = user?.company?.name || "Unknown Company";

  const handleUserClick = () => {
    if (user && onUserClick) {
      onUserClick(user);
    }
  };

  return (
    <Card
      className={`p-6 bg-white border-gray-200 hover:bg-gray-50 transition-all duration-200 hover:shadow-lg ${
        isNew ? "animate-fade-in" : ""
      }`}
    >
      <div className="flex gap-4">
        <div className="flex-shrink-0">
          <div
            className={`w-12 h-12 bg-[#1d2839] text-white rounded-full flex items-center justify-center font-semibold text-lg ${
              user && onUserClick
                ? "cursor-pointer hover:ring-2 hover:ring-[#3c83f6] hover:ring-offset-2 transition-all duration-200"
                : ""
            }`}
            onClick={handleUserClick}
          >
            {getInitials(displayName)}
          </div>
        </div>
        <div className="flex-1 space-y-2">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
            <div>
              <h3
                className={`font-semibold text-gray-900 text-lg ${
                  user && onUserClick
                    ? "cursor-pointer hover:text-blue-600 transition-colors duration-200"
                    : ""
                }`}
                onClick={handleUserClick}
              >
                {displayName}
              </h3>
              <p className="text-sm text-gray-500">{comment.email}</p>
            </div>
            <div className="text-sm text-gray-500 font-medium">
              {companyName}
            </div>
          </div>
          <div className="pt-2">
            <p className="text-foreground leading-relaxed">{comment.body}</p>
          </div>
        </div>
      </div>
    </Card>
  );
};
