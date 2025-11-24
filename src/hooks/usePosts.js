import { useState, useEffect } from "react";
import { getPosts, createPost, updatePost, deletePost } from "../api/postsService";

export default function usePosts() {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadPosts = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await getPosts();
      setPosts(data);
    } catch (err) {
      setError(err.message || "Failed to load posts");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const createPostInState = (newPost) => {
    setPosts((prevPosts) => [newPost, ...prevPosts]);
  };

  const updatePostInState = (updatedPost) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) =>
        post.id === updatedPost.id ? updatedPost : post
      )
    );
  };

  const deletePostInState = (postId) => {
    setPosts((prevPosts) =>
      prevPosts.filter((post) => post.id !== postId)
    );
  };

  return {
    posts,
    error,
    isLoading,
    loadPosts,
    createPostInState,
    updatePostInState,
    deletePostInState,
  };
}

