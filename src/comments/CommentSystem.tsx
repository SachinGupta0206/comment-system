"use client";

import { useState, useEffect } from "react";
import { CommentList } from "./CommentsList";
import { CommentForm } from "./CommentForm";
import { UserDetailsModal } from "./UserDetailsModal";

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

export const CommentSystem = () => {
  const [comments, setComments] = useState<CommentData[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const [newCommentIds, setNewCommentIds] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        // Import the JSON data directly
        const commentsData = await import("@/mock/comments.json");
        const usersData = await import("@/mock/users.json");

        // Add timestamps to existing comments (simulating they were posted at different times)
        const commentsWithTimestamps = commentsData.default.map(
          (comment: CommentData, index: number) => ({
            ...comment,
            timestamp: new Date(
              Date.now() -
                (commentsData.default.length - index) * 24 * 60 * 60 * 1000
            ),
          })
        );

        setComments(commentsWithTimestamps);
        setUsers(usersData.default);
        setLoading(false);
      } catch (error) {
        console.error("Error loading data:", error);
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleAddComment = (newComment: {
    name: string;
    email: string;
    body: string;
  }) => {
    const comment: CommentData = {
      id: Math.max(...comments.map((c) => c.id), 0) + 1,
      postId: 1,
      ...newComment,
      timestamp: new Date(),
    };

    setComments((prev) => [comment, ...prev]);
    setNewCommentIds((prev) => [...prev, comment.id]);

    // Remove the "new" status after animation completes
    setTimeout(() => {
      setNewCommentIds((prev) => prev.filter((id) => id !== comment.id));
    }, 1000);
  };

  const handleSortChange = (order: "newest" | "oldest") => {
    setSortOrder(order);
  };

  const handleUserClick = (user: User) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedUser(null);
  };

  const sortedComments = [...comments].sort((a, b) => {
    if (sortOrder === "newest") {
      return (b.timestamp?.getTime() || 0) - (a.timestamp?.getTime() || 0);
    } else {
      return (a.timestamp?.getTime() || 0) - (b.timestamp?.getTime() || 0);
    }
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading comments...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Comment System
          </h1>
          <p className="text-xl text-muted-foreground text-[#676f7e] max-w-2xl mx-auto">
            Share your thoughts and engage with the community. Join the
            conversation below!
          </p>
        </header>

        <div className="space-y-8">
          <CommentForm users={users} onSubmit={handleAddComment} />
          <CommentList
            comments={sortedComments}
            users={users}
            sortOrder={sortOrder}
            onSortChange={handleSortChange}
            newCommentIds={newCommentIds}
            onUserClick={handleUserClick}
          />
        </div>

        <UserDetailsModal
          user={selectedUser}
          isOpen={isModalOpen}
          onClose={handleModalClose}
        />
      </div>
    </div>
  );
};
