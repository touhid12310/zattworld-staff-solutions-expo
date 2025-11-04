import React, { useState, useRef, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  BackHandler,
  Platform,
  StatusBar
} from 'react-native';
import { WebView } from 'react-native-webview';
import NetInfo from '@react-native-community/netinfo';
import * as Device from 'expo-device';
import NotificationService from './services/NotificationService';
import NotificationListeners from './services/NotificationListeners';
import DeepLinkHandler from './services/DeepLinkHandler';
import { PROJECT_CONFIG } from './config';

const WEBSITE_URL = PROJECT_CONFIG.WEBSITE_URL;
const WEBSITE_HOST = 'team.zattworldsolutions.com';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isConnected, setIsConnected] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [currentUrl, setCurrentUrl] = useState(WEBSITE_URL);
  const loadingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const webviewRef = useRef<WebView>(null);

  // Handle back button press
  useEffect(() => {
    const backAction = () => {
      if (webviewRef.current) {
        webviewRef.current.goBack();
        return true;
      }
      return false;
    };

    const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction);
    return () => backHandler.remove();
  }, []);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (loadingTimeoutRef.current) {
        clearTimeout(loadingTimeoutRef.current);
      }
    };
  }, []);

  // Network connectivity monitoring
  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsConnected(state.isConnected ?? false);
      if (!state.isConnected) {
        setHasError(true);
      }
    });

    // Initial check
    NetInfo.fetch().then(state => {
      setIsConnected(state.isConnected ?? false);
    });

    return () => unsubscribe();
  }, []);

  // Initialize notification service and listeners
  useEffect(() => {
    initializeNotifications();
  }, []);

  // Handle deep links from notifications
  useEffect(() => {
    const unsubscribe = DeepLinkHandler.subscribe((url: string) => {
      console.log('Deep link received in App:', url);
      if (DeepLinkHandler.shouldOpenInApp(url)) {
        // Navigate to the URL in the WebView
        setCurrentUrl(url);
        setHasError(false);
        if (webviewRef.current) {
          webviewRef.current.reload();
        }
      } else {
        // Open in external browser
        DeepLinkHandler.openURL(url);
      }
    });

    return unsubscribe;
  }, []);

  const initializeNotifications = async () => {
    try {
      // Request notification permissions
      const hasPermission = await NotificationService.requestPermissions();

      if (hasPermission && Device.isDevice) {
        // Get push token
        const token = await NotificationService.getPushToken(PROJECT_CONFIG.PROJECT_ID);
        console.log('Push notification token:', token);
        // Don't block app loading if push token fails
      } else if (Device.isDevice) {
        console.log('Notification permissions not granted');
      } else {
        console.log('Must use physical device for push notifications');
      }

      // Create notification channels for Android
      await NotificationService.createNotificationChannel();

      // Initialize notification listeners
      new NotificationListeners();
    } catch (error) {
      console.error('Error initializing notifications:', error);
      // Don't throw - let app continue loading
    }
  };

  const handleRetry = () => {
    setHasError(false);
    setIsLoading(true);
    if (webviewRef.current) {
      webviewRef.current.reload();
    }
  };

  const handleLoadStart = () => {
    setHasError(false);
    // Set a timeout to force loading to stop after 30 seconds
    if (loadingTimeoutRef.current) {
      clearTimeout(loadingTimeoutRef.current);
    }
    loadingTimeoutRef.current = setTimeout(() => {
      setIsLoading(false);
    }, 30000);
  };

  const handleLoadEnd = () => {
    setIsLoading(false);
    if (loadingTimeoutRef.current) {
      clearTimeout(loadingTimeoutRef.current);
      loadingTimeoutRef.current = null;
    }
  };

  const handleError = () => {
    setHasError(true);
    setIsLoading(false);
    if (loadingTimeoutRef.current) {
      clearTimeout(loadingTimeoutRef.current);
      loadingTimeoutRef.current = null;
    }
  };

  // Custom HTML for offline page
  const OfflinePage = () => (
    <View style={styles.offlineContainer}>
      <Text style={styles.offlineIcon}>📱</Text>
      <Text style={styles.offlineTitle}>No Internet Connection</Text>
      <Text style={styles.offlineText}>
        {isConnected ? 'Unable to load the page' : 'Please check your internet connection'}
      </Text>
      <TouchableOpacity style={styles.retryButton} onPress={handleRetry}>
        <Text style={styles.retryButtonText}>Retry</Text>
      </TouchableOpacity>
    </View>
  );

  if (!isConnected) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" />
        <OfflinePage />
      </View>
    );
  }

  if (hasError) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" />
        <OfflinePage />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <WebView
        ref={webviewRef}
        source={{ uri: currentUrl }}
        style={styles.webview}
        onLoadStart={handleLoadStart}
        onLoadEnd={handleLoadEnd}
        onError={handleError}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={true}
        scalesPageToFit={true}
        allowsBackForwardNavigationGestures={true}
        mixedContentMode="always"
        originWhitelist={['http://*', 'https://*']}
        allowFileAccess={true}
        allowUniversalAccessFromFileURLs={true}
        onShouldStartLoadWithRequest={(request) => {
          // Handle external links
          if (request.url.startsWith('http') && !request.url.includes(WEBSITE_HOST)) {
            Alert.alert(
              'Open in Browser',
              'Do you want to open this link in your browser?',
              [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Open', onPress: () => console.log('Open in browser:', request.url) }
              ]
            );
            return false;
          }
          return true;
        }}
        geolocationEnabled={true}
        allowsInlineMediaPlayback={true}
        mediaPlaybackRequiresUserAction={false}
        injectedJavaScript={`
          (function() {
            // Inject custom JavaScript here
            console.log('WebView loaded successfully');
            // Example: Hide elements or modify page behavior
            // document.querySelector('header').style.display = 'none';
          })();
        `}
        renderError={(error) => (
          <View style={styles.errorContainer}>
            <Text style={styles.errorIcon}>⚠️</Text>
            <Text style={styles.errorTitle}>Failed to load page</Text>
            <Text style={styles.errorText}>{error}</Text>
            <TouchableOpacity style={styles.retryButton} onPress={handleRetry}>
              <Text style={styles.retryButtonText}>Try Again</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  webview: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
  },
  offlineContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  offlineIcon: {
    fontSize: 64,
    marginBottom: 20,
  },
  offlineTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  offlineText: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 30,
    color: '#666',
  },
  retryButton: {
    backgroundColor: '#0000ff',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  errorIcon: {
    fontSize: 64,
    marginBottom: 20,
  },
  errorTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  errorText: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 30,
    color: '#666',
    paddingHorizontal: 20,
  },
});
