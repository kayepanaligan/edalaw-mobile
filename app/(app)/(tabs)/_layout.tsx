import { Tabs } from 'expo-router';
import { View } from 'react-native';
import { Home, Calendar, QrCode, User } from 'lucide-react-native';
import { Sidebar } from '@/components/Sidebar';

export default function TabLayout() {
  return (
    <View style={{ flex: 1 }}>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: '#F97316',
          tabBarInactiveTintColor: '#9CA3AF',
          headerShown: false,
          tabBarStyle: {
            borderTopWidth: 1,
            borderTopColor: '#F3E8DC',
            backgroundColor: '#FFFFFF',
            height: 62,
            paddingBottom: 8,
            paddingTop: 6,
          },
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '600',
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Home',
            tabBarIcon: ({ color, size }) => <Home color={color} size={22} />,
          }}
        />
        <Tabs.Screen
          name="schedule"
          options={{
            title: 'Schedule',
            tabBarIcon: ({ color, size }) => <Calendar color={color} size={22} />,
          }}
        />
        <Tabs.Screen
          name="pass"
          options={{
            title: 'Pass',
            tabBarIcon: ({ color, size }) => <QrCode color={color} size={22} />,
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: 'Profile',
            tabBarIcon: ({ color, size }) => <User color={color} size={22} />,
          }}
        />
      </Tabs>

      {/* Sidebar overlay on top of everything */}
      <Sidebar />
    </View>
  );
}
