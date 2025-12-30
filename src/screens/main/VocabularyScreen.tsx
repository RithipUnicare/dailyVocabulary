import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Text, Card, Searchbar, Chip, useTheme, ActivityIndicator, FAB } from 'react-native-paper';
import { vocabularyService } from '../../services/vocabularyService';
import { progressService } from '../../services/progressService';
import { VocabularyWord, DifficultyLevel } from '../../types/types';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { wp, hp, Spacing, FontSize, moderateScale } from '../../utils/responsive';

const VocabularyScreen: React.FC = () => {
    const theme = useTheme();
    const [words, setWords] = useState<VocabularyWord[]>([]);
    const [filteredWords, setFilteredWords] = useState<VocabularyWord[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyLevel | 'ALL'>('ALL');

    useEffect(() => {
        fetchWords();
    }, []);

    useEffect(() => {
        filterWords();
    }, [searchQuery, selectedDifficulty, words]);

    const fetchWords = async () => {
        try {
            const data = await vocabularyService.getAllWords();
            setWords(data);
            setFilteredWords(data);
        } catch (error) {
            console.error('Error fetching words:', error);
        } finally {
            setLoading(false);
        }
    };

    const filterWords = () => {
        let filtered = words;

        // Filter by search query
        if (searchQuery) {
            filtered = filtered.filter(
                word =>
                    word.word.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    word.tamilMeaning.includes(searchQuery) ||
                    word.category.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        // Filter by difficulty
        if (selectedDifficulty !== 'ALL') {
            filtered = filtered.filter(word => word.difficulty === selectedDifficulty);
        }

        setFilteredWords(filtered);
    };

    const handleMarkLearned = async (wordId: number) => {
        try {
            await progressService.markWordLearned(wordId);
            // Optionally show success message
        } catch (error) {
            console.error('Error marking word as learned:', error);
        }
    };

    const getDifficultyColor = (difficulty: DifficultyLevel): string => {
        switch (difficulty) {
            case 'EASY':
                return '#4CAF50';
            case 'MEDIUM':
                return '#FF9800';
            case 'HARD':
                return '#F44336';
            default:
                return theme.colors.primary;
        }
    };

    const renderWord = ({ item }: { item: VocabularyWord }) => (
        <Card style={styles.wordCard} mode="elevated">
            <Card.Content>
                <View style={styles.wordHeader}>
                    <View style={styles.wordTitleContainer}>
                        <Text variant="headlineSmall" style={styles.wordText}>
                            {item.word}
                        </Text>
                        <Chip
                            icon="chart-line"
                            style={[
                                styles.difficultyChip,
                                { backgroundColor: getDifficultyColor(item.difficulty) + '20' },
                            ]}
                            textStyle={{ color: getDifficultyColor(item.difficulty) }}
                        >
                            {item.difficulty}
                        </Chip>
                    </View>
                    <TouchableOpacity
                        onPress={() => handleMarkLearned(item.id)}
                        style={styles.checkButton}
                    >
                        <Icon name="check-circle-outline" size={28} color={theme.colors.primary} />
                    </TouchableOpacity>
                </View>

                <View style={styles.meaningContainer}>
                    <Icon name="translate" size={20} color="#6200EE" />
                    <Text variant="titleMedium" style={styles.tamilMeaning}>
                        {item.tamilMeaning}
                    </Text>
                </View>

                <View style={styles.categoryContainer}>
                    <Chip icon="tag" style={styles.categoryChip} compact>
                        {item.category}
                    </Chip>
                </View>

                <View style={styles.exampleContainer}>
                    <Text variant="labelSmall" style={styles.exampleLabel}>
                        EXAMPLE:
                    </Text>
                    <Text variant="bodyMedium" style={styles.exampleText}>
                        "{item.exampleSentence}"
                    </Text>
                </View>
            </Card.Content>
        </Card>
    );

    if (loading) {
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator size="large" color={theme.colors.primary} />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {/* Search Bar */}
            <Searchbar
                placeholder="Search words..."
                onChangeText={setSearchQuery}
                value={searchQuery}
                style={styles.searchBar}
                icon={() => <Icon name="magnify" size={24} />}
            />

            {/* Difficulty Filters */}
            <View style={styles.filtersContainer}>
                <Text variant="labelMedium" style={styles.filterLabel}>
                    Difficulty:
                </Text>
                <View style={styles.chipsContainer}>
                    {(['ALL', 'EASY', 'MEDIUM', 'HARD'] as const).map(level => (
                        <Chip
                            key={level}
                            selected={selectedDifficulty === level}
                            onPress={() => setSelectedDifficulty(level)}
                            style={styles.filterChip}
                        >
                            {level}
                        </Chip>
                    ))}
                </View>
            </View>

            {/* Words List */}
            <FlatList
                data={filteredWords}
                renderItem={renderWord}
                keyExtractor={item => item.id.toString()}
                contentContainerStyle={styles.listContainer}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Icon name="book-off-outline" size={64} color="#999" />
                        <Text variant="titleMedium" style={styles.emptyText}>
                            No words found
                        </Text>
                    </View>
                }
            />

            {/* Floating Action Button */}
            <FAB
                icon="refresh"
                style={styles.fab}
                onPress={fetchWords}
                label="Refresh"
            />
        </View>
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
    searchBar: {
        margin: Spacing.regular,
        elevation: 2,
    },
    filtersContainer: {
        paddingHorizontal: Spacing.regular,
        marginBottom: Spacing.small,
    },
    filterLabel: {
        marginBottom: Spacing.small,
        fontWeight: 'bold',
        fontSize: FontSize.small,
    },
    chipsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Spacing.small,
    },
    filterChip: {
        marginRight: Spacing.tiny,
    },
    listContainer: {
        padding: Spacing.regular,
        paddingBottom: hp(10),
    },
    wordCard: {
        marginBottom: Spacing.regular,
        elevation: 3,
    },
    wordHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: Spacing.medium,
    },
    wordTitleContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.small,
        flexWrap: 'wrap',
    },
    wordText: {
        fontWeight: 'bold',
        color: '#1a1a1a',
        fontSize: FontSize.large,
    },
    difficultyChip: {
        height: moderateScale(28),
    },
    checkButton: {
        padding: Spacing.tiny,
    },
    meaningContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.small,
        marginBottom: Spacing.medium,
        paddingVertical: Spacing.small,
        paddingHorizontal: Spacing.medium,
        backgroundColor: '#F5F3FF',
        borderRadius: moderateScale(8),
    },
    tamilMeaning: {
        color: '#6200EE',
        fontWeight: '600',
        fontSize: FontSize.regular,
    },
    categoryContainer: {
        marginBottom: Spacing.medium,
    },
    categoryChip: {
        alignSelf: 'flex-start',
        backgroundColor: '#E3F2FD',
    },
    exampleContainer: {
        padding: Spacing.medium,
        backgroundColor: '#FAFAFA',
        borderRadius: moderateScale(8),
        borderLeftWidth: moderateScale(3),
        borderLeftColor: '#6200EE',
    },
    exampleLabel: {
        fontWeight: 'bold',
        marginBottom: Spacing.tiny,
        opacity: 0.7,
        fontSize: FontSize.small,
    },
    exampleText: {
        fontStyle: 'italic',
        lineHeight: moderateScale(20),
        fontSize: FontSize.medium,
    },
    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: hp(6),
    },
    emptyText: {
        marginTop: Spacing.regular,
        color: '#999',
        fontSize: FontSize.regular,
    },
    fab: {
        position: 'absolute',
        right: Spacing.regular,
        bottom: Spacing.regular,
    },
});

export default VocabularyScreen;
