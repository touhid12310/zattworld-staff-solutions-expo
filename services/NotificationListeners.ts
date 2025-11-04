import { AppState, AppStateStatus } from 'react-native';
import * as Notifications from 'expo-notifications';
import NotificationService, { NotificationData } from './NotificationService';
import DeepLinkHandler from './DeepLinkHandler';

export class NotificationListeners {
  private appStateSubscription: any;
  private notificationSubscription: any;
  private notificationResponseSubscription: any;

  constructor() {
    this.initialize();
  }

  private initialize() {
    // Listen for app state changes
    this.appStateSubscription = AppState.addEventListener(
      'change',
      this.handleAppStateChange
    );

    // Listen for foreground notifications
    this.notificationSubscription = Notifications.addNotificationReceivedListener(
      (notification) => {
        this.handleForegroundNotification(notification);
      }
    );

    // Listen for notification responses (when user taps notification)
    this.notificationResponseSubscription = Notifications.addNotificationResponseReceivedListener(
      (response) => {
        this.handleNotificationTap(response);
      }
    );
  }

  private handleAppStateChange = (nextAppState: AppStateStatus) => {
    console.log('App state changed to:', nextAppState);

    if (nextAppState === 'active') {
      // App became active - perform any necessary actions
      this.handleAppActivated();
    } else if (nextAppState === 'background') {
      // App went to background
      this.handleAppBackgrounded();
    }
  };

  private handleForegroundNotification = (notification: Notifications.Notification) => {
    console.log('Foreground notification received:', notification);

    const data = notification.request.content.data as NotificationData;
    const title = notification.request.content.title;
    const body = notification.request.content.body;

    // You can display a custom UI component here instead of using the default notification
    console.log('Notification title:', title);
    console.log('Notification body:', body);
    console.log('Notification data:', data);
  };

  private handleNotificationTap = (response: Notifications.NotificationResponse) => {
    console.log('Notification tapped:', response);

    const data = response.notification.request.content.data as NotificationData;

    // Handle the notification tap based on data
    if (data?.url) {
      // Navigate to URL or handle deep link
      DeepLinkHandler.handleDeepLink(data.url);
    }

    // You can also trigger any other actions here
    console.log('Notification action type:', response.actionIdentifier);
  };

  private handleAppActivated() {
    console.log('App activated from background/closed state');
    // Clear notification badge if needed
    Notifications.setBadgeCountAsync(0);
  }

  private handleAppBackgrounded() {
    console.log('App backgrounded');
    // Save any necessary state or perform cleanup
  }

  public cleanup() {
    this.appStateSubscription?.remove();
    this.notificationSubscription?.remove();
    this.notificationResponseSubscription?.remove();
    console.log('Notification listeners cleaned up');
  }
}

export default NotificationListeners;
