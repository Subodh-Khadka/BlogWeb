import { apiGet, apiPost, apiPut, apiDelete } from "./apiClient";
import { API_ENDPOINTS } from "../utils/constants";

export async function getCommentsByBlogId(blogId) {
  return apiGet(API_ENDPOINTS.COMMENTS_BY_BLOG(blogId));
}

export async function getCommentById(commentId) {
  return apiGet(API_ENDPOINTS.COMMENT(commentId));
}

export async function createComment(commentData) {
  return apiPost(API_ENDPOINTS.COMMENTS, commentData);
}

export async function updateComment(commentId, commentData) {
  return apiPut(API_ENDPOINTS.COMMENT(commentId), commentData);
}

export async function deleteComment(commentId) {
  return apiDelete(API_ENDPOINTS.COMMENT(commentId));
}

