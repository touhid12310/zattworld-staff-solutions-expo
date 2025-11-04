# ZattWorld Android App

A React Native WebView Android application built with Expo, featuring push notifications and deep linking support.

## Features

### Core WebView
- Full-featured WebView component with website integration
- Network connectivity detection with offline page
- Pull-to-refresh functionality
- JavaScript injection support
- File upload handling (camera and gallery)
- Geolocation API access
- Error handling and retry mechanisms

### Push Notifications
- Expo Push Notification service integration
- Foreground, background, and closed app notification handling
- Deep linking from notifications
- Custom notification channels
- Notification permissions management

### Advanced Features
- Back button navigation handling
- Loading indicators and progress bars
- Custom error screens
- Deep linking support
- External link handling
- Mixed content support

## Project Structure

```
ZattWorld/
├── App.tsx                          # Main application component
├── app.json                         # Expo app configuration
├── eas.json                         # EAS Build configuration
├── assets/                          # App icons and splash screens
│   ├── icon.png
│   ├── adaptive-icon.png
│   ├── splash-icon.png
│   └── favicon.png
├── services/                        # Service modules
│   ├── NotificationService.ts       # Push notification service
│   ├── NotificationListeners.ts     # Notification event listeners
│   └── DeepLinkHandler.ts          # Deep link handling service
├── package.json                     # Dependencies and scripts
└── EXPO_NOTIFICATIONS_SETUP.md     # Detailed setup guide
```

## Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Android device (for testing push notifications)

### Installation

1. **Install dependencies**:
```bash
cd ZattWorld
npm install
```

2. **Start the development server**:
```bash
npm run android
```

Or use Expo CLI:
```bash
npx expo start --android
```

3. **Run on device**:
- Scan the QR code with Expo Go app (Android)
- Or press 'a' to run on Android emulator

## Configuration

### App Settings

Edit `app.json` to modify:
- App name and package name
- Permissions
- Deep link schemes
- Notification settings

**Important**: Update the project ID in `App.tsx`:
```typescript
const token = await NotificationService.getPushToken('your-project-id-here');
```

Replace `'your-project-id-here'` with your actual Expo project ID.

### Website Configuration

The WebView loads: `http://team.zattworldsolutions.com/`

To change this, edit `App.tsx`:
```typescript
const WEBSITE_URL = 'http://team.zattworldsolutions.com/';
const WEBSITE_HOST = 'team.zattworldsolutions.com';
```

## Building for Production

### Using EAS Build

1. **Install EAS CLI**:
```bash
npm install -g @expo/eas-cli
```

2. **Login to Expo**:
```bash
eas login
```

3. **Initialize EAS**:
```bash
eas build:configure
```

4. **Create a build**:
```bash
# For preview
eas build --platform android --profile preview

# For production
eas build --platform android --profile production
```

5. **Download and install** the APK from the build link

## Push Notifications

### Setup Guide

See [EXPO_NOTIFICATIONS_SETUP.md](./EXPO_NOTIFICATIONS_SETUP.md) for comprehensive instructions.

### Quick Setup

1. Get your Expo project ID from [expo.dev](https://expo.dev)
2. Update the project ID in `App.tsx`
3. Build and install the app on your device
4. Get the device push token from console logs
5. Send test notifications

### Sending Test Notifications

**Using cURL**:
```bash
curl -X POST "https://expo.dev/v2/push/send" \
  -H "Content-Type: application/json" \
  -d '{
    "to": "YOUR_DEVICE_PUSH_TOKEN",
    "title": "ZattWorld",
    "body": "Hello from ZattWorld!",
    "data": {
      "url": "http://team.zattworldsolutions.com/"
    }
  }'
```

**Using Expo Push Tool**:
- Visit [expo.dev/notifications](https://expo.dev/notifications)
- Select your project
- Enter device token and send

## Deep Linking

The app supports deep linking from notifications:

1. Notifications with `data.url` will trigger navigation
2. Internal URLs (zattworldsolutions.com) open in the WebView
3. External URLs open in the device's default browser

### Testing Deep Links

Send a notification with a URL:
```bash
curl -X POST "https://expo.dev/v2/push/send" \
  -H "Content-Type: application/json" \
  -d '{
    "to": "YOUR_PUSH_TOKEN",
    "title": "New Content",
    "body": "Tap to view",
    "data": {
      "url": "http://team.zattworldsolutions.com/about"
    }
  }'
```

## Permissions

The app requires the following Android permissions:

- **INTERNET**: WebView internet access
- **CAMERA**: Camera access for file uploads
- **ACCESS_FINE_LOCATION**: Geolocation API
- **READ_EXTERNAL_STORAGE**: File uploads from gallery
- **WRITE_EXTERNAL_STORAGE**: File downloads
- **POST_NOTIFICATIONS**: Push notifications (Android 13+)

All permissions are configured in `app.json`.

## Development

### Running Tests

```bash
# Run TypeScript checking
npx tsc --noEmit

# Run linting
npx eslint .

# Test on different devices
npx expo start --android
```

### Debugging

1. **View logs**:
```bash
# Metro bundler logs
npx expo start --android

# Android device logs
adb logcat
```

2. **Debug WebView**:
- Enable remote debugging in Chrome: `chrome://inspect`
- Use React Native Debugger for Redux/state inspection

3. **Debug Push Notifications**:
- Check console logs for push token
- Use Expo push notification tool
- Check notification payload structure

## Troubleshooting

### Common Issues

**App won't start**:
- Ensure all dependencies are installed: `npm install`
- Clear Metro cache: `npx expo start --clear`
- Rebuild the app

**WebView not loading**:
- Check network connectivity
- Verify the website URL is accessible
- Check for JavaScript errors in console

**Push notifications not working**:
- Must use a physical device (not emulator)
- Ensure permissions are granted
- Check the push token is valid
- Verify project ID is correct

**Build fails**:
- Check `app.json` for syntax errors
- Run: `eas build --clear-cache`
- Ensure EAS CLI is up to date: `npm install -g @expo/eas-cli`

### Useful Commands

```bash
# Start development server
npx expo start

# Clear Metro cache
npx expo start --clear

# Build for Android
eas build --platform android

# View build logs
eas build:view <BUILD_ID>

# Check credentials
eas credentials
```

## Scripts

- `npm start` - Start Expo development server
- `npm run android` - Run on Android
- `npm run ios` - Run on iOS (requires macOS)
- `npm run web` - Run on web
- `eas build` - Build for production
- `eas build --profile preview` - Build preview version

## Dependencies

Main packages:
- `react-native-webview` - WebView component
- `expo-notifications` - Push notifications
- `@react-native-community/netinfo` - Network status
- `@react-native-async-storage/async-storage` - Local storage
- `expo-device` - Device information
- `expo-camera` - Camera access

See `package.json` for complete list.

## Environment Variables

No environment variables required for basic setup.

For production push notifications, you may need to configure:
- `EXPO_PUBLIC_API_URL` - Your API server URL
- Firebase credentials for advanced notification features

## Contributing

1. Create a feature branch
2. Make changes
3. Test thoroughly
4. Submit a pull request

## License

Proprietary - ZattWorld Solutions

## Support

For issues:
1. Check [EXPO_NOTIFICATIONS_SETUP.md](./EXPO_NOTIFICATIONS_SETUP.md)
2. Review Expo documentation: https://docs.expo.dev/
3. Check React Native WebView docs: https://github.com/react-native-webview/react-native-webview

## Version History

- **v1.0.0** - Initial release
  - WebView integration
  - Push notifications
  - Deep linking
  - Network detection
  - Pull-to-refresh
  - File uploads and camera access
