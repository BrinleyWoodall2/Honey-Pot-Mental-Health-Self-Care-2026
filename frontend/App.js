import React, { useState, useEffect, useCallback } from 'react';
import { StyleSheet, Text, View, ActivityIndicator } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';
import * as Font from 'expo-font';
import Constants from 'expo-constants';

// Keep the splash placeholder native view visible during resources download
SplashScreen.preventAutoHideAsync().catch(() => {});

export default function App() {
  const [appIsReady, setAppIsReady] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  useEffect(() => {
    async function prepareApplication() {
      try {
        // 1. Guarded Font Load: Fails gracefully if the file isn't found in your assets folder
        await Font.loadAsync({
          'SpaceMono-Regular': require('./assets/fonts/SpaceMono-Regular.ttf'),
        }).catch((err) => {
          console.log("Typography asset missing, skipping target check...", err);
        });

        // 2. Variable Endpoint Target Validation Check
        const targetServer = Constants.expoConfig?.extra?.apiUrl;
        if (!targetServer) {
          throw new Error("Missing apiURL backend endpoint mapping inside app.config.js configuration.");
        }
        
      } catch (error) {
        // Intercept initialization crashes so the app does not show a blank white screen
        setErrorMessage(error.toString());
      } finally {
        setAppIsReady(true);
      }
    }
    prepareApplication();
  }, []);

  const onLayoutRootView = useCallback(async () => {
    if (appIsReady) {
      // Clear the launch asset wrapper immediately
      await SplashScreen.hideAsync().catch(() => {});
    }
  }, [appIsReady]);

  if (!appIsReady) {
    return null;
  }

  // If an application configuration error occurred, display the debugging message
  if (errorMessage) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorTitle}>Honey Pot Diagnostic Intercept</Text>
        <Text style={styles.errorText}>{errorMessage}</Text>
        <Text style={styles.errorSubtext}>Check that your backend URL variables are not set to localhost inside your frontend src code.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container} onLayout={onLayoutRootView}>
      <Text style={{ fontSize: 18, fontWeight: 'bold' }}>Honey Pot Mental Health</Text>
      <ActivityIndicator size="large" color="#e4a834" style={{ marginTop: 20 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorContainer: {
    flex: 1,
    backgroundColor: '#fff5f5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#c53030',
    marginBottom: 12,
  },
  errorText: {
    fontSize: 14,
    color: '#2d3748',
    textAlign: 'center',
    marginBottom: 8,
    fontFamily: 'monospace',
  },
  errorSubtext: {
    fontSize: 12,
    color: '#718096',
    textAlign: 'center',
    marginTop: 12,
  }
});
