import { apiGet, apiPost, apiPut, apiDelete } from "./apiClient";
import { API_ENDPOINTS } from "../utils/constants";

export async function getPosts() {
  return apiGet(API_ENDPOINTS.BLOG_POSTS);
}

export async function getPostById(postId) {
  return apiGet(API_ENDPOINTS.BLOG_POST(postId));
}

export async function getPostsByUserId(userId) {
  return apiGet(API_ENDPOINTS.BLOG_POSTS_BY_USER(userId));
}

export async function createPost(postData) {
  if (postData.formData) {
    return apiPost(API_ENDPOINTS.BLOG_POSTS, postData.formData);
  }
  return apiPost(API_ENDPOINTS.BLOG_POSTS, postData);
}

export async function updatePost(postId, postData) {
  if (postData.formData) {
    return apiPut(API_ENDPOINTS.BLOG_POST(postId), postData.formData);
  }
  return apiPut(API_ENDPOINTS.BLOG_POST(postId), postData);
}

export async function deletePost(postId) {
  return apiDelete(API_ENDPOINTS.BLOG_POST(postId));
}

