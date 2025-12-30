import apiClient from './apiClient';
import { User } from '../types/types';

export const userService = {
    async getProfile(): Promise<User> {
        const response = await apiClient.get<User>('/user/profile');
        return response.data;
    },
};
