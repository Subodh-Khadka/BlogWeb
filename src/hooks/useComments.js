import { useState, useEffect } from "react";
import { getCommentsByBlogId, createComment, updateComment, deleteComment } from "../api/commentsService";

export default function useComments(blogId) {
  const [comments, setComments] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadComments = async () => {
    if (!blogId) {
      setComments([]);
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      const data = await getCommentsByBlogId(blogId);
      setComments(data || []);
    } catch (err) {
      setError(err.message || "Failed to load comments");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadComments();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [blogId]);

  const addComment = async (commentData) => {
    try {
      const newComment = await createComment(commentData);
      setComments((prevComments) => [newComment, ...prevComments]);
      return newComment;
    } catch (err) {
      throw err;
    }
  };

  const updateCommentInState = (updatedComment) => {
    setComments((prevComments) =>
      prevComments.map((comment) =>
        comment.id === updatedComment.id ? updatedComment : comment
      )
    );
  };

  const deleteCommentInState = (commentId) => {
    setComments((prevComments) =>
      prevComments.filter((comment) => comment.id !== commentId)
    );
  };

  const editComment = async (commentId, commentData) => {
    try {
      const updatedComment = await updateComment(commentId, commentData);
      updateCommentInState(updatedComment);
      return updatedComment;
    } catch (err) {
      throw err;
    }
  };

  const removeComment = async (commentId) => {
    try {
      await deleteComment(commentId);
      deleteCommentInState(commentId);
    } catch (err) {
      throw err;
    }
  };

  return {
    comments,
    isLoading,
    error,
    loadComments,
    addComment,
    editComment,
    removeComment,
    updateCommentInState,
    deleteCommentInState,
  };
}

