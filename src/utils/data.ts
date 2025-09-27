import { Comment, User, CommentWithUser } from "@/types";
import commentsData from "@/mock/comments.json";
import usersData from "@/mock/users.json";

export const getComments = (): Comment[] => {
  return commentsData as Comment[];
};

export const getUsers = (): User[] => {
  return usersData as User[];
};

export const getCommentsWithUsers = (): CommentWithUser[] => {
  const comments = getComments();
  const users = getUsers();

  return comments.map((comment) => {
    const user = users.find((u) => u.email === comment.email);
    return {
      ...comment,
      user,
    };
  });
};

export const getInitials = (name: string): string => {
  return name
    .split(" ")
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase()
    .slice(0, 2);
};

export const getAvatarColor = (): string => {
  // Always return the same color for all avatars
  return "bg-[#1d2839]";
};
