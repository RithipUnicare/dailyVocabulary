import apiClient from './apiClient';
import { GenerateSentenceRequest, GeneratedSentence } from '../types/types';

export const sentenceService = {
    async generateSentence(data: GenerateSentenceRequest): Promise<GeneratedSentence> {
        const response = await apiClient.post<GeneratedSentence>('/sentence/generate', data);
        return response.data;
    },
};
