import apiClient from './apiClient';
import { VocabularyWord, WordMeaning } from '../types/types';

export const vocabularyService = {
    async getAllWords(): Promise<VocabularyWord[]> {
        const response = await apiClient.get<VocabularyWord[]>('/vocabulary');
        return response.data;
    },

    async getWordMeaning(wordId: number): Promise<WordMeaning> {
        const response = await apiClient.get<WordMeaning>(`/vocabulary/${wordId}/meaning`);
        return response.data;
    },
};
