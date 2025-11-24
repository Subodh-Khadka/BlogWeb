import { useState, useEffect } from "react";
import { FaEdit, FaTrash, FaSearch, FaSync, FaUser } from "react-icons/fa";
import { updateComment, deleteComment } from "../api/commentsService";
import { apiGet } from "../api/apiClient";
import { API_ENDPOINTS } from "../utils/constants";
import useNotification from "../hooks/useNotification";
import Modal from "../Components/Shared/Modal/Modal";
import DeleteConfirmationModal from "../Components/Shared/Modal/DeleteConfirmationModal";
import Button from "../Components/Shared/Button/Button";
import { formatDate } from "../utils/dateUtils";

export default function AdminCommentsPage() {
  const [comments, setComments] = useState([]);
  const [filteredComments, setFilteredComments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingComment, setEditingComment] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editContent, setEditContent] = useState("");
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [commentToDelete, setCommentToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const { showSuccess, showError } = useNotification();

  useEffect(() => {
    loadComments();
  }, []);

  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredComments(comments);
    } else {
      const filtered = comments.filter(
        (comment) =>
          (comment.content || "")
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          (comment.userName || "")
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          (comment.blogTitle || "")
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
      );
      setFilteredComments(filtered);
    }
  }, [searchTerm, comments]);

  const loadComments = async () => {
    setIsLoading(true);
    setError(null);
    try {
      // Backend returns array directly: [{ id, content, createdDate, userId, userName, blogId, blogTitle }, ...]
      const data = await apiGet(API_ENDPOINTS.COMMENTS, null, true);
      // Backend returns array directly
      const commentsList = Array.isArray(data) ? data : [];
      setComments(commentsList);
      setFilteredComments(commentsList);
    } catch (err) {
      console.error("Failed to load comments:", err);
      setError(err.message || "Failed to load comments");
      showError(err.message || "Failed to load comments");
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (comment) => {
    setEditingComment(comment);
    setEditContent(comment.content || "");
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingComment(null);
    setEditContent("");
  };

  const handleSave = async () => {
    if (!editingComment) return;

    try {
      const commentData = {
        Content: editContent,
        BlogId: editingComment.blogId,
        UserId: editingComment.userId,
      };

             await updateComment(editingComment.id, commentData);
             showSuccess("Comment updated successfully!");
             handleCloseModal();
             loadComments();
    } catch (err) {
      console.error("Failed to update comment:", err);
      showError(err.message || "Failed to update comment");
    }
  };

  const handleDeleteClick = (commentId, commentContent) => {
    setCommentToDelete({ id: commentId, content: commentContent });
    setDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!commentToDelete) return;

    setIsDeleting(true);
    try {
             await deleteComment(commentToDelete.id);
             showSuccess("Comment deleted successfully!");
             setDeleteModalOpen(false);
             setCommentToDelete(null);
             loadComments();
    } catch (err) {
      console.error("Failed to delete comment:", err);
      showError(err.message || "Failed to delete comment");
    } finally {
      setIsDeleting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Comments Management</h1>
          <p className="text-gray-600 mt-2">Manage all comments in the system</p>
        </div>
        <div className="flex justify-center items-center py-20">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading comments...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Comments Management</h1>
          <p className="text-gray-600 mt-2">Manage all comments in the system</p>
        </div>
        <Button
          variant="outline"
          onClick={loadComments}
          className="flex items-center gap-2"
        >
          <FaSync />
          Refresh
        </Button>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      {/* Search Bar */}
      <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
        <div className="relative">
          <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search comments by content, author name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Comments Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Comment
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Blog Post
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Created Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredComments.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                    {searchTerm ? "No comments found matching your search." : "No comments found."}
                  </td>
                </tr>
              ) : (
                filteredComments.map((comment) => {
                  const userName = comment.userName || "Anonymous";
                  const userInitial = userName.charAt(0).toUpperCase();
                  const commentContent = comment.content || "No content";
                  const blogTitle = comment.blogTitle || "Unknown Blog";

                  return (
                    <tr key={comment.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10">
                            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-gray-400 to-gray-600 flex items-center justify-center">
                              <span className="text-sm font-bold text-white">{userInitial}</span>
                            </div>
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">{userName}</div>
                            <div className="text-xs text-gray-500">ID: {comment.userId}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900 max-w-md line-clamp-2">
                          {commentContent}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">ID: {comment.id}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900 max-w-xs">
                          {blogTitle}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {comment.createdDate
                            ? formatDate(comment.createdDate)
                            : "N/A"}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleEdit(comment)}
                            className="text-blue-600 hover:text-blue-900 p-2 hover:bg-blue-50 rounded transition-colors"
                            title="Edit comment"
                          >
                            <FaEdit />
                          </button>
                          <button
                            onClick={() => handleDeleteClick(comment.id, commentContent)}
                            className="text-red-600 hover:text-red-900 p-2 hover:bg-red-50 rounded transition-colors"
                            title="Delete comment"
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Comment Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title="Edit Comment"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Comment Content *
            </label>
            <textarea
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
              rows={5}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              placeholder="Enter comment content"
              required
            />
          </div>

          {editingComment && (
            <div className="text-sm text-gray-600 bg-gray-50 p-3 rounded">
              <p><strong>User:</strong> {editingComment.userName || "Anonymous"}</p>
              <p><strong>Blog:</strong> {editingComment.blogTitle || "Unknown"}</p>
            </div>
          )}

          <div className="flex gap-3 pt-4">
            <Button
              variant="primary"
              onClick={handleSave}
              className="flex-1"
            >
              Save Changes
            </Button>
            <Button
              variant="outline"
              onClick={handleCloseModal}
              className="flex-1"
            >
              Cancel
            </Button>
          </div>
        </div>
      </Modal>

      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal
        isOpen={deleteModalOpen}
        onClose={() => {
          setDeleteModalOpen(false);
          setCommentToDelete(null);
        }}
        onConfirm={handleDeleteConfirm}
        title="Delete Comment"
        message="Are you sure you want to delete this comment?"
        itemName={commentToDelete?.content ? (commentToDelete.content.length > 50 ? commentToDelete.content.substring(0, 50) + "..." : commentToDelete.content) : undefined}
        isLoading={isDeleting}
      />
    </div>
  );
}

