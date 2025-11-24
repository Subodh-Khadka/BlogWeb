import { useNavigate } from "react-router-dom";
import Button from "../Shared/Button/Button";
import { formatDate } from "../../utils/dateUtils";
import { FaEdit, FaTrash, FaEye, FaCalendarAlt } from "react-icons/fa";

export default function PostItem({ post, onEdit, onDelete, showEditDelete = false }) {
  const navigate = useNavigate();
  const postId = post.id;
  const imageUrl = post.image ? `https://localhost:7028${post.image}` : null;

  return (
    <div className="border-b border-gray-200 pb-6 flex flex-col md:flex-row gap-5 cursor-pointer">

      {/* Image Section */}
      {imageUrl && (
        <div className="w-full md:w-48 shrink-0">
          <div className="relative w-full aspect-[4/3] bg-gray-200 rounded-md overflow-hidden">
            <img
              src={imageUrl}
              alt={post.title}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>
      )}

      {/* Content */}
      <div className="flex flex-col justify-between flex-1">
        <div>
          <h3 className="text-xl font-semibold text-gray-900 leading-snug mb-1">
            {post.title}
          </h3>

          <p className="text-gray-600 text-sm leading-relaxed line-clamp-2 mb-3">
            {post.description}
          </p>

          {post.createdDateTime && (
            <p className="text-xs text-gray-500">
              {formatDate(post.createdDateTime)}
            </p>
          )}
        </div>

        {/* Buttons */}
        <div className="mt-4 flex gap-3">
          {showEditDelete ? (
            <>
              <button
                onClick={() => onEdit(post)}
                className="text-gray-700 text-sm px-3 py-1 border border-gray-300 rounded hover:bg-gray-100"
              >
                Edit
              </button>

              <button
                onClick={() => onDelete(postId)}
                className="text-red-600 text-sm px-3 py-1 border border-red-300 rounded hover:bg-red-50"
              >
                Delete
              </button>
            </>
          ) : (
            <button
              onClick={() => navigate(`/posts/${post.id}`)}
              className="text-gray-900 font-medium text-sm"
            >
              Read more →
            </button>
          )}
        </div>
      </div>
    </div>

  );
}
