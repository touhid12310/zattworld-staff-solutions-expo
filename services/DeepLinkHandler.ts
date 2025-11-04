import { Linking } from 'react-native';

export interface DeepLinkData {
  url: string;
  type?: 'internal' | 'external';
}

export class DeepLinkHandler {
  private static instance: DeepLinkHandler;
  private listeners: ((url: string) => void)[] = [];

  public static getInstance(): DeepLinkHandler {
    if (!DeepLinkHandler.instance) {
      DeepLinkHandler.instance = new DeepLinkHandler();
    }
    return DeepLinkHandler.instance;
  }

  public subscribe(callback: (url: string) => void) {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter(listener => listener !== callback);
    };
  }

  public handleDeepLink(url: string) {
    console.log('Deep link received:', url);

    // Notify all listeners
    this.listeners.forEach(listener => {
      try {
        listener(url);
      } catch (error) {
        console.error('Error in deep link listener:', error);
      }
    });
  }

  public async openURL(url: string): Promise<boolean> {
    try {
      const canOpen = await Linking.canOpenURL(url);

      if (canOpen) {
        await Linking.openURL(url);
        return true;
      } else {
        console.error('Cannot open URL:', url);
        return false;
      }
    } catch (error) {
      console.error('Error opening URL:', error);
      return false;
    }
  }

  public isInternalUrl(url: string): boolean {
    const internalDomains = [
      'zattworldsolutions.com',
      'team.zattworldsolutions.com',
      'zattworld.com',
      'www.zattworldsolutions.com',
    ];

    return internalDomains.some(domain => url.includes(domain));
  }

  public shouldOpenInApp(url: string): boolean {
    // URLs that should open in the WebView (internal)
    return this.isInternalUrl(url);
  }

  public shouldOpenExternal(url: string): boolean {
    // URLs that should open in external browser
    const externalPatterns = [
      'mailto:',
      'tel:',
      'sms:',
      'maps:',
      'play.google.com',
      'itunes.apple.com',
    ];

    return externalPatterns.some(pattern => url.includes(pattern));
  }

  public processUrl(url: string): DeepLinkData {
    if (this.shouldOpenInApp(url)) {
      return { url, type: 'internal' };
    } else if (this.shouldOpenExternal(url)) {
      return { url, type: 'external' };
    } else {
      // Default to internal for unknown URLs within zattworldsolutions domain
      return { url, type: this.isInternalUrl(url) ? 'internal' : 'external' };
    }
  }
}

export default DeepLinkHandler.getInstance();
