import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, Bell, CheckCircle, Calendar, AlertCircle, Info, Video, Check } from 'lucide-react-native';

interface Notification {
  id: string;
  type: 'approval' | 'rejection' | 'reminder' | 'info' | 'eburol';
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
    message: 'Your visit to Main Office Building on Dec 20 has been approved. Your digital QR pass is ready.',
    time: '2 hours ago',
    read: false,
  },
  {
    id: '2',
    type: 'eburol',
    title: 'e-Burol Session Scheduled',
    message: 'Your e-Burol request for Juan Santos has been scheduled for Dec 22 at 2:00 PM.',
    time: '4 hours ago',
    read: false,
  },
  {
    id: '3',
    type: 'reminder',
    title: 'Visit Reminder',
    message: 'You have a scheduled visit tomorrow at 10:00 AM to Records Department. Please bring your QR pass.',
    time: '5 hours ago',
    read: false,
  },
  {
    id: '4',
    type: 'rejection',
    title: 'Visit Declined',
    message: 'Your visit request to Legal Services Office has been declined. Please contact the office for details.',
    time: '1 day ago',
    read: true,
  },
  {
    id: '5',
    type: 'info',
    title: 'Profile Verified',
    message: 'Your identity has been successfully verified. You can now schedule visits and apply for e-Burol sessions.',
    time: '3 days ago',
    read: true,
  },
  {
    id: '6',
    type: 'approval',
    title: 'Visit Completed',
    message: 'Your visit to Main Office Building has been marked as completed. Thank you for following the guidelines.',
    time: '5 days ago',
    read: true,
  },
];

function getNotifConfig(type: Notification['type']) {
  switch (type) {
    case 'approval':
      return { icon: <CheckCircle size={20} color="#22c55e" />, bg: '#f0fdf4', border: '#bbf7d0', accent: '#22c55e' };
    case 'rejection':
      return { icon: <AlertCircle size={20} color="#ef4444" />, bg: '#fef2f2', border: '#fecaca', accent: '#ef4444' };
    case 'reminder':
      return { icon: <Calendar size={20} color="#F97316" />, bg: '#fff7ed', border: '#fed7aa', accent: '#F97316' };
    case 'eburol':
      return { icon: <Video size={20} color="#3b82f6" />, bg: '#eff6ff', border: '#bfdbfe', accent: '#3b82f6' };
    default:
      return { icon: <Info size={20} color="#6366f1" />, bg: '#eef2ff', border: '#c7d2fe', accent: '#6366f1' };
  }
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
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f9fafb' }} edges={['top']}>
      {/* ── Header ── */}
      <View
        style={{
          backgroundColor: '#F97316',
          paddingTop: 8,
          paddingBottom: 24,
          paddingHorizontal: 20,
          borderBottomLeftRadius: 28,
          borderBottomRightRadius: 28,
          overflow: 'hidden',
        }}
      >
        {/* Decorative */}
        <View style={{ position: 'absolute', top: -20, right: -20, width: 90, height: 90, borderRadius: 45, backgroundColor: 'rgba(255,255,255,0.1)' }} />

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Pressable
            onPress={() => router.back()}
            style={({ pressed }) => ({
              width: 38, height: 38, borderRadius: 14,
              backgroundColor: pressed ? 'rgba(255,255,255,0.4)' : 'rgba(255,255,255,0.25)',
              alignItems: 'center', justifyContent: 'center',
            })}
          >
            <ArrowLeft size={20} color="#fff" />
          </Pressable>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 20, fontWeight: '800', color: '#fff' }}>Notifications</Text>
            <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)' }}>
              {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount !== 1 ? 's' : ''}` : 'All caught up!'}
            </Text>
          </View>
          <View style={{ width: 38, height: 38, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' }}>
            <Bell size={18} color="#fff" />
          </View>
        </View>
      </View>

      {/* ── Toolbar ── */}
      {unreadCount > 0 ? (
        <Pressable
          onPress={markAllRead}
          style={{ paddingHorizontal: 20, paddingTop: 14, paddingBottom: 4, alignSelf: 'flex-end', flexDirection: 'row', alignItems: 'center', gap: 6 }}
        >
          <Check size={14} color="#F97316" />
          <Text style={{ fontSize: 13, fontWeight: '700', color: '#F97316' }}>Mark all as read</Text>
        </Pressable>
      ) : (
        <View style={{ height: 14 }} />
      )}

      {/* ── List ── */}
      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
      >
        {notifications.map((notif) => {
          const cfg = getNotifConfig(notif.type);
          return (
            <Pressable
              key={notif.id}
              onPress={() => markRead(notif.id)}
              style={({ pressed }) => ({
                backgroundColor: notif.read ? '#fff' : '#fffaf7',
                borderRadius: 20,
                padding: 14,
                marginBottom: 10,
                flexDirection: 'row',
                gap: 12,
                borderWidth: notif.read ? 1 : 1.5,
                borderColor: notif.read ? '#f3e8dc' : '#fed7aa',
                shadowColor: '#F97316',
                shadowOpacity: notif.read ? 0.03 : 0.08,
                shadowRadius: 8,
                elevation: notif.read ? 1 : 2,
                opacity: pressed ? 0.85 : 1,
              })}
            >
              {/* Icon */}
              <View
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 16,
                  backgroundColor: cfg.bg,
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  borderWidth: 1,
                  borderColor: cfg.border,
                }}
              >
                {cfg.icon}
              </View>

              {/* Content */}
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 4 }}>
                  <Text style={{ fontSize: 14, fontWeight: '800', color: '#1c1917', flex: 1, marginRight: 8, lineHeight: 18 }}>
                    {notif.title}
                  </Text>
                  {!notif.read && (
                    <View style={{ width: 9, height: 9, borderRadius: 4.5, backgroundColor: '#F97316', marginTop: 5, flexShrink: 0 }} />
                  )}
                </View>
                <Text style={{ fontSize: 13, color: '#78716c', lineHeight: 19, marginBottom: 6 }}>
                  {notif.message}
                </Text>
                <Text style={{ fontSize: 11, color: '#a8a29e', fontWeight: '500' }}>{notif.time}</Text>
              </View>
            </Pressable>
          );
        })}

        {notifications.length === 0 && (
          <View style={{ backgroundColor: '#fff', borderRadius: 24, padding: 40, alignItems: 'center', marginTop: 8 }}>
            <View style={{ width: 72, height: 72, borderRadius: 36, backgroundColor: '#fff7ed', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
              <Bell size={30} color="#F97316" />
            </View>
            <Text style={{ fontSize: 18, fontWeight: '800', color: '#1c1917', marginBottom: 6 }}>All caught up!</Text>
            <Text style={{ fontSize: 14, color: '#78716c', textAlign: 'center' }}>No notifications yet.</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
