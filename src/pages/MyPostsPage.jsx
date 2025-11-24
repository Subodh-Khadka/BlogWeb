import { useNavigate } from "react-router-dom";
import useMyPosts from "../hooks/useMyPosts";
import useAuthContext from "../hooks/useAuthContext";
import PostsTable from "../Components/Posts/PostsTable";
import { useEffect } from "react";

export default function MyPostsPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthContext();
  const {
    posts,
    updatePostInState,
    createPostInState,
    deletePostInState,
    loadMyPosts,
    error,
    isLoading,
  } = useMyPosts();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) {
    return null;
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-20">
        <p className="text-gray-600">Loading your posts...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center py-20">
        <p className="text-red-600">Error: {error}</p>
      </div>
    );
  }

  const handlePostUpdate = (updatedPost) => {
    updatePostInState(updatedPost);
    setTimeout(() => {
      loadMyPosts();
    }, 100);
  };

  const handlePostCreate = (newPost) => {
    createPostInState(newPost);
    setTimeout(() => {
      loadMyPosts();
    }, 100);
  };

  const handlePostDelete = (postId) => {
    deletePostInState(postId);
    setTimeout(() => {
      loadMyPosts();
    }, 100);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <PostsTable
        postsData={posts}
        onPostUpdate={handlePostUpdate}
        onPostCreate={handlePostCreate}
        onPostDelete={handlePostDelete}
        error={error}
        title="My Posts"
        allowEditDelete={true}
      />
    </div>
  );
}

