import apiClient from './apiClient';
import { UserProgress } from '../types/types';

export const progressService = {
    async getProgress(): Promise<UserProgress> {
        const response = await apiClient.get<UserProgress>('/progress');
        return response.data;
    },

    async markWordLearned(wordId: number): Promise<void> {
        await apiClient.post(`/progress/word/${wordId}`);
    },
};
