import React from 'react';
import { Tabs } from 'expo-router';
import { T } from '@/src/components/ui';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#243325',
          borderTopColor: '#384B39',
          height: 64,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarActiveTintColor: '#E5A93C',
        tabBarInactiveTintColor: '#A6B09D',
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Clearing',
          tabBarIcon: () => <T>🌲</T>,
        }}
      />
      <Tabs.Screen
        name="calm"
        options={{
          title: 'Diversions',
          tabBarIcon: () => <T>🍃</T>,
        }}
      />
      <Tabs.Screen
        name="shop"
        options={{
          title: 'Shop',
          tabBarIcon: () => <T>🍯</T>,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: () => <T>⚙️</T>,
        }}
      />
    </Tabs>
  );
}
