import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import HomeScreen from '../screens/main/HomeScreen';
import VocabularyScreen from '../screens/main/VocabularyScreen';
import QuizScreen from '../screens/main/QuizScreen';
import ProfileScreen from '../screens/main/ProfileScreen';

export type MainTabParamList = {
    Home: undefined;
    Vocabulary: undefined;
    Quiz: undefined;
    Profile: undefined;
};

const Tab = createBottomTabNavigator<MainTabParamList>();

const MainStack: React.FC = () => {
    return (
        <Tab.Navigator
            screenOptions={{
                tabBarActiveTintColor: '#6200EE',
                tabBarInactiveTintColor: 'gray',
                headerStyle: {
                    backgroundColor: '#6200EE',
                },
                headerTintColor: '#fff',
                headerTitleStyle: {
                    fontWeight: 'bold',
                },
            }}
        >
            <Tab.Screen
                name="Home"
                component={HomeScreen}
                options={{
                    title: 'Daily Vocabulary',
                    tabBarIcon: ({ color, size }) => (
                        <Icon name="home" color={color} size={size} />
                    ),
                }}
            />
            <Tab.Screen
                name="Vocabulary"
                component={VocabularyScreen}
                options={{
                    title: 'Browse Words',
                    tabBarIcon: ({ color, size }) => (
                        <Icon name="book-open-variant" color={color} size={size} />
                    ),
                }}
            />
            <Tab.Screen
                name="Quiz"
                component={QuizScreen}
                options={{
                    title: 'Take Quiz',
                    tabBarIcon: ({ color, size }) => (
                        <Icon name="brain" color={color} size={size} />
                    ),
                }}
            />
            <Tab.Screen
                name="Profile"
                component={ProfileScreen}
                options={{
                    title: 'My Profile',
                    tabBarIcon: ({ color, size }) => (
                        <Icon name="account" color={color} size={size} />
                    ),
                }}
            />
        </Tab.Navigator>
    );
};

export default MainStack;
