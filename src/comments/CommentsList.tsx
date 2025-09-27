import { Comment } from "./Comment";
import { Button } from "@/components/ui/button";
import { Clock, Calendar } from "lucide-react";

interface CommentData {
  id: number;
  postId: number;
  name: string;
  email: string;
  body: string;
  timestamp?: Date;
}

interface User {
  id: number;
  name: string;
  email: string;
  company: {
    name: string;
  };
}

interface CommentListProps {
  comments: CommentData[];
  users: User[];
  sortOrder: "newest" | "oldest";
  onSortChange: (order: "newest" | "oldest") => void;
  newCommentIds: number[];
  onUserClick?: (user: User) => void;
}

export const CommentList = ({
  comments,
  users,
  sortOrder,
  onSortChange,
  newCommentIds,
  onUserClick,
}: CommentListProps) => {
  const getUserByEmail = (email: string) => {
    return users.find((user) => user.email === email);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">
          Comments ({comments.length})
        </h2>
        <div className="flex gap-2">
          <Button
            variant={sortOrder === "newest" ? "default" : "outline"}
            size="sm"
            onClick={() => onSortChange("newest")}
            className="flex items-center gap-2"
          >
            <Clock className="w-4 h-4" />
            Newest
          </Button>
          <Button
            variant={sortOrder === "oldest" ? "default" : "outline"}
            size="sm"
            onClick={() => onSortChange("oldest")}
            className="flex items-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            Oldest
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        {comments.map((comment) => (
          <Comment
            key={comment.id}
            comment={comment}
            user={getUserByEmail(comment.email)}
            isNew={newCommentIds.includes(comment.id)}
            onUserClick={onUserClick}
          />
        ))}
      </div>

      {comments.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg">
            No comments yet. Be the first to comment!
          </p>
        </div>
      )}
    </div>
  );
};
