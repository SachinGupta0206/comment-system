import { CommentWithUser } from "@/types";
import { getInitials, getAvatarColor } from "@/utils/data";

interface CommentItemProps {
  comment: CommentWithUser;
}

export const CommentItem: React.FC<CommentItemProps> = ({ comment }) => {
  const initials = getInitials(comment.name);
  const avatarColor = getAvatarColor();

  return (
    <div className="flex gap-4 py-5 border-b border-gray-100 last:border-b-0">
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-sm ${avatarColor}`}
      >
        {initials}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
          <h4 className="font-semibold text-gray-900 text-sm">
            {comment.name}
          </h4>
          {comment.user?.company && (
            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded w-fit">
              {comment.user.company.name}
            </span>
          )}
        </div>

        <p className="text-gray-700 text-sm leading-relaxed">{comment.body}</p>
      </div>
    </div>
  );
};
