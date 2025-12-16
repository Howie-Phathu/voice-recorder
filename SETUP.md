# Setup Instructions

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- Expo Go app on your mobile device (for testing)

## Installation Steps

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the Expo development server:**
   ```bash
   npm start
   ```

3. **Run on your device:**
   - Scan the QR code with Expo Go (iOS) or the Expo app (Android)
   - Or press `i` for iOS simulator / `a` for Android emulator

## Important Notes

### Assets
The app references some asset files in `app.json`:
- `./assets/icon.png` - App icon (1024x1024)
- `./assets/splash.png` - Splash screen
- `./assets/adaptive-icon.png` - Android adaptive icon
- `./assets/favicon.png` - Web favicon

You can create placeholder images or remove these references from `app.json` if not needed for development.

### Permissions
The app will request microphone permissions when first launched. Make sure to grant these permissions for the app to work properly.

### Testing
- Test recording functionality on a physical device for best results
- Emulators may have limited microphone support
- All recordings are stored locally on the device

## Troubleshooting

**Issue: "Module not found"**
- Run `npm install` again
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`

**Issue: "Permission denied"**
- Check device settings to ensure microphone permissions are granted
- Restart the app after granting permissions

**Issue: "Audio not playing"**
- Ensure the audio file was saved correctly
- Check device volume settings
- Try recording a new note to test

