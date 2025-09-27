import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { CustomSelect } from "@/components/ui/custom-select";
import { MessageCircleIcon, SendIcon } from "@/components/icons";

interface User {
  id: number;
  name: string;
  email: string;
  company: {
    name: string;
  };
}

interface CommentFormProps {
  users: User[];
  onSubmit: (comment: { name: string; email: string; body: string }) => void;
}

export const CommentForm = ({ users, onSubmit }: CommentFormProps) => {
  const [selectedUserId, setSelectedUserId] = useState<string>("");
  const [commentBody, setCommentBody] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedUserId || !commentBody.trim()) {
      return;
    }

    const selectedUser = users.find(
      (user) => user.id.toString() === selectedUserId
    );
    if (!selectedUser) return;

    setIsSubmitting(true);

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    onSubmit({
      name: selectedUser.name,
      email: selectedUser.email,
      body: commentBody.trim(),
    });

    setCommentBody("");
    setSelectedUserId("");
    setIsSubmitting(false);
  };

  const selectedUser = users.find(
    (user) => user.id.toString() === selectedUserId
  );

  return (
    <Card className="p-6 bg-white border-gray-200">
      <div className="flex items-center gap-2 mb-4">
        <MessageCircleIcon className="w-5 h-5 text-[#3c83f6]" />
        <h3 className="text-lg font-semibold text-gray-900">Add a Comment</h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-800 mb-2">
            Select User
          </label>
          <CustomSelect
            value={selectedUserId}
            onValueChange={setSelectedUserId}
            placeholder="Choose a user to comment as..."
            showAvatars={true}
            options={users.map((user) => ({
              value: user.id.toString(),
              label: (
                <span>
                  <span className="font-semibold">{user.name}</span>{" "}
                  <span className="text-gray-500">({user.company.name})</span>
                </span>
              ),
              name: user.name,
              email: user.email,
            }))}
          />
          {selectedUser && (
            <p className="text-sm text-gray-500 mt-1">
              Commenting as {selectedUser.name} from {selectedUser.company.name}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Your Comment
          </label>
          <Textarea
            placeholder="Write your comment here..."
            value={commentBody}
            onChange={(e) => setCommentBody(e.target.value)}
            rows={4}
            className="resize-none"
          />
        </div>

        <Button
          type="submit"
          disabled={!selectedUserId || !commentBody.trim() || isSubmitting}
          className="w-full text-white sm:w-auto flex items-center gap-2"
        >
          <SendIcon className="w-4 h-4" />
          {isSubmitting ? "Posting..." : "Post Comment"}
        </Button>
      </form>
    </Card>
  );
};
