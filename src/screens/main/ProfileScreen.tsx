import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { Text, Card, Avatar, Button, useTheme, ActivityIndicator, Divider, List } from 'react-native-paper';
import { useAuth } from '../../context/AuthContext';
import { userService } from '../../services/userService';
import { progressService } from '../../services/progressService';
import { User, UserProgress } from '../../types/types';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const ProfileScreen: React.FC = () => {
    const theme = useTheme();
    const { logout, user: authUser } = useAuth();
    const [user, setUser] = useState<User | null>(null);
    const [progress, setProgress] = useState<UserProgress | null>(null);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const fetchData = async () => {
        try {
            const [userData, progressData] = await Promise.all([
                userService.getProfile(),
                progressService.getProgress(),
            ]);
            setUser(userData);
            setProgress(progressData);
        } catch (error) {
            console.error('Error fetching profile data:', error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleRefresh = () => {
        setRefreshing(true);
        fetchData();
    };

    const handleLogout = async () => {
        try {
            await logout();
        } catch (error) {
            console.error('Logout error:', error);
        }
    };

    const getAvatarInitials = (name: string): string => {
        return name
            .split(' ')
            .map(word => word[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
    };

    if (loading) {
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator size="large" color={theme.colors.primary} />
            </View>
        );
    }

    return (
        <ScrollView
            style={styles.container}
            refreshControl={
                <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
            }
        >
            {/* Profile Header Card */}
            {user && (
                <Card style={styles.profileCard} mode="elevated">
                    <Card.Content style={styles.profileContent}>
                        <Avatar.Text
                            size={80}
                            label={getAvatarInitials(user.name)}
                            style={styles.avatar}
                        />
                        <Text variant="headlineMedium" style={styles.name}>
                            {user.name}
                        </Text>
                        <Text variant="bodyMedium" style={styles.role}>
                            {user.roles?.replace('ROLE_', '')}
                        </Text>
                    </Card.Content>
                </Card>
            )}

            {/* Contact Information Card */}
            {user && (
                <Card style={styles.card} mode="elevated">
                    <Card.Content>
                        <Text variant="titleLarge" style={styles.sectionTitle}>
                            Contact Information
                        </Text>
                        <Divider style={styles.divider} />

                        <List.Item
                            title="Email"
                            description={user.email}
                            left={props => <List.Icon {...props} icon="email" color="#6200EE" />}
                            style={styles.listItem}
                        />

                        <List.Item
                            title="Mobile Number"
                            description={user.mobileNumber}
                            left={props => <List.Icon {...props} icon="phone" color="#6200EE" />}
                            style={styles.listItem}
                        />

                        <List.Item
                            title="User ID"
                            description={`#${user.id}`}
                            left={props => <List.Icon {...props} icon="identifier" color="#6200EE" />}
                            style={styles.listItem}
                        />
                    </Card.Content>
                </Card>
            )}

            {/* Learning Statistics Card */}
            {progress && (
                <Card style={styles.card} mode="elevated">
                    <Card.Content>
                        <View style={styles.statsHeader}>
                            <Text variant="titleLarge" style={styles.sectionTitle}>
                                Learning Statistics
                            </Text>
                            <Icon name="chart-line" size={24} color="#6200EE" />
                        </View>
                        <Divider style={styles.divider} />

                        <View style={styles.statsGrid}>
                            <View style={styles.statItem}>
                                <View style={styles.statIconContainer}>
                                    <Icon name="book-check" size={36} color="#4CAF50" />
                                </View>
                                <Text variant="displaySmall" style={[styles.statValue, { color: '#4CAF50' }]}>
                                    {progress.learnedWords}
                                </Text>
                                <Text variant="bodyMedium" style={styles.statLabel}>
                                    Words Learned
                                </Text>
                            </View>

                            <View style={styles.statItem}>
                                <View style={styles.statIconContainer}>
                                    <Icon name="brain" size={36} color="#FF9800" />
                                </View>
                                <Text variant="displaySmall" style={[styles.statValue, { color: '#FF9800' }]}>
                                    {progress.quizAttempts}
                                </Text>
                                <Text variant="bodyMedium" style={styles.statLabel}>
                                    Quiz Attempts
                                </Text>
                            </View>

                            <View style={styles.statItem}>
                                <View style={styles.statIconContainer}>
                                    <Icon name="trophy" size={36} color="#FFD700" />
                                </View>
                                <Text variant="displaySmall" style={[styles.statValue, { color: '#FFD700' }]}>
                                    {progress.bestScore}
                                </Text>
                                <Text variant="bodyMedium" style={styles.statLabel}>
                                    Best Score
                                </Text>
                            </View>
                        </View>
                    </Card.Content>
                </Card>
            )}

            {/* Actions Card */}
            <Card style={styles.card} mode="elevated">
                <Card.Content>
                    <Text variant="titleLarge" style={styles.sectionTitle}>
                        Account Actions
                    </Text>
                    <Divider style={styles.divider} />

                    <Button
                        mode="outlined"
                        icon="refresh"
                        onPress={handleRefresh}
                        style={styles.actionButton}
                        loading={refreshing}
                    >
                        Refresh Profile
                    </Button>

                    <Button
                        mode="contained"
                        icon="logout"
                        onPress={handleLogout}
                        style={[styles.actionButton, styles.logoutButton]}
                        buttonColor={theme.colors.error}
                    >
                        Logout
                    </Button>
                </Card.Content>
            </Card>

            {/* App Info */}
            <View style={styles.appInfo}>
                <Text variant="bodySmall" style={styles.appInfoText}>
                    Daily Vocabulary App v1.0.0
                </Text>
                <Text variant="bodySmall" style={styles.appInfoText}>
                    © 2025 All rights reserved
                </Text>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    profileCard: {
        margin: 16,
        marginBottom: 8,
        elevation: 4,
        backgroundColor: '#6200EE',
    },
    profileContent: {
        alignItems: 'center',
        padding: 24,
    },
    avatar: {
        backgroundColor: '#9D46FF',
        marginBottom: 16,
    },
    name: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        marginBottom: 4,
    },
    role: {
        color: '#E0E0E0',
        textTransform: 'capitalize',
    },
    card: {
        margin: 16,
        marginBottom: 8,
        elevation: 2,
    },
    sectionTitle: {
        fontWeight: 'bold',
        marginBottom: 8,
    },
    statsHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    divider: {
        marginBottom: 16,
    },
    listItem: {
        paddingLeft: 0,
    },
    statsGrid: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        flexWrap: 'wrap',
        marginTop: 8,
    },
    statItem: {
        alignItems: 'center',
        padding: 16,
        minWidth: 100,
    },
    statIconContainer: {
        marginBottom: 12,
    },
    statValue: {
        fontWeight: 'bold',
        marginBottom: 4,
    },
    statLabel: {
        textAlign: 'center',
        opacity: 0.7,
    },
    actionButton: {
        marginBottom: 12,
        paddingVertical: 6,
    },
    logoutButton: {
        marginTop: 8,
    },
    appInfo: {
        alignItems: 'center',
        padding: 24,
        paddingBottom: 32,
    },
    appInfoText: {
        opacity: 0.5,
        marginBottom: 4,
    },
});

export default ProfileScreen;
