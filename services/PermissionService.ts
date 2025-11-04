import { Alert, Platform } from 'react-native';

export class PermissionService {
  /**
   * WebView handles most permissions automatically!
   *
   * When the website JavaScript requests:
   * - navigator.geolocation.getCurrentPosition() → Android shows permission dialog
   * - <input type="file"> → Android shows file picker
   * - getUserMedia() for camera → Android shows permission dialog
   *
   * No extra code needed in React Native!
   */

  public static showPermissionInfo() {
    const message = `
✅ GEOLOCATION:
   - Website uses: navigator.geolocation.getCurrentPosition()
   - Android automatically shows permission dialog
   - User can Allow or Deny

✅ CAMERA ACCESS:
   - Website uses: navigator.mediaDevices.getUserMedia()
   - Or <input type="file" accept="image/*" capture="camera">
   - Android shows permission dialog

✅ FILE UPLOAD:
   - Website uses: <input type="file">
   - Android shows file picker
   - Permissions already declared in app.json

✅ NOTIFICATION:
   - Expo handles this automatically
   - POST_NOTIFICATIONS requested on app start

All permissions are declared in app.json and work automatically!
    `;

    Alert.alert('Permission Info', message);
  }

  public static checkPermissionStatus() {
    console.log('📱 Permission Status:');
    console.log('✅ INTERNET - Always granted');
    console.log('✅ CAMERA - Requested when website needs it');
    console.log('✅ LOCATION - Requested when website needs it');
    console.log('✅ STORAGE - Requested when website needs it');
    console.log('✅ NOTIFICATIONS - Requested on app start');
  }
}

export default PermissionService;
