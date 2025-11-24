import { useState, useEffect } from "react";
import { formatDate } from "../../utils/dateUtils";
import { FaUser, FaCalendarAlt, FaEdit, FaTrash, FaSave, FaTimes } from "react-icons/fa";
import useAuthContext from "../../hooks/useAuthContext";
import { getUserProfile } from "../../api/authService";
import Button from "../Shared/Button/Button";
import DeleteConfirmationModal from "../Shared/Modal/DeleteConfirmationModal";

export default function CommentItem({ comment, onEdit, onDelete }) {
  const { user } = useAuthContext();
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(comment.content || comment.text || comment.commentText || "");
  const [userProfile, setUserProfile] = useState(null);
  const [imageError, setImageError] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  
  useEffect(() => {
    const fetchUserProfile = async () => {
      if (comment.userId && !userProfile && !comment.user?.fullName) {
        try {
          const profile = await getUserProfile(comment.userId);
          setUserProfile(profile);
        } catch (err) {
          console.error("Failed to fetch user profile for comment:", err);
        }
      }
    };

    fetchUserProfile();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [comment.userId]);

  const displayName = userProfile?.fullName 
    || comment.user?.fullName 
    || comment.user?.name 
    || comment.userName 
    || "Anonymous";
  
  const userInitial = displayName.charAt(0).toUpperCase();
  
  const profilePictureUrl = userProfile?.profilePictureUrl 
    ? `https://localhost:7028${userProfile.profilePictureUrl}`
    : (comment.user?.profilePictureUrl 
      ? `https://localhost:7028${comment.user.profilePictureUrl}`
      : null);

  const isOwner = user?.id && (comment.userId === user.id || comment.user?.id === user.id);

  const handleEdit = () => {
    setIsEditing(true);
    setEditText(comment.content || comment.text || comment.commentText || "");
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditText(comment.content || comment.text || comment.commentText || "");
  };

  const handleSave = () => {
    if (editText.trim() && onEdit) {
      onEdit(comment.id, editText.trim());
      setIsEditing(false);
    }
  };

  const handleDeleteClick = () => {
    setIsDeleteModalOpen(true);
  };

  const handleDeleteConfirm = () => {
    setIsDeleteModalOpen(false);
    if (onDelete) {
      onDelete(comment.id);
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start gap-3 mb-3">
        {profilePictureUrl && !imageError ? (
          <img
            src={profilePictureUrl}
            alt={displayName}
            className="w-10 h-10 rounded-full object-cover border-2 border-gray-200 flex-shrink-0"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-400 to-gray-600 flex items-center justify-center flex-shrink-0">
            <span className="text-sm font-bold text-white">{displayName.charAt(0).toUpperCase()}</span>
          </div>
        )}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <p className="font-semibold text-gray-900">
              {displayName}
            </p>
            {isOwner && !isEditing && (
              <div className="flex items-center gap-2">
                <button
                  onClick={handleEdit}
                  className="text-gray-500 hover:text-gray-700 transition-colors p-1 rounded"
                  title="Edit comment"
                >
                  <FaEdit className="w-4 h-4" />
                </button>
                <button
                  onClick={handleDeleteClick}
                  className="text-gray-500 hover:text-red-600 transition-colors p-1 rounded"
                  title="Delete comment"
                >
                  <FaTrash className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
          {(comment.createdDate || comment.createdDateTime) && (
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <FaCalendarAlt className="w-3 h-3" />
              <span>{formatDate(comment.createdDate || comment.createdDateTime)}</span>
            </div>
          )}
        </div>
      </div>
      <div className="pl-13">
        {isEditing ? (
          <div className="space-y-3">
            <textarea
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              rows={3}
              className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900 focus:ring-opacity-20 transition-all duration-200 resize-none"
              autoFocus
            />
            <div className="flex gap-2">
              <Button
                variant="primary"
                onClick={handleSave}
                className="flex items-center gap-2 text-sm"
              >
                <FaSave className="w-3.5 h-3.5" />
                Save
              </Button>
              <Button
                variant="outline"
                onClick={handleCancel}
                className="flex items-center gap-2 text-sm"
              >
                <FaTimes className="w-3.5 h-3.5" />
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
            {comment.content || comment.text || comment.commentText || "No content"}
          </p>
        )}
      </div>

      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDeleteConfirm}
        title="Delete Comment"
        message="Are you sure you want to delete this comment?"
        itemName={comment.content ? (comment.content.length > 50 ? comment.content.substring(0, 50) + "..." : comment.content) : undefined}
      />
    </div>
  );
}

