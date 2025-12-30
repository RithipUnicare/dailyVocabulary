# Daily Vocabulary App 📚

A beautiful React Native mobile application for learning English vocabulary with Tamil meanings. Features daily words, quizzes, progress tracking, and more!

## ✨ Features

### 🔐 Authentication
- Secure login and signup with JWT tokens
- Persistent authentication with AsyncStorage
- Mobile number-based authentication

### 📖 Vocabulary Learning
- Browse all vocabulary words
- Search and filter by difficulty (Easy, Medium, Hard)
- View Tamil meanings (தமிழ் பொருள்)
- Example sentences for each word
- Mark words as learned
- Category-based organization

### 📅 Daily Word
- Get a new word every day
- Tamil translation included
- Example usage in sentences

### 🧠 Interactive Quiz
- Test your vocabulary knowledge
- Multiple choice questions
- Progress tracking during quiz
- Detailed results with percentage
- Best score tracking

### 📊 Progress Tracking
- Track learned words count
- Monitor quiz attempts
- View your best scores
- Visual statistics dashboard

### 👤 User Profile
- View personal information
- See learning statistics
- Manage account settings

## 🚀 Technology Stack

- **Framework:** React Native 0.83.1
- **Language:** TypeScript
- **Navigation:** React Navigation 7.x
- **UI Library:** React Native Paper 5.x
- **Icons:** React Native Vector Icons
- **HTTP Client:** Axios
- **State Management:** React Context API
- **Storage:** AsyncStorage
- **Splash Screen:** React Native Bootsplash

## 📱 Screenshots

_Beautiful Material Design UI with Tamil language support!_

## 🛠️ Setup and Installation

### Prerequisites
- Node.js >= 20
- React Native development environment
- Android Studio (for Android) or Xcode (for iOS)

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd dailyVocabulary
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install iOS dependencies** (macOS only)
   ```bash
   cd ios && pod install && cd ..
   ```

4. **Run the app**
   
   For Android:
   ```bash
   npm run android
   ```
   
   For iOS:
   ```bash
   npm run ios
   ```

## 🔧 Configuration

### API Base URL
Update the base URL in `src/services/apiClient.ts`:
```typescript
const BASE_URL = 'https://app.undefineddevelopers.online/daytoday';
```

### Test Credentials
- **Mobile Number:** 9999999999
- **Password:** superadmin123

## 📂 Project Structure

```
dailyVocabulary/
├── android/                 # Android native code
├── ios/                     # iOS native code
├── src/
│   ├── context/            # React Context (Auth)
│   ├── navigation/         # Navigation configuration
│   ├── screens/            # All app screens
│   │   ├── auth/          # Login, Signup
│   │   └── main/          # Home, Vocabulary, Quiz, Profile
│   ├── services/           # API services
│   │   ├── apiClient.ts
│   │   ├── authService.ts
│   │   ├── vocabularyService.ts
│   │   ├── quizService.ts
│   │   ├── progressService.ts
│   │   └── ...
│   └── types/              # TypeScript type definitions
├── assets/                  # Images, logos, splash screens
├── App.tsx                  # Root component
└── package.json
```

## 🎨 Design Philosophy

- **Material Design** principles for consistent UI
- **Tamil language support** for accessibility
- **Color-coded elements** for better UX (difficulty badges, stats)
- **Responsive layouts** that work on all screen sizes
- **Pull-to-refresh** on all data screens
- **Loading states** for better user feedback
- **Empty states** with helpful messages

## 📚 API Endpoints

All endpoints are documented in `API_IMPLEMENTATION.md`:
- `/auth/signup` - User registration
- `/auth/login` - User authentication
- `/user/profile` - Get user details
- `/vocabulary` - Get all words
- `/vocabulary/:id/meaning` - Get word meaning
- `/quiz/start` - Start a quiz
- `/quiz/submit` - Submit quiz answers
- `/progress` - Get learning progress
- `/progress/word/:id` - Mark word as learned
- `/daily-word` - Get word of the day
- `/sentence/generate` - Generate sentences

## 🔐 Security

- JWT token-based authentication
- Secure token storage with AsyncStorage
- Automatic token inclusion in API requests
- Token refresh handling on 401 errors
- Secure logout with token cleanup

## 🌟 Key Features Implemented

✅ Complete authentication flow  
✅ Vocabulary browser with search and filters  
✅ Interactive quiz system  
✅ Progress tracking and statistics  
✅ User profile management  
✅ Daily word feature  
✅ Beautiful splash screen  
✅ Tamil language support  
✅ Material Design UI  
✅ TypeScript for type safety  

## 📖 Documentation

- **API Implementation:** See `API_IMPLEMENTATION.md`
- **Bootsplash Setup:** See `BOOTSPLASH_IMPLEMENTATION.md`
- **Postman Collection:** Import the provided collection for API testing

## 🤝 Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is private and proprietary.

## 👨‍💻 Developer

Developed with ❤️ for Tamil vocabulary learners

## 🐛 Known Issues

None currently. Report issues in the issue tracker.

## 🗺️ Roadmap

- [ ] Sentence generator UI
- [ ] Offline mode support
- [ ] Push notifications for daily words
- [ ] Social sharing features
- [ ] Leaderboards
- [ ] Achievements system
- [ ] Word pronunciation audio
- [ ] Dark mode theme

## 📞 Support

For support, please contact the development team.

---

**Last Updated:** December 30, 2025  
**Version:** 1.0.0  
**React Native Version:** 0.83.1
