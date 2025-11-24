import { useState } from "react";
import PostItem from "./PostItem";
import PostForm from "./PostForm";
import Button from "../Shared/Button/Button";
import Modal from "../Shared/Modal/Modal";
import DeleteConfirmationModal from "../Shared/Modal/DeleteConfirmationModal";
import { createPost, updatePost, deletePost } from "../../api/postsService";
import useNotification from "../../hooks/useNotification";
import { FaPlus } from "react-icons/fa";

export default function PostsTable({
  postsData,
  onPostUpdate,
  onPostCreate,
  onPostDelete,
  error,
  title = "Blog Posts",
  allowEditDelete = false,
}) {
  const [editingPost, setEditingPost] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [postToDelete, setPostToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const { showSuccess, showError } = useNotification();

  function handleEdit(post) {
    setEditingPost(post);
    setIsModalOpen(true);
  }

  function handleCreate() {
    setEditingPost(null);
    setIsModalOpen(true);
  }

  function handleCloseModal() {
    setIsModalOpen(false);
    setEditingPost(null);
  }

  async function handleSave(post) {
    try {
      if (editingPost) {
        const postId = editingPost.id;
        const updatedPost = await updatePost(postId, post);
        if (updatedPost) {
          onPostUpdate(updatedPost);
          showSuccess("Post updated successfully!");
          handleCloseModal();
        }
      } else {
        const newPost = await createPost(post);
        if (newPost) {
          onPostCreate(newPost);
          showSuccess("Post created successfully!");
          handleCloseModal();
        }
      }
    } catch (err) {
      console.error("Failed to save post:", err);
      const errorMsg = err.message || err.toString() || "Failed to save post. Please try again.";
      showError(errorMsg);
    }
  }

  function handleDeleteClick(postId) {
    setPostToDelete(postId);
    setDeleteModalOpen(true);
  }

  async function handleDeleteConfirm() {
    if (!postToDelete) return;

    setIsDeleting(true);
    try {
      await deletePost(postToDelete);
      onPostDelete(postToDelete);
      showSuccess("Post deleted successfully!");
      setDeleteModalOpen(false);
      setPostToDelete(null);
    } catch (err) {
      console.error("Failed to delete post:", err);
      const errorMsg = err.message || err.toString() || "Failed to delete post. Please try again.";
      showError(errorMsg);
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div>
      {error && <p className="text-red-600 mb-4">{error}</p>}

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingPost ? "Edit Post" : "Create New Post"}
      >
        <PostForm
          post={editingPost || null}
          onSave={handleSave}
          onCancel={handleCloseModal}
        />
      </Modal>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
          {allowEditDelete && (
            <Button 
              variant="primary" 
              onClick={handleCreate}
              className="flex items-center gap-2"
            >
              <FaPlus />
              Create Post
            </Button>
          )}
        </div>

        {postsData.length === 0 ? (
          <p className="text-gray-600 text-center py-8">No posts yet. Create your first post!</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {postsData.map((post) => (
              <PostItem
                key={post.id}
                post={post}
                onEdit={handleEdit}
                onDelete={handleDeleteClick}
                showEditDelete={allowEditDelete}
              />
            ))}
          </div>
        )}
      </div>

      <DeleteConfirmationModal
        isOpen={deleteModalOpen}
        onClose={() => {
          setDeleteModalOpen(false);
          setPostToDelete(null);
        }}
        onConfirm={handleDeleteConfirm}
        title="Delete Post"
        message="Are you sure you want to delete this post?"
        isLoading={isDeleting}
      />
    </div>
  );
}

