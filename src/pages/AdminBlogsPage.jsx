import { useState, useEffect } from "react";
import { FaEdit, FaTrash, FaSearch, FaSync, FaFileAlt, FaImage } from "react-icons/fa";
import { getPosts, updatePost, deletePost } from "../api/postsService";
import useNotification from "../hooks/useNotification";
import Modal from "../Components/Shared/Modal/Modal";
import DeleteConfirmationModal from "../Components/Shared/Modal/DeleteConfirmationModal";
import PostForm from "../Components/Posts/PostForm";
import Button from "../Components/Shared/Button/Button";
import { formatDate } from "../utils/dateUtils";

export default function AdminBlogsPage() {
  const [blogs, setBlogs] = useState([]);
  const [filteredBlogs, setFilteredBlogs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingBlog, setEditingBlog] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [blogToDelete, setBlogToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const { showSuccess, showError } = useNotification();

  useEffect(() => {
    loadBlogs();
  }, []);

  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredBlogs(blogs);
    } else {
      const filtered = blogs.filter(
        (blog) =>
          blog.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          blog.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredBlogs(filtered);
    }
  }, [searchTerm, blogs]);

  const loadBlogs = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await getPosts();
      setBlogs(data);
      setFilteredBlogs(data);
    } catch (err) {
      console.error("Failed to load blogs:", err);
      setError(err.message || "Failed to load blogs");
      showError(err.message || "Failed to load blogs");
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (blog) => {
    setEditingBlog(blog);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingBlog(null);
  };

  const handleSave = async (postData) => {
    try {
      if (editingBlog) {
        await updatePost(editingBlog.id, postData);
        showSuccess("Blog updated successfully!");
      }
      handleCloseModal();
      loadBlogs();
    } catch (err) {
      console.error("Failed to save blog:", err);
      showError(err.message || "Failed to save blog");
    }
  };

  const handleDeleteClick = (blogId, blogTitle) => {
    setBlogToDelete({ id: blogId, title: blogTitle });
    setDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!blogToDelete) return;

    setIsDeleting(true);
    try {
      await deletePost(blogToDelete.id);
      showSuccess("Blog deleted successfully!");
      setDeleteModalOpen(false);
      setBlogToDelete(null);
      loadBlogs();
    } catch (err) {
      console.error("Failed to delete blog:", err);
      showError(err.message || "Failed to delete blog");
    } finally {
      setIsDeleting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Blogs Management</h1>
          <p className="text-gray-600 mt-2">Manage all blogs in the system</p>
        </div>
        <div className="flex justify-center items-center py-20">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading blogs...</p>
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
          <h1 className="text-3xl font-bold text-gray-900">Blogs Management</h1>
          <p className="text-gray-600 mt-2">Manage all blogs in the system</p>
        </div>
        <Button
          variant="outline"
          onClick={loadBlogs}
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
            placeholder="Search blogs by title or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Blogs Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Image
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Title
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Description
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
              {filteredBlogs.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                    {searchTerm ? "No blogs found matching your search." : "No blogs found."}
                  </td>
                </tr>
              ) : (
                filteredBlogs.map((blog) => {
                  const imageUrl = blog.image 
                    ? `https://localhost:7028${blog.image}` 
                    : null;
                  
                  return (
                    <tr key={blog.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        {imageUrl ? (
                          <div className="w-16 h-16 rounded-md overflow-hidden bg-gray-100">
                            <img
                              src={imageUrl}
                              alt={blog.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ) : (
                          <div className="w-16 h-16 rounded-md bg-gray-100 flex items-center justify-center">
                            <FaImage className="text-gray-400 text-xl" />
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-gray-900 max-w-xs">
                          {blog.title || "Untitled"}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">ID: {blog.id}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-600 max-w-md line-clamp-2">
                          {blog.description || "No description"}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {blog.createdDateTime ? formatDate(blog.createdDateTime) : "N/A"}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleEdit(blog)}
                            className="text-blue-600 hover:text-blue-900 p-2 hover:bg-blue-50 rounded transition-colors"
                            title="Edit blog"
                          >
                            <FaEdit />
                          </button>
                          <button
                            onClick={() => handleDeleteClick(blog.id, blog.title)}
                            className="text-red-600 hover:text-red-900 p-2 hover:bg-red-50 rounded transition-colors"
                            title="Delete blog"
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

      {/* Edit Blog Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title="Edit Blog"
      >
        <PostForm
          post={editingBlog || null}
          onSave={handleSave}
          onCancel={handleCloseModal}
        />
      </Modal>

      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal
        isOpen={deleteModalOpen}
        onClose={() => {
          setDeleteModalOpen(false);
          setBlogToDelete(null);
        }}
        onConfirm={handleDeleteConfirm}
        title="Delete Blog"
        message="Are you sure you want to delete this blog?"
        itemName={blogToDelete?.title}
        isLoading={isDeleting}
      />
    </div>
  );
}

