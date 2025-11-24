import { useState } from "react";
import { formatDate } from "../../utils/dateUtils";
import { FaCalendarAlt, FaImage } from "react-icons/fa";
import CommentsList from "../Comments/CommentsList";
import useComments from "../../hooks/useComments";
import useAuthContext from "../../hooks/useAuthContext";

export default function PostDetails({ post }) {
  const { user, isAuthenticated } = useAuthContext();
  const { comments, isLoading: commentsLoading, addComment, editComment, removeComment, loadComments } = useComments(post?.id);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAddComment = async (commentText) => {
    if (!isAuthenticated || !user?.id || !post?.id) {
      return;
    }

    setIsSubmitting(true);
    try {
      await addComment({
        Content: commentText,
        BlogId: post.id,
        UserId: user.id,
      });
      await loadComments();
    } catch (err) {
      console.error("Failed to add comment:", err);
      alert(err.message || "Failed to add comment. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEditComment = async (commentId, newContent) => {
    if (!isAuthenticated || !user?.id || !post?.id) {
      return;
    }

    try {
      await editComment(commentId, { 
        Content: newContent,
        BlogId: post.id,
        UserId: user.id
      });
      await loadComments();
    } catch (err) {
      console.error("Failed to edit comment:", err);
      alert(err.message || "Failed to edit comment. Please try again.");
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await removeComment(commentId);
      await loadComments();
    } catch (err) {
      console.error("Failed to delete comment:", err);
      alert(err.message || "Failed to delete comment. Please try again.");
    }
  };

  const imageUrl = post.image 
    ? `https://localhost:7028${post.image}` 
    : null;

  return (
    <div className="space-y-6 ">
      {/* Image Section */}
      <div className="flex flex-col items-center justify-center">

      {imageUrl ? (
        <div className="relative w-100 bg-gradient-to-br from-gray-200 to-gray-300 rounded-xl overflow-hidden shadow-lg">
          <img
            src={imageUrl}
            alt={post.title || "Blog post"}
            className="w-full h-full object-cover"
            loading="lazy"
            />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        </div>
      ) : (
        <div className="w-full h-64 bg-gradient-to-br from-gray-100 via-gray-50 to-gray-100 rounded-xl flex items-center justify-center shadow-inner">
          <div className="text-center">
            <div className="w-20 h-20 mx-auto mb-4 bg-gray-200 rounded-full flex items-center justify-center">
              <FaImage className="w-10 h-10 text-gray-400" />
            </div>
            <p className="text-sm text-gray-400 font-medium">No Image Available</p>
          </div>
        </div>
      )}
      </div>
      
      {/* Content Section */}
      <div className="space-y-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4 leading-tight">
            {post.title || "Untitled"}
          </h2>
          
          {post.createdDateTime && (
            <div className="flex items-center gap-3 text-sm text-gray-600 mb-6 pb-4 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <FaCalendarAlt className="w-4 h-4 text-gray-400" />
                <span className="font-medium">Published on {formatDate(post.createdDateTime)}</span>
              </div>
            </div>
          )}
        </div>
        
        {/* Description */}
        <div className="prose max-w-none">
          <div className="bg-gray-50 rounded-lg p-6 border border-gray-100">
            <p className="text-gray-700 whitespace-pre-wrap leading-relaxed text-base">
              {post.description || "No description available"}
            </p>
          </div>
        </div>
      </div>

      {/* Comments Section */}
      <div className="pt-6 border-t border-gray-200">
        <CommentsList
          comments={comments}
          blogId={post.id}
          onAddComment={handleAddComment}
          onEditComment={handleEditComment}
          onDeleteComment={handleDeleteComment}
          isLoading={isSubmitting || commentsLoading}
        />
      </div>
    </div>
  );
}

