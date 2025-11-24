import { useState, useEffect } from "react";
import { getPostsByUserId } from "../api/postsService";
import useAuthContext from "./useAuthContext";

export default function useMyPosts() {
  const { user } = useAuthContext();
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadMyPosts = async () => {
    if (!user?.id) {
      setPosts([]);
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      const data = await getPostsByUserId(user.id);
      setPosts(data);
    } catch (err) {
      setError(err.message || "Failed to load your posts");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadMyPosts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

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
    loadMyPosts,
    createPostInState,
    updatePostInState,
    deletePostInState,
  };
}

