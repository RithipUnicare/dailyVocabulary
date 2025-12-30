import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { Text, Card, Button, useTheme, ActivityIndicator, Chip } from 'react-native-paper';
import { useAuth } from '../../context/AuthContext';
import { dailyWordService } from '../../services/dailyWordService';
import { progressService } from '../../services/progressService';
import { DailyWord, UserProgress } from '../../types/types';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const HomeScreen: React.FC = () => {
    const theme = useTheme();
    const { logout, user } = useAuth();
    const [dailyWord, setDailyWord] = useState<DailyWord | null>(null);
    const [progress, setProgress] = useState<UserProgress | null>(null);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const fetchData = async () => {
        try {
            const [wordData, progressData] = await Promise.all([
                dailyWordService.getDailyWord(),
                progressService.getProgress(),
            ]);
            setDailyWord(wordData);
            setProgress(progressData);
        } catch (error) {
            console.error('Error fetching home data:', error);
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
            {/* Welcome Card */}
            <Card style={styles.welcomeCard}>
                <Card.Content>
                    <View style={styles.welcomeHeader}>
                        <Icon name="hand-wave" size={32} color={theme.colors.primary} />
                        <Text variant="headlineMedium" style={styles.welcomeTitle}>
                            வணக்கம், {user?.name || 'User'}!
                        </Text>
                    </View>
                    <Text variant="bodyMedium" style={styles.welcomeSubtitle}>
                        Ready to learn something new today?
                    </Text>
                </Card.Content>
            </Card>

            {/* Daily Word Card */}
            {dailyWord && (
                <Card style={styles.dailyWordCard} mode="elevated">
                    <Card.Content>
                        <View style={styles.dailyWordHeader}>
                            <Icon name="calendar-star" size={28} color="#6200EE" />
                            <Text variant="titleLarge" style={styles.dailyWordTitle}>
                                Word of the Day
                            </Text>
                        </View>

                        <View style={styles.wordContainer}>
                            <Text variant="displaySmall" style={styles.word}>
                                {dailyWord.word}
                            </Text>
                            <Chip icon="translate" style={styles.meaningChip}>
                                {dailyWord.tamilMeaning}
                            </Chip>
                        </View>

                        <View style={styles.exampleContainer}>
                            <Text variant="labelMedium" style={styles.exampleLabel}>
                                Example:
                            </Text>
                            <Text variant="bodyLarge" style={styles.example}>
                                "{dailyWord.exampleSentence}"
                            </Text>
                        </View>
                    </Card.Content>
                </Card>
            )}

            {/* Progress Card */}
            {progress && (
                <Card style={styles.progressCard}>
                    <Card.Content>
                        <Text variant="titleLarge" style={styles.progressTitle}>
                            Your Progress 📈
                        </Text>

                        <View style={styles.statsGrid}>
                            <View style={styles.statBox}>
                                <Icon name="book-check" size={32} color="#4CAF50" />
                                <Text variant="displaySmall" style={[styles.statNumber, { color: '#4CAF50' }]}>
                                    {progress.learnedWords}
                                </Text>
                                <Text variant="bodyMedium" style={styles.statLabel}>
                                    Words Learned
                                </Text>
                            </View>

                            <View style={styles.statBox}>
                                <Icon name="brain" size={32} color="#FF9800" />
                                <Text variant="displaySmall" style={[styles.statNumber, { color: '#FF9800' }]}>
                                    {progress.quizAttempts}
                                </Text>
                                <Text variant="bodyMedium" style={styles.statLabel}>
                                    Quiz Attempts
                                </Text>
                            </View>

                            <View style={styles.statBox}>
                                <Icon name="trophy" size={32} color="#FFD700" />
                                <Text variant="displaySmall" style={[styles.statNumber, { color: '#FFD700' }]}>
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

            {/* Quick Actions */}
            <View style={styles.actionsContainer}>
                <Text variant="titleMedium" style={styles.actionsTitle}>
                    Quick Actions
                </Text>
                <Button
                    mode="outlined"
                    icon="book-open-variant"
                    style={styles.actionButton}
                    onPress={() => { }}
                >
                    Browse Vocabulary
                </Button>
                <Button
                    mode="outlined"
                    icon="brain"
                    style={styles.actionButton}
                    onPress={() => { }}
                >
                    Take a Quiz
                </Button>
            </View>

            {/* Logout Button */}
            <Button
                mode="contained"
                onPress={handleLogout}
                style={styles.logoutButton}
                icon="logout"
            >
                Logout
            </Button>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    welcomeCard: {
        marginBottom: 16,
        elevation: 2,
    },
    welcomeHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 8,
    },
    welcomeTitle: {
        fontWeight: 'bold',
        flex: 1,
    },
    welcomeSubtitle: {
        opacity: 0.7,
        marginTop: 4,
    },
    dailyWordCard: {
        marginBottom: 16,
        elevation: 4,
        backgroundColor: '#F5F3FF',
    },
    dailyWordHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 16,
    },
    dailyWordTitle: {
        fontWeight: 'bold',
        color: '#6200EE',
    },
    wordContainer: {
        alignItems: 'center',
        paddingVertical: 16,
    },
    word: {
        fontWeight: 'bold',
        color: '#6200EE',
        marginBottom: 12,
    },
    meaningChip: {
        backgroundColor: '#EDE7F6',
    },
    exampleContainer: {
        marginTop: 16,
        padding: 12,
        backgroundColor: '#FFFFFF',
        borderRadius: 8,
        borderLeftWidth: 4,
        borderLeftColor: '#6200EE',
    },
    exampleLabel: {
        fontWeight: 'bold',
        marginBottom: 4,
        textTransform: 'uppercase',
        opacity: 0.7,
    },
    example: {
        fontStyle: 'italic',
        lineHeight: 24,
    },
    progressCard: {
        marginBottom: 16,
        elevation: 2,
    },
    progressTitle: {
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
    },
    statsGrid: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        flexWrap: 'wrap',
        gap: 12,
    },
    statBox: {
        alignItems: 'center',
        padding: 16,
        minWidth: 100,
    },
    statNumber: {
        fontWeight: 'bold',
        marginVertical: 8,
    },
    statLabel: {
        textAlign: 'center',
        opacity: 0.7,
    },
    actionsContainer: {
        marginBottom: 16,
    },
    actionsTitle: {
        fontWeight: 'bold',
        marginBottom: 12,
    },
    actionButton: {
        marginBottom: 8,
    },
    logoutButton: {
        marginBottom: 32,
        paddingVertical: 6,
    },
});

export default HomeScreen;
