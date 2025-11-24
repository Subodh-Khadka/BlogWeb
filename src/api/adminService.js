import { apiGet, apiPost, apiDelete } from "./apiClient";
import { API_ENDPOINTS, API_BASE_URL, getToken } from "../utils/constants";

export async function getDashboardStats() {
  const response = await apiGet(API_ENDPOINTS.ADMIN_DASHBOARD, null, true);
  
  if (response.success && response.data) {
    return response.data;
  }
  
  throw new Error(response.message || "Failed to fetch dashboard stats");
}

export async function getAllUsers() {
  const response = await apiGet(API_ENDPOINTS.ADMIN_USERS, null, true);
  
  if (response.success && response.data) {
    return response.data;
  }
  if (Array.isArray(response)) {
    return response;
  }
  
  throw new Error(response.message || "Failed to fetch users");
}

export async function updateUser(userId, formData) {
  const response = await apiPost(API_ENDPOINTS.ADMIN_UPDATE_USER(userId), formData, true);
  
  if (response.success) {
    return response;
  }
  
  throw new Error(response.message || "Failed to update user");
}

export async function deleteUser(userId) {
  return apiDelete(API_ENDPOINTS.ADMIN_DELETE_USER(userId), true);
}

export async function getRecentActivity() {
  const response = await apiGet(API_ENDPOINTS.ADMIN_RECENT_ACTIVITY, null, true);
  
  if (response.success && response.data) {
    return response.data;
  }
  if (Array.isArray(response)) {
    return response;
  }
  
  throw new Error(response.message || "Failed to fetch recent activity");
}


export async function changeUserPassword(userId, newPassword) {
  const url = `${API_BASE_URL}${API_ENDPOINTS.ADMIN_CHANGE_USER_PASSWORD(userId)}`;
  const token = getToken();
  
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
    body: JSON.stringify({ newPassword }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    let errorMessage = `HTTP ${response.status}: ${response.statusText}`;
    
    try {
      const errorData = JSON.parse(errorText);
      errorMessage = errorData.message || errorData.error || errorData.title || errorMessage;
    } catch {
      errorMessage = errorText || errorMessage;
    }
    
    throw new Error(errorMessage);
  }

  const successMessage = await response.text();
  return successMessage || "Password changed successfully.";
}

