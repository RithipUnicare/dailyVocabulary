import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { authService } from '../services/authService';
import { tokenService } from '../services/tokenService';
import { LoginRequest, SignupRequest, User } from '../types/types';

interface AuthContextType {
    isAuthenticated: boolean;
    isLoading: boolean;
    user: User | null;
    login: (data: LoginRequest) => Promise<void>;
    signup: (data: SignupRequest) => Promise<void>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [user, setUser] = useState<User | null>(null);

    // Check authentication status on app load
    useEffect(() => {
        checkAuthStatus();
    }, []);

    const checkAuthStatus = async () => {
        try {
            const token = await tokenService.getAccessToken();
            if (token) {
                setIsAuthenticated(true);
                // Fetch user profile
                try {
                    const { userService } = await import('../services/userService');
                    const userData = await userService.getProfile();
                    setUser(userData);
                } catch (error) {
                    console.error('Error fetching user profile:', error);
                }
            }
        } catch (error) {
            console.error('Error checking auth status:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const login = async (data: LoginRequest) => {
        try {
            const response = await authService.login(data);
            await tokenService.saveTokens(response.accessToken, response.refreshToken);
            setIsAuthenticated(true);

            // Fetch user profile after successful login
            try {
                const { userService } = await import('../services/userService');
                const userData = await userService.getProfile();
                setUser(userData);
            } catch (error) {
                console.error('Error fetching user profile after login:', error);
            }
        } catch (error) {
            console.error('Login error:', error);
            throw error;
        }
    };

    const signup = async (data: SignupRequest) => {
        try {
            await authService.signup(data);
            // After signup, user needs to login
        } catch (error) {
            console.error('Signup error:', error);
            throw error;
        }
    };

    const logout = async () => {
        try {
            await tokenService.clearTokens();
            setIsAuthenticated(false);
            setUser(null);
        } catch (error) {
            console.error('Logout error:', error);
            throw error;
        }
    };

    return (
        <AuthContext.Provider
            value={{
                isAuthenticated,
                isLoading,
                user,
                login,
                signup,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
