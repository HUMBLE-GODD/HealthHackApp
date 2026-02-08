/**
 * API Client
 * Handles all HTTP requests to the backend with auth token management
 */

import { API_BASE_URL, API_TIMEOUT } from './config';
import { store } from '../store';

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  body?: any;
  headers?: Record<string, string>;
  requireAuth?: boolean;
}

interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  [key: string]: any;
}

class ApiClient {
  private baseUrl: string;
  
  constructor() {
    this.baseUrl = API_BASE_URL;
  }
  
  private getAuthToken(): string | null {
    const state = store.getState();
    return state.auth.accessToken;
  }
  
  async request<T = any>(
    endpoint: string,
    options: RequestOptions = {}
  ): Promise<ApiResponse<T>> {
    const {
      method = 'GET',
      body,
      headers = {},
      requireAuth = true,
    } = options;
    
    const requestHeaders: Record<string, string> = {
      'Content-Type': 'application/json',
      ...headers,
    };
    
    // Add auth token if required
    if (requireAuth) {
      const token = this.getAuthToken();
      if (token) {
        requestHeaders['Authorization'] = `Bearer ${token}`;
      }
    }
    
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT);
      
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        method,
        headers: requestHeaders,
        body: body ? JSON.stringify(body) : undefined,
        signal: controller.signal,
      });
      
      clearTimeout(timeoutId);
      
      const data = await response.json();
      
      if (!response.ok) {
        // Handle token expiry
        if (response.status === 401) {
          // TODO: Attempt token refresh
          console.log('Token expired, needs refresh');
        }
        
        return {
          success: false,
          message: data.message || `Request failed with status ${response.status}`,
          ...data,
        };
      }
      
      return data;
    } catch (error) {
      if (error instanceof Error) {
        if (error.name === 'AbortError') {
          return { success: false, message: 'Request timeout' };
        }
        return { success: false, message: error.message };
      }
      return { success: false, message: 'Unknown error occurred' };
    }
  }
  
  // Convenience methods
  async get<T = any>(endpoint: string, requireAuth = true): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'GET', requireAuth });
  }
  
  async post<T = any>(endpoint: string, body?: any, requireAuth = true): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'POST', body, requireAuth });
  }
  
  async put<T = any>(endpoint: string, body?: any, requireAuth = true): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'PUT', body, requireAuth });
  }
  
  async delete<T = any>(endpoint: string, requireAuth = true): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'DELETE', requireAuth });
  }
  
  // File upload with multipart/form-data
  async uploadFile(
    endpoint: string,
    file: { uri: string; type: string; name: string },
    additionalFields?: Record<string, string>
  ): Promise<ApiResponse> {
    const formData = new FormData();
    formData.append('image', file as any);
    
    if (additionalFields) {
      Object.entries(additionalFields).forEach(([key, value]) => {
        formData.append(key, value);
      });
    }
    
    const token = this.getAuthToken();
    
    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        method: 'POST',
        headers: {
          'Authorization': token ? `Bearer ${token}` : '',
        },
        body: formData,
      });
      
      return await response.json();
    } catch (error) {
      return { success: false, message: 'Upload failed' };
    }
  }
}

export const apiClient = new ApiClient();
