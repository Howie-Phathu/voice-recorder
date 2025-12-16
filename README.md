# Voice Journal - React Native Audio Recorder App

A comprehensive digital journal app for voice recording with full CRUD functionality.

## Features

### ✅ Core Requirements
- **Recording Functionality**: Record audio notes using device microphone
- **List of Voice Notes**: Display recorded notes with date and time
- **Playback Functionality**: Play back recorded voice notes with progress tracking
- **Delete Functionality**: Delete unwanted voice notes
- **Create New Voice Note**: Easy-to-use recording interface
- **Storage Management**: Efficient local storage for voice notes
- **User Interface**: Modern, user-friendly interface
- **Permissions Handling**: Proper microphone and storage permissions

### ✅ Additional Features
- **Search Functionality**: Search through voice notes by title, date, or time
- **Settings Screen**: Customize recording quality and playback speed
- **Feedback & Support**: Contact support and submit feedback
- **Offline Functionality**: All features work offline
- **Progress Tracking**: Visual progress bar during playback

## Installation

1. Install dependencies:
```bash
npm install
```

2. For iOS, install pods:
```bash
cd ios && pod install && cd ..
```

3. Start the development server:
```bash
npm start
```

4. Run on your device:
- iOS: `npm run ios`
- Android: `npm run android`

## Project Structure

```
rec/
├── App.js                 # Main app component
├── src/
│   ├── components/
│   │   ├── VoiceNotesList.js    # Main list screen
│   │   ├── VoiceNoteItem.js     # Individual note item
│   │   ├── RecordingScreen.js   # Recording interface
│   │   ├── SettingsScreen.js    # Settings screen
│   │   └── FeedbackScreen.js    # Feedback & support
│   └── utils/
│       ├── storage.js           # Storage utilities
│       └── permissions.js       # Permission handling
├── package.json
└── app.json
```

## Usage

1. **Recording**: Tap the red microphone button to start recording. Tap again to stop.
2. **Saving**: After stopping, tap "Save" to save your recording.
3. **Playback**: Tap "Play" on any voice note to listen to it.
4. **Search**: Use the search bar to find specific notes.
5. **Delete**: Tap the trash icon to delete a note.
6. **Settings**: Access settings from the header to customize recording quality and playback speed.

## Permissions

The app requires the following permissions:
- **Microphone**: To record audio
- **Storage**: To save and retrieve recordings

Permissions are requested automatically when the app starts.

## Technologies Used

- React Native (Expo)
- Expo AV (Audio recording and playback)
- Expo File System (File management)
- AsyncStorage (Metadata storage)
- React Native Vector Icons

## Notes

- Recordings are stored locally on the device
- The app works completely offline
- All recordings are saved in the app's document directory
- Metadata (titles, dates, etc.) is stored using AsyncStorage

## Future Enhancements (Optional Features)

- Cloud backup and restore functionality
- Export recordings
- Share recordings
- Recording categories/tags
- Dark mode support

## License

This project is created for educational purposes.

