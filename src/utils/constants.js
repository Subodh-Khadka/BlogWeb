export const API_BASE_URL = "https://localhost:7028";

export const API_ENDPOINTS = {
  REGISTER: "/register",
  LOGIN: "/Login",
  CURRENT_USER: "/me",
  USER_PROFILE: (userId) => `/UserProfile/${userId}`,
  UPDATE_USER: (userId) => `/UpdateUser/${userId}`,
  CHANGE_PASSWORD: "/ChangePassword",

  BLOG_POSTS: "/api/Blog",
  BLOG_POST: (id) => `/api/Blog/${id}`,
  BLOG_POSTS_BY_USER: (userId) => `/api/Blog/user/${userId}`,

  COMMENTS: "/api/Comment",
  COMMENT: (id) => `/api/Comment/${id}`,
  COMMENTS_BY_BLOG: (blogId) => `/api/Comment/blog/${blogId}`,
  COMMENTS_BY_USER: (userId) => `/api/Comment/user/${userId}`,

  ADMIN_DASHBOARD: "/api/Admin/dashboard",
  ADMIN_USERS: "/api/Admin/users",
  ADMIN_UPDATE_USER: (userId) => `/api/Admin/update-user/${userId}`,
  ADMIN_DELETE_USER: (userId) => `/api/Admin/delete-user/${userId}`,
  ADMIN_RECENT_ACTIVITY: "/api/Admin/recent-activity",
  ADMIN_CHANGE_USER_PASSWORD: (userId) => `/ChangeUserPassword/${userId}`,
};

export const STORAGE_KEYS = {
  AUTH_TOKEN: "auth_token",
  USER: "user",
};

export const getToken = () => {
  return localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
};

export const setToken = (token) => {
  if (token) {
    localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
  } else {
    localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
  }
};

export const removeToken = () => {
  localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
};

