/**
 * Authentication helper utilities for admin panel
 */

/**
 * Get the admin token from localStorage
 * @returns The admin token or null if not available
 */
export const getAdminToken = (): string | null => {
  try {
    const token = localStorage.getItem('adminToken');
    return token || null;
  } catch (error) {
    console.error('Error retrieving admin token:', error);
    return null;
  }
};

/**
 * Get authorization headers with token
 * @returns Headers object with authorization token
 */
export const getAuthHeaders = (): HeadersInit => {
  const token = getAdminToken();
  if (!token) {
    console.warn('No admin token available for request');
    return {};
  }
  return {
    'Authorization': `Bearer ${token}`,
  };
};

/**
 * Get headers for JSON API requests with authorization
 * @returns Headers object with authorization and content-type
 */
export const getJsonHeaders = (): HeadersInit => {
  const token = getAdminToken();
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  } else {
    console.warn('No admin token available for JSON request');
  }
  
  return headers;
};
