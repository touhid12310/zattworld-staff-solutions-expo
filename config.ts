/**
 * Configuration file for ZattWorld App
 *
 * IMPORTANT: Update this project ID with your actual Expo project ID
 * Get your project ID from: https://expo.dev/accounts/[username]/projects/ZattWorld
 */
export const PROJECT_CONFIG = {
  // Replace this with your actual Expo project ID (must be a valid UUID)
  // Example format: "12345678-1234-1234-1234-123456789012"
  PROJECT_ID: 'dc8587de-e93c-40c2-8760-ab3105eacbc0',

  // App settings
  APP_NAME: 'Zattworld Solutions',
  WEBSITE_URL: 'https://team.zattworldsolutions.com/',
  PACKAGE_NAME: 'com.zattworldsolutions.app',
  DEEP_LINK_SCHEME: 'zattworld',

  // Development settings
  ENABLE_DEBUG_LOGS: __DEV__,

  // Validation
  isValidProjectId(): boolean {
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    return this.PROJECT_ID !== 'your-project-id-here' && uuidRegex.test(this.PROJECT_ID);
  },

  printStatus() {
    if (__DEV__) {
      console.log('=== ZattWorld Configuration ===');
      console.log('App Name:', this.APP_NAME);
      console.log('Website:', this.WEBSITE_URL);
      console.log('Package:', this.PACKAGE_NAME);
      console.log('Project ID:', this.isValidProjectId() ? '✅ Valid' : '❌ Invalid');
      if (!this.isValidProjectId()) {
        console.log('⚠️  Please update PROJECT_ID with your actual Expo project ID');
        console.log('📖 See VERIFICATION_CHECKLIST.md for instructions');
      }
      console.log('===============================');
    }
  }
};

// Print configuration status on import
PROJECT_CONFIG.printStatus();
