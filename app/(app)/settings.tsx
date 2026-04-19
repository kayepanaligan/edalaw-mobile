import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  ArrowLeft,
  Settings,
  Bell,
  Globe,
  Moon,
  Shield,
  Trash2,
  ChevronRight,
} from 'lucide-react-native';

function SettingsRow({
  icon,
  label,
  sublabel,
  onPress,
  right,
}: {
  icon: React.ReactNode;
  label: string;
  sublabel?: string;
  onPress?: () => void;
  right?: React.ReactNode;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress && !right}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        paddingHorizontal: 16,
        paddingVertical: 14,
      }}
    >
      <View
        style={{
          width: 38,
          height: 38,
          borderRadius: 14,
          backgroundColor: '#fff7ed',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {icon}
      </View>
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 14, fontWeight: '600', color: '#1c1917' }}>{label}</Text>
        {sublabel && <Text style={{ fontSize: 12, color: '#a8a29e', marginTop: 1 }}>{sublabel}</Text>}
      </View>
      {right ?? (onPress && <ChevronRight size={16} color="#9CA3AF" />)}
    </Pressable>
  );
}

function Divider() {
  return <View style={{ height: 1, backgroundColor: '#f3e8dc', marginHorizontal: 16 }} />;
}

export default function SettingsScreen() {
  const router = useRouter();
  const [notifVisitUpdates, setNotifVisitUpdates] = useState(true);
  const [notifReminders, setNotifReminders] = useState(true);
  const [notifMarketing, setNotifMarketing] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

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
            <Text style={{ fontSize: 20, fontWeight: '800', color: '#fff' }}>Settings</Text>
            <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)' }}>App preferences</Text>
          </View>
          <View style={{ width: 36, height: 36, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' }}>
            <Settings size={18} color="#fff" />
          </View>
        </View>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Notifications */}
        <Text style={{ fontSize: 12, fontWeight: '700', color: '#78716c', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 8 }}>
          Notifications
        </Text>
        <View
          style={{
            backgroundColor: '#fff',
            borderRadius: 20,
            marginBottom: 16,
            overflow: 'hidden',
            borderWidth: 1,
            borderColor: '#f3e8dc',
          }}
        >
          <SettingsRow
            icon={<Bell size={18} color="#F97316" />}
            label="Visit Updates"
            sublabel="Approvals, rejections, and status changes"
            right={
              <Switch
                value={notifVisitUpdates}
                onValueChange={setNotifVisitUpdates}
                trackColor={{ false: '#e5e7eb', true: '#fed7aa' }}
                thumbColor={notifVisitUpdates ? '#F97316' : '#9CA3AF'}
              />
            }
          />
          <Divider />
          <SettingsRow
            icon={<Bell size={18} color="#F97316" />}
            label="Visit Reminders"
            sublabel="Day-before and same-day reminders"
            right={
              <Switch
                value={notifReminders}
                onValueChange={setNotifReminders}
                trackColor={{ false: '#e5e7eb', true: '#fed7aa' }}
                thumbColor={notifReminders ? '#F97316' : '#9CA3AF'}
              />
            }
          />
          <Divider />
          <SettingsRow
            icon={<Bell size={18} color="#F97316" />}
            label="Announcements"
            sublabel="News and updates from e-Dalaw"
            right={
              <Switch
                value={notifMarketing}
                onValueChange={setNotifMarketing}
                trackColor={{ false: '#e5e7eb', true: '#fed7aa' }}
                thumbColor={notifMarketing ? '#F97316' : '#9CA3AF'}
              />
            }
          />
        </View>

        {/* Appearance */}
        <Text style={{ fontSize: 12, fontWeight: '700', color: '#78716c', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 8 }}>
          Appearance
        </Text>
        <View
          style={{
            backgroundColor: '#fff',
            borderRadius: 20,
            marginBottom: 16,
            overflow: 'hidden',
            borderWidth: 1,
            borderColor: '#f3e8dc',
          }}
        >
          <SettingsRow
            icon={<Moon size={18} color="#F97316" />}
            label="Dark Mode"
            sublabel="Switch to dark theme"
            right={
              <Switch
                value={darkMode}
                onValueChange={setDarkMode}
                trackColor={{ false: '#e5e7eb', true: '#fed7aa' }}
                thumbColor={darkMode ? '#F97316' : '#9CA3AF'}
              />
            }
          />
          <Divider />
          <SettingsRow
            icon={<Globe size={18} color="#F97316" />}
            label="Language"
            sublabel="English (Philippines)"
            onPress={() => {}}
          />
        </View>

        {/* Legal */}
        <Text style={{ fontSize: 12, fontWeight: '700', color: '#78716c', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 8 }}>
          Legal & Privacy
        </Text>
        <View
          style={{
            backgroundColor: '#fff',
            borderRadius: 20,
            marginBottom: 16,
            overflow: 'hidden',
            borderWidth: 1,
            borderColor: '#f3e8dc',
          }}
        >
          <SettingsRow
            icon={<Shield size={18} color="#F97316" />}
            label="Data Privacy Policy"
            onPress={() => router.push('/(app)/privacy-policy' as any)}
          />
          <Divider />
          <SettingsRow
            icon={<Shield size={18} color="#F97316" />}
            label="Terms & Conditions"
            onPress={() => router.push('/(app)/terms-conditions' as any)}
          />
        </View>

        {/* Danger Zone */}
        <View
          style={{
            backgroundColor: '#fff',
            borderRadius: 20,
            overflow: 'hidden',
            borderWidth: 1,
            borderColor: '#fee2e2',
          }}
        >
          <SettingsRow
            icon={<Trash2 size={18} color="#ef4444" />}
            label="Delete Account"
            sublabel="Permanently remove your account and data"
            onPress={() => {}}
            right={<ChevronRight size={16} color="#ef4444" />}
          />
        </View>

        <Text style={{ fontSize: 11, color: '#a8a29e', textAlign: 'center', marginTop: 20 }}>
          e-Dalaw Visitor App v1.0.0
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
