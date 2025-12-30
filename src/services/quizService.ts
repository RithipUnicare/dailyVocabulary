import apiClient from './apiClient';
import { QuizStartResponse, QuizSubmitRequest, QuizResult } from '../types/types';

export const quizService = {
    async startQuiz(): Promise<QuizStartResponse> {
        const response = await apiClient.post<QuizStartResponse>('/quiz/start');
        return response.data;
    },

    async submitQuiz(data: QuizSubmitRequest): Promise<QuizResult> {
        const response = await apiClient.post<QuizResult>('/quiz/submit', data);
        return response.data;
    },
};
