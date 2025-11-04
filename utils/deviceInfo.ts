import { Platform, Dimensions, StatusBar } from 'react-native';

export const getDeviceInfo = () => {
  const { width, height } = Dimensions.get('window');

  return {
    platform: Platform.OS,
    version: Platform.Version,
    isTablet: width >= 768,
    screenWidth: width,
    screenHeight: height,
    statusBarHeight: StatusBar.currentHeight || 0,
    isAndroid: Platform.OS === 'android',
    isIOS: Platform.OS === 'ios',
  };
};

export const getPlatformSpecificConfig = () => {
  if (Platform.OS === 'android') {
    return {
      userAgent: 'Mozilla/5.0 (Linux; Android) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/67.0.3396.87 Mobile Safari/537.36',
      intentFilters: [
        {
          action: 'VIEW',
          autoVerify: true,
          data: [
            {
              scheme: 'zattworld',
              host: 'zattworldsolutions.com',
            },
          ],
          category: ['BROWSABLE', 'DEFAULT'],
        },
      ],
      permissions: [
        'android.permission.INTERNET',
        'android.permission.CAMERA',
        'android.permission.ACCESS_FINE_LOCATION',
        'android.permission.READ_EXTERNAL_STORAGE',
        'android.permission.WRITE_EXTERNAL_STORAGE',
        'android.permission.POST_NOTIFICATIONS',
      ],
    };
  }

  return {};
};
