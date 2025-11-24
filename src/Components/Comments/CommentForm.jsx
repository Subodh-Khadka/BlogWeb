import { useState } from "react";
import Button from "../Shared/Button/Button";
import { FaPaperPlane } from "react-icons/fa";

export default function CommentForm({ onSubmit, isLoading = false }) {
  const [commentText, setCommentText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (commentText.trim()) {
      onSubmit(commentText.trim());
      setCommentText("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <textarea
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          placeholder="Write your comment..."
          rows={3}
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900 focus:ring-opacity-20 transition-all duration-200 resize-none placeholder:text-gray-400"
          required
          disabled={isLoading}
        />
      </div>
      <div className="flex justify-end">
        <Button
          type="submit"
          variant="primary"
          disabled={isLoading || !commentText.trim()}
          className="flex items-center gap-2"
        >
          <FaPaperPlane className="w-4 h-4" />
          {isLoading ? "Posting..." : "Post Comment"}
        </Button>
      </div>
    </form>
  );
}

