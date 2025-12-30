import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { View, StyleSheet } from 'react-native';
import { ActivityIndicator, useTheme } from 'react-native-paper';
import RNBootSplash from 'react-native-bootsplash';
import { useAuth } from '../context/AuthContext';
import AuthStack from './AuthStack';
import MainStack from './MainStack';

const AppNavigator: React.FC = () => {
    const theme = useTheme();
    const { isAuthenticated, isLoading } = useAuth();

    useEffect(() => {
        // Hide bootsplash when auth loading is complete
        if (!isLoading) {
            const timer = setTimeout(() => {
                RNBootSplash.hide({ fade: true });
            }, 500);
            return () => clearTimeout(timer);
        }
    }, [isLoading]);

    if (isLoading) {
        return (
            <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
                <ActivityIndicator size="large" color={theme.colors.primary} />
            </View>
        );
    }

    return (
        <NavigationContainer
            onReady={() => {
                // Extra safeguard to ensure bootsplash is hidden
                RNBootSplash.hide({ fade: true });
            }}
        >
            {isAuthenticated ? <MainStack /> : <AuthStack />}
        </NavigationContainer>
    );
};

const styles = StyleSheet.create({
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default AppNavigator;
