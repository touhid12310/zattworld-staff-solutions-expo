export const APP_CONFIG = {
  NAME: 'Zattworld Solutions',
  WEBSITE_URL: 'https://team.zattworldsolutions.com/',
  WEBSITE_HOST: 'team.zattworldsolutions.com',
  DEEP_LINK_SCHEME: 'zattworld',
  PACKAGE_NAME: 'com.zattworldsolutions.app',
};

export const NOTIFICATION_CONFIG = {
  DEFAULT_CHANNEL_ID: 'default',
  UPDATES_CHANNEL_ID: 'updates',
  PROJECT_ID: 'your-project-id-here', // Replace with actual Expo project ID
};

export const PERMISSIONS = {
  INTERNET: 'android.permission.INTERNET',
  CAMERA: 'android.permission.CAMERA',
  LOCATION: 'android.permission.ACCESS_FINE_LOCATION',
  READ_STORAGE: 'android.permission.READ_EXTERNAL_STORAGE',
  WRITE_STORAGE: 'android.permission.WRITE_EXTERNAL_STORAGE',
  POST_NOTIFICATIONS: 'android.permission.POST_NOTIFICATIONS',
};

export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'No internet connection',
  LOADING_ERROR: 'Failed to load page',
  PERMISSION_DENIED: 'Permission denied',
  DEVICE_ONLY: 'Must use physical device for this feature',
};

export const COLORS = {
  PRIMARY: '#0000ff',
  WHITE: '#ffffff',
  BLACK: '#000000',
  GRAY: '#666666',
  DARK_GRAY: '#333333',
  LOADING_OVERLAY: 'rgba(255, 255, 255, 0.8)',
};

export const WEBVIEW_CONFIG = {
  ALLOW_FILE_ACCESS: true,
  ALLOW_UNIVERSAL_ACCESS: true,
  JAVA_SCRIPT_ENABLED: true,
  DOM_STORAGE_ENABLED: true,
  SCALES_PAGE_TO_FIT: true,
  ALLOWS_BACK_FORWARD: true,
  MIXED_CONTENT_MODE: 'always' as const,
  GEOLOCATION_ENABLED: true,
  INLINE_MEDIA_PLAYBACK: true,
  MEDIA_PLAYBACK_USER_ACTION: false,
};
