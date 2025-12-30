import AsyncStorage from '@react-native-async-storage/async-storage';

const ACCESS_TOKEN_KEY = '@daily_vocab_access_token';
const REFRESH_TOKEN_KEY = '@daily_vocab_refresh_token';

export const tokenService = {
    async saveTokens(accessToken: string, refreshToken: string): Promise<void> {
        try {
            await AsyncStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
            await AsyncStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
        } catch (error) {
            console.error('Error saving tokens:', error);
            throw error;
        }
    },

    async getAccessToken(): Promise<string | null> {
        try {
            return await AsyncStorage.getItem(ACCESS_TOKEN_KEY);
        } catch (error) {
            console.error('Error getting access token:', error);
            return null;
        }
    },

    async getRefreshToken(): Promise<string | null> {
        try {
            return await AsyncStorage.getItem(REFRESH_TOKEN_KEY);
        } catch (error) {
            console.error('Error getting refresh token:', error);
            return null;
        }
    },

    async clearTokens(): Promise<void> {
        try {
            await AsyncStorage.removeItem(ACCESS_TOKEN_KEY);
            await AsyncStorage.removeItem(REFRESH_TOKEN_KEY);
        } catch (error) {
            console.error('Error clearing tokens:', error);
            throw error;
        }
    },
};
