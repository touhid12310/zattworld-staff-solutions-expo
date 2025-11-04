import * as Notifications from 'expo-notifications';
import { Linking, Platform } from 'react-native';
import DeepLinkHandler from './DeepLinkHandler';

// Configure notification handler
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export interface NotificationData {
  url?: string;
  [key: string]: any;
}

export class NotificationService {
  private static instance: NotificationService;

  private constructor() {
    this.initialize();
  }

  public static getInstance(): NotificationService {
    if (!NotificationService.instance) {
      NotificationService.instance = new NotificationService();
    }
    return NotificationService.instance;
  }

  private initialize() {
    // Handle notification received while app is in foreground
    Notifications.addNotificationReceivedListener(this.handleNotificationReceived);

    // Handle notification tapped while app is in foreground or background
    Notifications.addNotificationResponseReceivedListener(this.handleNotificationResponse);

    // Handle app opened from notification when closed
    Notifications.getLastNotificationResponseAsync().then(response => {
      if (response) {
        this.handleNotificationResponse(response);
      }
    });
  }

  private handleNotificationReceived = (notification: Notifications.Notification) => {
    console.log('Notification received in foreground:', notification);
    // You can update UI or show custom in-app notifications here
  };

  private handleNotificationResponse = (response: Notifications.NotificationResponse) => {
    console.log('Notification response:', response);
    const data = response.notification.request.content.data as NotificationData;

    if (data?.url) {
      // Handle deep link
      this.handleDeepLink(data.url);
    }
  };

  private handleDeepLink = (url: string) => {
    console.log('Opening deep link:', url);
    DeepLinkHandler.handleDeepLink(url);
  };

  public async requestPermissions(): Promise<boolean> {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== 'granted') {
      console.log('Failed to get push token for push notification!');
      return false;
    }

    return true;
  }

  public async getPushToken(projectId: string): Promise<string | null> {
    try {
      // Check if project ID is valid (must be a valid UUID)
      const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
      if (!projectId || projectId === 'your-project-id-here' || !uuidRegex.test(projectId)) {
        console.log('Invalid or missing project ID. Please update with a valid Expo project ID.');
        return null;
      }

      const token = await Notifications.getExpoPushTokenAsync({
        projectId: projectId,
      });

      console.log('Push token:', token.data);
      return token.data;
    } catch (error) {
      console.error('Error getting push token:', error);
      return null;
    }
  }

  public async createNotificationChannel() {
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'default',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#FF231F7C',
        sound: 'default',
        description: 'Default notification channel for ZattWorld',
      });

      // Create additional channels for different types of notifications
      await Notifications.setNotificationChannelAsync('updates', {
        name: 'Updates',
        importance: Notifications.AndroidImportance.HIGH,
        vibrationPattern: [0, 100, 200, 300],
        lightColor: '#FF0000',
        sound: 'default',
        description: 'Notifications for app updates and news',
      });
    }
  }

  public async scheduleLocalNotification(
    title: string,
    body: string,
    data?: NotificationData,
    delay?: number
  ) {
    let identifier: string;

    if (delay && delay > 0) {
      identifier = await Notifications.scheduleNotificationAsync({
        content: {
          title,
          body,
          data: data || {},
          sound: 'default',
        },
        trigger: {
          seconds: delay,
        },
      });
    } else {
      await Notifications.scheduleNotificationAsync({
        content: {
          title,
          body,
          data: data || {},
          sound: 'default',
        },
        trigger: null,
      });
      identifier = 'immediate';
    }

    console.log('Notification scheduled with ID:', identifier);
    return identifier;
  }

  public async cancelAllNotifications() {
    await Notifications.cancelAllScheduledNotificationsAsync();
    console.log('All notifications cancelled');
  }

  public async cancelNotification(identifier: string) {
    await Notifications.cancelScheduledNotificationAsync(identifier);
    console.log('Notification cancelled:', identifier);
  }
}

export default NotificationService.getInstance();
