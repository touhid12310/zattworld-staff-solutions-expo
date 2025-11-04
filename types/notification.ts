import * as Notifications from 'expo-notifications';

export interface NotificationPayload {
  title?: string;
  body?: string;
  data?: {
    url?: string;
    type?: string;
    [key: string]: any;
  };
  sound?: string;
  icon?: string;
  color?: string;
  badge?: number;
}

export interface PushTokenResponse {
  data: string;
  type: string;
}

export interface NotificationResponse extends Notifications.NotificationResponse {
  notification: {
    request: {
      content: {
        title?: string;
        body?: string;
        data?: {
          url?: string;
          type?: string;
          [key: string]: any;
        };
      };
    };
  };
}

export interface ScheduledNotification extends Notifications.ScheduledNotification {
  identifier: string;
  content: {
    title: string;
    body: string;
    data?: any;
    sound?: string;
  };
  trigger: {
    seconds?: number;
    repeats?: boolean;
  } | null;
}
