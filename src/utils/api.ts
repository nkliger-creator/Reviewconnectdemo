import { projectId, publicAnonKey } from './supabase/info';

const API_BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-d599015f`;

interface FetchOptions extends RequestInit {
  requireAuth?: boolean;
  accessToken?: string;
}

/**
 * Helper function to make authenticated API calls to the backend
 */
export async function apiCall(
  endpoint: string,
  options: FetchOptions = {}
) {
  const { requireAuth = false, accessToken, ...fetchOptions } = options;

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...fetchOptions.headers,
  };

  // Add authorization header
  if (requireAuth && accessToken) {
    headers['Authorization'] = `Bearer ${accessToken}`;
  } else if (!requireAuth) {
    headers['Authorization'] = `Bearer ${publicAnonKey}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...fetchOptions,
    headers,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `API call failed: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Example usage:
 * 
 * // Public endpoint
 * const data = await apiCall('/health');
 * 
 * // Authenticated endpoint
 * const { user } = useAuth();
 * const profile = await apiCall('/auth/profile', {
 *   requireAuth: true,
 *   accessToken: user.accessToken
 * });
 * 
 * // POST request
 * const result = await apiCall('/some-endpoint', {
 *   method: 'POST',
 *   body: JSON.stringify({ data: 'value' }),
 *   accessToken: user.accessToken
 * });
 */
