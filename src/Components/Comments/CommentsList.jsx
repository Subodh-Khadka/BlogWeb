import CommentItem from "./CommentItem";
import CommentForm from "./CommentForm";
import useAuthContext from "../../hooks/useAuthContext";
import { FaComments, FaLock } from "react-icons/fa";

export default function CommentsList({ 
  comments, 
  blogId, 
  onAddComment,
  onEditComment,
  onDeleteComment,
  isLoading = false 
}) {
  const { isAuthenticated } = useAuthContext();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FaComments className="w-5 h-5 text-gray-600" />
          <h3 className="text-xl font-bold text-gray-900">
            Comments ({comments.length})
          </h3>
        </div>
      </div>

      {isAuthenticated ? (
        <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
          <CommentForm onSubmit={onAddComment} isLoading={isLoading} />
        </div>
      ) : (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-center gap-3">
          <FaLock className="w-5 h-5 text-yellow-600 flex-shrink-0" />
          <p className="text-sm text-yellow-800">
            Please <a href="/login" className="font-semibold underline hover:text-yellow-900">login</a> to add a comment.
          </p>
        </div>
      )}

      {comments.length === 0 ? (
        <div className="text-center py-8 bg-gray-50 rounded-lg border border-gray-200">
          <FaComments className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">No comments yet. Be the first to comment!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {comments.map((comment) => (
            <CommentItem 
              key={comment.id} 
              comment={comment}
              onEdit={onEditComment}
              onDelete={onDeleteComment}
            />
          ))}
        </div>
      )}
    </div>
  );
}

