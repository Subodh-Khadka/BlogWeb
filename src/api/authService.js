import { apiPost, apiGet, apiPut } from "./apiClient";
import { API_ENDPOINTS, getToken } from "../utils/constants";

export async function loginUser(email, password) {
  const response = await apiPost(API_ENDPOINTS.LOGIN, { email, password }, false);
  
  if (!response.flag || !response.token) {
    throw new Error(response.message || "Login failed");
  }
  
  return {
    flag: response.flag,
    token: response.token,
    message: response.message,
  };
}

export async function registerUser(userData) {
  const response = await apiPost(API_ENDPOINTS.REGISTER, userData, false);
  
  if (typeof response === 'string') {
    return { success: true, message: response };
  }
  
  if (response && typeof response === 'object') {
    if (response.errors) {
      const errorMessages = Object.values(response.errors)
        .flat()
        .join(", ");
      throw new Error(errorMessages || "Registration failed");
    }
    
    if (Array.isArray(response) && response.length > 0) {
      const errorMessages = response
        .map(err => err.description || err.message || err.code || String(err))
        .join(", ");
      throw new Error(errorMessages || "Registration failed");
    }
  }
  
  return { success: true, message: response || "User registered successfully." };
}

export async function getCurrentUser() {
  const userData = await apiGet(API_ENDPOINTS.CURRENT_USER, null, true);
  
  return {
    id: userData.id,
    email: userData.email,
    name: userData.fullName,
    fullName: userData.fullName,
    address: userData.address,
    profilePictureUrl: userData.profilePictureUrl,
    bio: userData.bio,
    dateOfBirth: userData.dateOfBirth,
    role: userData.role,
  };
}

export async function getUserProfile(userId) {
  return apiGet(API_ENDPOINTS.USER_PROFILE(userId));
}

export async function updateUser(userId, formData) {
  return apiPost(API_ENDPOINTS.UPDATE_USER(userId), formData, true);
}

export async function changePassword(currentPassword, newPassword) {
  return apiPost(
    API_ENDPOINTS.CHANGE_PASSWORD,
    { currentPassword, newPassword },
    true
  );
}

