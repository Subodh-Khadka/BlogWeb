import { STORAGE_KEYS } from "./constants";

export function getUserRole() {
  try {
    const storedUser = localStorage.getItem(STORAGE_KEYS.USER);
    if (storedUser) {
      const user = JSON.parse(storedUser);
      return user?.role || null;
    }
    return null;
  } catch (error) {
    console.error("Error getting user role:", error);
    return null;
  }
}

export function isAdmin() {
  const role = getUserRole();
  return role === "Admin" || role === "admin";
}

