import apiClient from './apiClient';
import { LoginRequest, LoginResponse, SignupRequest } from '../types/types';

export const authService = {
    async signup(data: SignupRequest): Promise<string> {
        const response = await apiClient.post<string>('/auth/signup', data);
        return response.data;
    },

    async login(data: LoginRequest): Promise<LoginResponse> {
        const response = await apiClient.post<LoginResponse>('/auth/login', data);
        return response.data;
    },
};
