import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Button, Card, RadioButton, useTheme, ActivityIndicator, ProgressBar } from 'react-native-paper';
import { quizService } from '../../services/quizService';
import { QuizQuestion, QuizStartResponse, QuizResult } from '../../types/types';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

type QuizState = 'idle' | 'inProgress' | 'completed';

const QuizScreen: React.FC = () => {
    const theme = useTheme();
    const [quizState, setQuizState] = useState<QuizState>('idle');
    const [loading, setLoading] = useState(false);
    const [attemptId, setAttemptId] = useState<number | null>(null);
    const [questions, setQuestions] = useState<QuizQuestion[]>([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState<Record<number, string>>({});
    const [result, setResult] = useState<QuizResult | null>(null);

    const startQuiz = async () => {
        setLoading(true);
        try {
            const response: QuizStartResponse = await quizService.startQuiz();
            setAttemptId(response.attemptId);
            setQuestions(response.questions);
            setQuizState('inProgress');
            setCurrentQuestionIndex(0);
            setAnswers({});
        } catch (error) {
            console.error('Error starting quiz:', error);
        } finally {
            setLoading(false);
        }
    };

    const submitQuiz = async () => {
        if (!attemptId) return;

        setLoading(true);
        try {
            const quizResult = await quizService.submitQuiz({ attemptId, answers });
            setResult(quizResult);
            setQuizState('completed');
        } catch (error) {
            console.error('Error submitting quiz:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAnswer = (questionId: number, answer: string) => {
        setAnswers(prev => ({ ...prev, [questionId]: answer }));
    };

    const nextQuestion = () => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
        }
    };

    const previousQuestion = () => {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex(prev => prev - 1);
        }
    };

    const resetQuiz = () => {
        setQuizState('idle');
        setAttemptId(null);
        setQuestions([]);
        setCurrentQuestionIndex(0);
        setAnswers({});
        setResult(null);
    };

    const currentQuestion = questions[currentQuestionIndex];
    const progress = questions.length > 0 ? (currentQuestionIndex + 1) / questions.length : 0;
    const answeredCount = Object.keys(answers).length;

    // Idle State - Start Quiz
    if (quizState === 'idle') {
        return (
            <View style={styles.container}>
                <ScrollView contentContainerStyle={styles.centerContent}>
                    <Card style={styles.card} mode="elevated">
                        <Card.Content style={styles.centerCardContent}>
                            <Icon name="brain" size={80} color="#6200EE" />
                            <Text variant="headlineMedium" style={styles.title}>
                                Ready for a Quiz?
                            </Text>
                            <Text variant="bodyLarge" style={styles.description}>
                                Test your vocabulary knowledge and track your progress!
                            </Text>
                            <Button
                                mode="contained"
                                onPress={startQuiz}
                                loading={loading}
                                disabled={loading}
                                style={styles.startButton}
                                icon="play"
                            >
                                Start Quiz
                            </Button>
                        </Card.Content>
                    </Card>
                </ScrollView>
            </View>
        );
    }

    // Completed State - Show Results
    if (quizState === 'completed' && result) {
        const percentage = (result.score / result.totalQuestions) * 100;
        const passed = percentage >= 60;

        return (
            <View style={styles.container}>
                <ScrollView contentContainerStyle={styles.centerContent}>
                    <Card style={styles.card} mode="elevated">
                        <Card.Content style={styles.centerCardContent}>
                            <Icon
                                name={passed ? 'trophy' : 'emoticon-sad'}
                                size={80}
                                color={passed ? '#FFD700' : '#FF9800'}
                            />
                            <Text variant="headlineLarge" style={styles.resultTitle}>
                                {passed ? 'Congratulations! 🎉' : 'Good Effort! 💪'}
                            </Text>

                            <View style={styles.scoreContainer}>
                                <Text variant="displayLarge" style={styles.scoreText}>
                                    {result.score}/{result.totalQuestions}
                                </Text>
                                <Text variant="titleMedium" style={styles.percentageText}>
                                    {percentage.toFixed(0)}% Correct
                                </Text>
                            </View>

                            <View style={styles.resultButtons}>
                                <Button
                                    mode="contained"
                                    onPress={startQuiz}
                                    loading={loading}
                                    style={styles.retryButton}
                                    icon="refresh"
                                >
                                    Try Again
                                </Button>
                                <Button
                                    mode="outlined"
                                    onPress={resetQuiz}
                                    style={styles.homeButton}
                                    icon="home"
                                >
                                    Go Home
                                </Button>
                            </View>
                        </Card.Content>
                    </Card>
                </ScrollView>
            </View>
        );
    }

    // In Progress State - Show Questions
    if (quizState === 'inProgress' && currentQuestion) {
        const options = [
            { label: 'A', value: currentQuestion.optionA },
            { label: 'B', value: currentQuestion.optionB },
            { label: 'C', value: currentQuestion.optionC },
            { label: 'D', value: currentQuestion.optionD },
        ];

        return (
            <View style={styles.container}>
                <View style={styles.header}>
                    <Text variant="titleMedium" style={styles.questionCounter}>
                        Question {currentQuestionIndex + 1} of {questions.length}
                    </Text>
                    <Text variant="bodyMedium" style={styles.answeredCount}>
                        Answered: {answeredCount}/{questions.length}
                    </Text>
                </View>

                <ProgressBar progress={progress} color="#6200EE" style={styles.progressBar} />

                <ScrollView style={styles.content}>
                    <Card style={styles.questionCard} mode="elevated">
                        <Card.Content>
                            <Text variant="headlineSmall" style={styles.questionText}>
                                {currentQuestion.question}
                            </Text>

                            <RadioButton.Group
                                onValueChange={value => handleAnswer(currentQuestion.id, value)}
                                value={answers[currentQuestion.id] || ''}
                            >
                                {options.map((option) => (
                                    <View key={option.label} style={styles.optionContainer}>
                                        <RadioButton.Item
                                            label={`${option.label}. ${option.value}`}
                                            value={option.value}
                                            style={styles.radioButton}
                                            labelStyle={styles.optionLabel}
                                        />
                                    </View>
                                ))}
                            </RadioButton.Group>
                        </Card.Content>
                    </Card>
                </ScrollView>

                <View style={styles.navigationButtons}>
                    <Button
                        mode="outlined"
                        onPress={previousQuestion}
                        disabled={currentQuestionIndex === 0}
                        style={styles.navButton}
                        icon="arrow-left"
                    >
                        Previous
                    </Button>

                    {currentQuestionIndex < questions.length - 1 ? (
                        <Button
                            mode="contained"
                            onPress={nextQuestion}
                            style={styles.navButton}
                            icon="arrow-right"
                            contentStyle={styles.nextButtonContent}
                        >
                            Next
                        </Button>
                    ) : (
                        <Button
                            mode="contained"
                            onPress={submitQuiz}
                            disabled={answeredCount < questions.length}
                            loading={loading}
                            style={styles.navButton}
                            icon="check"
                        >
                            Submit
                        </Button>
                    )}
                </View>
            </View>
        );
    }

    return (
        <View style={styles.centerContainer}>
            <ActivityIndicator size="large" color={theme.colors.primary} />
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
    centerContent: {
        flexGrow: 1,
        justifyContent: 'center',
        padding: 16,
    },
    card: {
        elevation: 4,
    },
    centerCardContent: {
        alignItems: 'center',
        padding: 24,
    },
    title: {
        marginTop: 24,
        marginBottom: 12,
        textAlign: 'center',
        fontWeight: 'bold',
    },
    description: {
        textAlign: 'center',
        marginBottom: 32,
        opacity: 0.7,
    },
    startButton: {
        paddingHorizontal: 32,
        paddingVertical: 6,
    },
    resultTitle: {
        marginTop: 16,
        marginBottom: 24,
        textAlign: 'center',
        fontWeight: 'bold',
    },
    scoreContainer: {
        alignItems: 'center',
        marginVertical: 24,
        padding: 24,
        backgroundColor: '#F5F3FF',
        borderRadius: 16,
        width: '100%',
    },
    scoreText: {
        fontWeight: 'bold',
        color: '#6200EE',
    },
    percentageText: {
        marginTop: 8,
        color: '#6200EE',
    },
    resultButtons: {
        width: '100%',
        gap: 12,
    },
    retryButton: {
        paddingVertical: 6,
    },
    homeButton: {
        paddingVertical: 6,
    },
    header: {
        padding: 16,
        backgroundColor: '#fff',
        elevation: 2,
    },
    questionCounter: {
        fontWeight: 'bold',
        marginBottom: 4,
    },
    answeredCount: {
        opacity: 0.7,
    },
    progressBar: {
        height: 6,
    },
    content: {
        flex: 1,
        padding: 16,
    },
    questionCard: {
        elevation: 4,
        marginBottom: 16,
    },
    questionText: {
        marginBottom: 24,
        fontWeight: 'bold',
        lineHeight: 32,
    },
    optionContainer: {
        marginBottom: 8,
        backgroundColor: '#FAFAFA',
        borderRadius: 8,
        overflow: 'hidden',
    },
    radioButton: {
        paddingVertical: 8,
    },
    optionLabel: {
        fontSize: 16,
    },
    navigationButtons: {
        flexDirection: 'row',
        padding: 16,
        gap: 12,
        backgroundColor: '#fff',
        elevation: 4,
    },
    navButton: {
        flex: 1,
        paddingVertical: 6,
    },
    nextButtonContent: {
        flexDirection: 'row-reverse',
    },
});

export default QuizScreen;
