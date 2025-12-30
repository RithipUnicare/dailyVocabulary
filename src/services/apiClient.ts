import axios, { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios';
import { tokenService } from './tokenService';

// Configure the base URL - Update this to your backend URL
const BASE_URL = 'https://app.undefineddevelopers.online/daytoday';

// Create Axios instance
const apiClient: AxiosInstance = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 10000,
});

// Request interceptor to add JWT token to headers
apiClient.interceptors.request.use(
    async (config: InternalAxiosRequestConfig) => {
        // Skip token for auth endpoints
        if (config.url?.includes('/auth/')) {
            return config;
        }

        const token = await tokenService.getAccessToken();
        if (token && config.headers) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error: AxiosError) => {
        return Promise.reject(error);
    }
);

// Response interceptor to handle errors
apiClient.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
        const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

        // Handle 401 Unauthorized errors
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            // You can implement token refresh logic here
            // For now, we'll just clear tokens and force re-login
            await tokenService.clearTokens();
            return Promise.reject(error);
        }

        return Promise.reject(error);
    }
);

export default apiClient;
