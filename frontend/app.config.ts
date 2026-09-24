import { ExpoConfig, ConfigContext } from 'expo/config';

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: 'Honey Pot',
  slug: 'honey-pot',
  version: '1.0.0',
  icon: './assets/images/icon.png',
  userInterfaceStyle: 'automatic',
  backgroundColor: '#243325', 
  
  splash: {
    image: './assets/images/splash.png',
    resizeMode: 'contain',
    backgroundColor: '#243325', 
  },
  
  updates: {
    fallbackToCacheTimeout: 0,
  },
  
  assetBundlePatterns: [
    '**/*'
  ],
  
  ios: {
    // Allows installation on iPads and tablets
    supportsTablet: true,
    requireFullScreen: true,
    bundleIdentifier: 'com.brinleywoodall.honeypot',
    infoPlist: {
      NSSpeechRecognitionUsageDescription: "Honey Pot needs access to recognize your speech to quickly log your thoughts.",
      NSMicrophoneUsageDescription: "Honey Pot needs microphone access to record your voice notes.",
      LSSupportsOpeningDocumentsInPlace: false,
    },
  },
  
  android: {
    package: 'com.brinleywoodall.honeypot',
    adaptiveIcon: {
      foregroundImage: './assets/images/adaptive-icon.png',
      backgroundColor: '#243325',
    },
    permissions: [
      'android.permission.RECORD_AUDIO',
    ],
    allowBackup: false, 
  },
  
  plugins: [
    'expo-router',
  ],
  
  experiments: {
    typedRoutes: true,
  },
});
