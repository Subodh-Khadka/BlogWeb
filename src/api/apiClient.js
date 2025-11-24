import { API_BASE_URL, getToken } from "../utils/constants";

const getHeaders = (includeAuth = true, customHeaders = {}, isFormData = false) => {
  const headers = { ...customHeaders };

  if (!isFormData) {
    headers["Content-Type"] = "application/json";
  }

  if (includeAuth) {
    const token = getToken();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }

  return headers;
};

const parseResponse = async (response) => {
  if (response.status === 204) return null;
  
  const contentType = response.headers.get("content-type");
  if (!contentType || !contentType.includes("application/json")) {
    return null;
  }

  return await response.json();
};

const apiRequest = async (endpoint, options = {}, includeAuth = true) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const isFormData = options.body instanceof FormData;
  
  const config = {
    ...options,
    headers: getHeaders(includeAuth, options.headers, isFormData),
  };

  if (config.body && typeof config.body === "object" && !isFormData) {
    config.body = JSON.stringify(config.body);
  }

  try {
    const response = await fetch(url, config);

    if (!response.ok) {
      const errorText = await response.text();
      let errorMessage = `HTTP ${response.status}: ${response.statusText}`;
      
      if (errorText) {
        try {
          const errorData = JSON.parse(errorText);
          
          if (errorData.errors) {
            const validationErrors = [];
            for (const key in errorData.errors) {
              if (Array.isArray(errorData.errors[key])) {
                validationErrors.push(...errorData.errors[key]);
              } else {
                validationErrors.push(errorData.errors[key]);
              }
            }
            errorMessage = validationErrors.length > 0 
              ? validationErrors.join(", ") 
              : errorData.title || errorData.detail || errorMessage;
          } else if (Array.isArray(errorData)) {
            errorMessage = errorData
              .map(err => err.Description || err.description || err.Message || err.message || err.Code || err.code || String(err))
              .join(", ") || errorMessage;
          } else {
            errorMessage = errorData.message || errorData.error || errorData.title || errorData.detail || errorMessage;
          }
        } catch {
          errorMessage = errorText || errorMessage;
        }
      }
      
      throw new Error(errorMessage);
    }
    
    return await parseResponse(response);
  } catch (error) {
    if (error.name === "TypeError" && error.message.includes("fetch")) {
      throw new Error("Network error. Please check your connection.");
    }
    throw error;
  }
};

export const apiGet = async (endpoint, params = null, includeAuth = true) => {
  let url = endpoint;
  if (params) {
    const queryString = new URLSearchParams(params).toString();
    url = `${endpoint}?${queryString}`;
  }
  return apiRequest(url, { method: "GET" }, includeAuth);
};

export const apiPost = async (endpoint, body = null, includeAuth = true) => {
  return apiRequest(endpoint, { method: "POST", body }, includeAuth);
};

export const apiPut = async (endpoint, body = null, includeAuth = true) => {
  return apiRequest(endpoint, { method: "PUT", body }, includeAuth);
};

export const apiDelete = async (endpoint, includeAuth = true) => {
  return apiRequest(endpoint, { method: "DELETE" }, includeAuth);
};

