import { Tabs } from 'expo-router';
import React from 'react';
import { View } from 'react-native';

import { HapticTab } from '@/components/haptic-tab';
import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#66bb6a',
        tabBarInactiveTintColor: '#999',
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarStyle: {
          height: 70,
          position: 'absolute',
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          paddingBottom: 10,
          backgroundColor: '#fff',
          elevation: 5,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.1,
          shadowRadius: 10,
        },
      }}>
      
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <Feather name="home" size={24} color={color} />,
        }}
      />

      <Tabs.Screen
        name="explore"
        options={{
          title: 'Information',
          tabBarIcon: ({ color }) => <Ionicons name="chatbox-outline" size={24} color={color} />,
        }}
      />

      {/* TAB KERANJANG TENGAH (FLOATING) */}
      <Tabs.Screen
        name="keranjang"
        options={{
          title: '', // Judul dikosongkan agar fokus ke ikon melayang
          tabBarIcon: ({ focused }) => (
            <View style={{
              width: 70,
              height: 70,
              backgroundColor: '#66bb6a',
              borderRadius: 35,
              justifyContent: 'center',
              alignItems: 'center',
              marginBottom: 40, // Membuatnya melayang ke atas
              borderWidth: 5,
              borderColor: '#fff', // Border putih pemisah seperti di gambar
              elevation: 5,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 5,
            }}>
              <MaterialCommunityIcons name="cart-outline" size={35} color="#fff" />
            </View>
          ),
        }}
      />

      <Tabs.Screen
        name="notif"
        options={{
          title: 'Notification',
          tabBarIcon: ({ color }) => <Ionicons name="notifications-outline" size={24} color={color} />,
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => <Feather name="user" size={24} color={color} />,
        }}
      />
    </Tabs>
  );
}