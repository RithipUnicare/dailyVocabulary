import apiClient from './apiClient';
import { DailyWord } from '../types/types';

export const dailyWordService = {
    async getDailyWord(): Promise<DailyWord> {
        const response = await apiClient.get<DailyWord>('/daily-word');
        return response.data;
    },
};
