# Expo Push Notifications Setup Guide

## Overview
This guide will help you set up push notifications for the ZattWorld Android app using Expo's Push Notification service.

## Prerequisites
1. Node.js (v14 or higher)
2. Expo CLI (`npm install -g expo-cli`)
3. EAS CLI (`npm install -g @expo/eas-cli`)
4. Physical Android device for testing (simulators cannot receive push notifications)
5. Expo account (free tier works)

## Step 1: Install Required Dependencies

Make sure the following packages are installed:
```bash
npm install react-native-webview @react-native-async-storage/async-storage @react-native-community/netinfo expo-notifications expo-device expo-camera
```

## Step 2: Configure app.json

Your `app.json` should include the `expo-notifications` plugin and required permissions:

```json
{
  "expo": {
    "name": "ZattWorld",
    "slug": "ZattWorld",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "userInterfaceStyle": "light",
    "newArchEnabled": true,
    "scheme": "zattworld",
    "android": {
      "package": "com.zattworldsolutions.app",
      "permissions": [
        "android.permission.INTERNET",
        "android.permission.CAMERA",
        "android.permission.ACCESS_FINE_LOCATION",
        "android.permission.POST_NOTIFICATIONS"
      ],
      "intentFilters": [
        {
          "action": "VIEW",
          "autoVerify": true,
          "data": [
            {
              "scheme": "zattworld",
              "host": "zattworldsolutions.com"
            }
          ],
          "category": [
            "BROWSABLE",
            "DEFAULT"
          ]
        }
      ]
    },
    "plugins": [
      "expo-notifications"
    ]
  }
}
```

## Step 3: Install EAS CLI and Login

```bash
# Install EAS CLI
npm install -g @expo/eas-cli

# Login to your Expo account
eas login
```

## Step 4: Initialize EAS Build

```bash
# Navigate to project directory
cd ZattWorld

# Initialize EAS Build
eas build:configure
```

This creates an `eas.json` file with build profiles.

## Step 5: Set up EAS Project

```bash
# Create a new EAS project (or link to existing one)
eas build:create
```

You'll be prompted to:
1. Log in to Expo (if not already logged in)
2. Choose or create a project
3. This will update your `app.json` with a `projectId`

## Step 6: Configure Push Notification Credentials

### For Development/Testing:

1. **No additional setup needed!** Expo handles push certificates automatically in development mode.

### For Production (Google Cloud):

If you need to send push notifications outside of Expo's service or want more control:

1. **Create a Firebase project**:
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a new project or select existing one
   - Add an Android app with package name: `com.zattworldsolutions.app`

2. **Download google-services.json**:
   - Download the `google-services.json` file
   - Place it in your project root directory

3. **Configure EAS secrets**:
   ```bash
   eas secret:put --scope project --name GOOGLE_SERVICES_JSON --value '{"type":"service_account","project_id":"...","private_key_id":"...","private_key":"...","client_email":"...","client_id":"...","auth_uri":"...","token_uri":"...","auth_provider_x509_cert_url":"...","client_x509_cert_url":"..."}'
   ```

## Step 7: Build the Android App

### Development Build:
```bash
eas build --platform android --profile development
```

### Preview Build (for testing):
```bash
eas build --platform android --profile preview
```

### Production Build:
```bash
eas build --platform android --profile production
```

**Note**: Use EAS Build on a CI/CD platform or your local machine. The build process takes 15-45 minutes depending on complexity.

## Step 8: Install and Test on Device

1. **Install the EAS Build app**:
   - Download the build from the link provided by EAS
   - Install it on your Android device

2. **Run in Development**:
   ```bash
   npx expo start --android
   ```
   Scan the QR code with Expo Go app

## Step 9: Testing Push Notifications

### Method 1: Using Expo's Push Notification Tool

1. Go to [Expo Push Notifications Tool](https://expo.dev/notifications)
2. Select your project
3. Enter your device's Expo push token
4. Send a test notification

### Method 2: Using Expo CLI

```bash
# Start the app
npx expo start

# In another terminal, send a push notification
eas credentials
```

### Method 3: Using Code

Add this to your app to get the push token:

```javascript
import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';

async function getPushToken() {
  if (!Device.isDevice) {
    alert('Must use physical device for Push Notifications');
    return;
  }

  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  if (finalStatus !== 'granted') {
    alert('Failed to get push token for push notification!');
    return;
  }

  const token = await Notifications.getExpoPushTokenAsync({
    projectId: 'your-project-id',
  });

  console.log('Push token:', token.data);
  return token.data;
}
```

### Method 4: Using cURL

Send a POST request to Expo's push API:

```bash
curl -X POST "https://expo.dev/v2/push/send" \
  -H "Content-Type: application/json" \
  -d '{
    "to": "YOUR_PUSH_TOKEN_HERE",
    "title": "Hello from ZattWorld",
    "body": "This is a test notification",
    "data": {
      "url": "http://team.zattworldsolutions.com/"
    }
  }'
```

## Step 10: Deep Linking Setup

The app is configured to handle deep links from notifications. When a notification contains a `data.url` field, it will:

1. Check if the URL is internal (zattworldsolutions.com domain)
2. If internal: Navigate to that URL in the WebView
3. If external: Open in the device's default browser

### Testing Deep Links:

Send a notification with URL data:

```bash
curl -X POST "https://expo.dev/v2/push/send" \
  -H "Content-Type: application/json" \
  -d '{
    "to": "YOUR_PUSH_TOKEN_HERE",
    "title": "New Content Available",
    "body": "Click to view the latest updates",
    "data": {
      "url": "http://team.zattworldsolutions.com/some-page"
    }
  }'
```

## Step 11: Notification Channels (Android 8.0+)

Android requires notification channels. The app creates these automatically:

- **Default Channel**: For general notifications
- **Updates Channel**: For app updates and news

Channels are created in `NotificationService.ts` when the app starts.

## Step 12: Production Checklist

Before going to production:

- [ ] Replace `'your-project-id-here'` with actual project ID from EAS
- [ ] Test notifications on multiple devices
- [ ] Verify deep links work correctly
- [ ] Test app behavior when in foreground, background, and closed
- [ ] Ensure notification permissions are requested properly
- [ ] Test with different notification types (data, local, scheduled)
- [ ] Configure notification sound and vibration
- [ ] Set up proper notification categories

## Troubleshooting

### Common Issues:

**1. Notifications not working**
- Ensure you're using a physical device (not emulator)
- Check that permissions are granted
- Verify the push token is valid and recent

**2. App crashes when receiving notifications**
- Check Android logs: `adb logcat`
- Ensure `NotificationService` is properly initialized
- Verify notification data structure

**3. Deep links not working**
- Verify the deep link URL format
- Check intent filters in `app.json`
- Ensure the scheme matches your app

**4. Build fails**
- Run `eas build --clear-cache`
- Check `app.json` for syntax errors
- Ensure all dependencies are compatible

**5. Permission issues**
- Android 13+ requires explicit permission for notifications
- Location permissions require runtime requests
- Camera permissions need special handling

### Debug Commands:

```bash
# View build logs
eas build:view <BUILD_ID>

# Clear build cache
eas build --clear-cache

# Check credentials
eas credentials

# Validate app.json
eas build:validate
```

## API Reference

### Sending Push Notifications

```javascript
const response = await fetch('https://expo.dev/v2/push/send', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify([
    {
      to: 'push-token-here',
      sound: 'default',
      title: 'Title',
      body: 'Message body',
      data: {
        url: 'http://team.zattworldsolutions.com/'
      },
      icon: 'https://example.com/icon.png',
      color: '#FF0000',
    },
  ]),
});
```

### Notification Data Structure

```typescript
interface NotificationData {
  url?: string;
  type?: string;
  [key: string]: any;
}
```

## Security Best Practices

1. **Never expose push tokens** in client-side code
2. **Validate notification payloads** on your server
3. **Use HTTPS** for all API calls
4. **Sanitize notification content** before displaying
5. **Implement rate limiting** for notification sending
6. **Use authentication** for notification-triggered actions

## Support

For issues:
- Check [Expo Documentation](https://docs.expo.dev/push-notifications/overview/)
- Visit [Expo Forums](https://forums.expo.dev/)
- Review [Android Developer Documentation](https://developer.android.com/guide/topics/ui/notifiers/notifications)

## Additional Resources

- [Expo Push Notifications Docs](https://docs.expo.dev/push-notifications/overview/)
- [EAS Build Documentation](https://docs.expo.dev/build/introduction/)
- [React Native WebView Documentation](https://github.com/react-native-webview/react-native-webview)
- [Android Notification Best Practices](https://developer.android.com/design/patterns/notifications)
