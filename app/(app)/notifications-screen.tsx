import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, Bell, CheckCircle, Calendar, AlertCircle, Info } from 'lucide-react-native';

interface Notification {
  id: string;
  type: 'approval' | 'rejection' | 'reminder' | 'info';
  title: string;
  message: string;
  time: string;
  read: boolean;
}

const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: '1',
    type: 'approval',
    title: 'Visit Approved',
    message: 'Your visit to Main Office Building on Dec 20 has been approved. Your QR pass is ready.',
    time: '2 hours ago',
    read: false,
  },
  {
    id: '2',
    type: 'reminder',
    title: 'Visit Reminder',
    message: 'You have a scheduled visit tomorrow at 10:00 AM to Records Department.',
    time: '5 hours ago',
    read: false,
  },
  {
    id: '3',
    type: 'rejection',
    title: 'Visit Declined',
    message: 'Your visit request to Legal Services Office has been declined. Please contact the office for more information.',
    time: '1 day ago',
    read: true,
  },
  {
    id: '4',
    type: 'info',
    title: 'Profile Verified',
    message: 'Your identity has been successfully verified. You can now schedule visits.',
    time: '3 days ago',
    read: true,
  },
  {
    id: '5',
    type: 'approval',
    title: 'Visit Completed',
    message: 'Your visit to Main Office Building has been marked as completed. Thank you!',
    time: '5 days ago',
    read: true,
  },
];

function NotifIcon({ type }: { type: Notification['type'] }) {
  if (type === 'approval') return <CheckCircle size={20} color="#22c55e" />;
  if (type === 'rejection') return <AlertCircle size={20} color="#ef4444" />;
  if (type === 'reminder') return <Calendar size={20} color="#F97316" />;
  return <Info size={20} color="#6366f1" />;
}

function iconBg(type: Notification['type']) {
  if (type === 'approval') return '#f0fdf4';
  if (type === 'rejection') return '#fef2f2';
  if (type === 'reminder') return '#fff7ed';
  return '#eef2ff';
}

export default function NotificationsScreen() {
  const router = useRouter();
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const markRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff7ed' }} edges={['top']}>
      {/* Header */}
      <View
        style={{
          backgroundColor: '#F97316',
          paddingTop: 8,
          paddingBottom: 20,
          paddingHorizontal: 20,
          borderBottomLeftRadius: 28,
          borderBottomRightRadius: 28,
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Pressable
            onPress={() => router.back()}
            style={{
              width: 36,
              height: 36,
              borderRadius: 14,
              backgroundColor: 'rgba(255,255,255,0.25)',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ArrowLeft size={20} color="#fff" />
          </Pressable>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 20, fontWeight: '800', color: '#fff' }}>Notifications</Text>
            {unreadCount > 0 && (
              <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)' }}>
                {unreadCount} unread
              </Text>
            )}
          </View>
          <View style={{ width: 36, height: 36, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' }}>
            <Bell size={18} color="#fff" />
          </View>
        </View>
      </View>

      {/* Mark all read */}
      {unreadCount > 0 && (
        <Pressable
          onPress={markAllRead}
          style={{ paddingHorizontal: 20, paddingVertical: 12, alignSelf: 'flex-end' }}
        >
          <Text style={{ fontSize: 13, fontWeight: '600', color: '#F97316' }}>Mark all as read</Text>
        </Pressable>
      )}

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 24, paddingTop: unreadCount === 0 ? 12 : 0 }}
        showsVerticalScrollIndicator={false}
      >
        {notifications.map((notif, index) => (
          <Pressable
            key={notif.id}
            onPress={() => markRead(notif.id)}
            style={{
              backgroundColor: notif.read ? '#fff' : '#fff7ed',
              borderRadius: 20,
              padding: 16,
              marginBottom: 10,
              flexDirection: 'row',
              gap: 12,
              borderWidth: notif.read ? 1 : 1.5,
              borderColor: notif.read ? '#f3e8dc' : '#fed7aa',
              shadowColor: '#F97316',
              shadowOpacity: notif.read ? 0.04 : 0.1,
              shadowRadius: 8,
              elevation: notif.read ? 1 : 2,
            }}
          >
            <View
              style={{
                width: 42,
                height: 42,
                borderRadius: 16,
                backgroundColor: iconBg(notif.type),
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <NotifIcon type={notif.type} />
            </View>
            <View style={{ flex: 1 }}>
              <View style={{ flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 4 }}>
                <Text style={{ fontSize: 14, fontWeight: '700', color: '#1c1917', flex: 1, marginRight: 8 }}>
                  {notif.title}
                </Text>
                {!notif.read && (
                  <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: '#F97316', marginTop: 4 }} />
                )}
              </View>
              <Text style={{ fontSize: 13, color: '#78716c', lineHeight: 20 }}>{notif.message}</Text>
              <Text style={{ fontSize: 11, color: '#a8a29e', marginTop: 6 }}>{notif.time}</Text>
            </View>
          </Pressable>
        ))}

        {notifications.length === 0 && (
          <View style={{ backgroundColor: '#fff', borderRadius: 24, padding: 32, alignItems: 'center' }}>
            <View style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: '#fff7ed', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
              <Bell size={24} color="#F97316" />
            </View>
            <Text style={{ fontSize: 16, fontWeight: '700', color: '#1c1917' }}>All caught up!</Text>
            <Text style={{ fontSize: 13, color: '#78716c', textAlign: 'center', marginTop: 4 }}>
              No notifications yet.
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
