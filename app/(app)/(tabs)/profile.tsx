import React from 'react';
import { View, Text, ScrollView, Image, Alert, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';
import { useSidebar } from '@/contexts/SidebarContext';
import {
  Menu,
  User,
  Mail,
  Phone,
  Shield,
  Edit2,
  Camera,
  CreditCard,
  ChevronRight,
  LogOut,
  Bell,
  HelpCircle,
  Lock,
} from 'lucide-react-native';

interface ProfileRowProps {
  icon: React.ReactNode;
  label: string;
  value?: string;
  onPress?: () => void;
  rightElement?: React.ReactNode;
}

function ProfileRow({ icon, label, value, onPress, rightElement }: ProfileRowProps) {
  return (
    <Pressable
      onPress={onPress}
      className="flex-row items-center gap-3 px-4 py-4 active:bg-orange-50/50"
      disabled={!onPress}
    >
      <View className="w-9 h-9 bg-orange-50 rounded-xl items-center justify-center">
        {icon}
      </View>
      <View className="flex-1">
        <Text className="text-xs text-muted-foreground">{label}</Text>
        {value && <Text className="text-sm font-semibold text-foreground mt-0.5">{value}</Text>}
      </View>
      {rightElement ?? (onPress && <ChevronRight size={16} color="#9CA3AF" />)}
    </Pressable>
  );
}

export default function ProfileScreen() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { openSidebar } = useSidebar();

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          try {
            await logout();
            router.replace('/(onboarding)/welcome' as any);
          } catch {
            Alert.alert('Error', 'Failed to logout');
          }
        },
      },
    ]);
  };

  if (!user) return null;

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="flex-row items-center justify-between px-5 pt-3 pb-4">
          <Pressable
            onPress={openSidebar}
            className="w-10 h-10 bg-white rounded-2xl items-center justify-center shadow-sm"
            style={{ elevation: 2 }}
          >
            <Menu size={20} color="#F97316" />
          </Pressable>
          <Text className="text-lg font-bold text-foreground">My Profile</Text>
          <Pressable
            onPress={() => Alert.alert('Edit Profile', 'Profile editing coming soon.')}
            className="w-10 h-10 bg-orange-50 rounded-2xl items-center justify-center"
          >
            <Edit2 size={18} color="#F97316" />
          </Pressable>
        </View>

        {/* Profile Card */}
        <View className="mx-5 mb-5 bg-white rounded-3xl overflow-hidden shadow-md" style={{ elevation: 4 }}>
          {/* Banner */}
          <View className="bg-primary h-24" />

          {/* Avatar */}
          <View className="items-center -mt-12 pb-5 px-5">
            <View className="relative">
              <View
                className="w-24 h-24 rounded-full border-4 border-white bg-orange-100 items-center justify-center shadow-md"
                style={{ elevation: 4 }}
              >
                {user.selfieUrl ? (
                  <Image
                    source={{ uri: user.selfieUrl }}
                    style={{ width: 88, height: 88, borderRadius: 44 }}
                  />
                ) : (
                  <User size={36} color="#F97316" />
                )}
              </View>
              <Pressable
                onPress={() => Alert.alert('Update Photo', 'Photo update coming soon.')}
                className="absolute -bottom-1 -right-1 w-7 h-7 bg-primary rounded-full items-center justify-center border-2 border-white"
              >
                <Camera size={12} color="white" />
              </Pressable>
            </View>

            <Text className="text-xl font-bold text-foreground mt-3">
              {user.firstName} {user.lastName}
            </Text>
            <Text className="text-sm text-muted-foreground">{user.mobile}</Text>

            {/* Verified Badge */}
            <View className="flex-row items-center gap-1.5 mt-2 bg-green-50 px-3 py-1.5 rounded-full">
              <View className="w-2 h-2 rounded-full bg-green-500" />
              <Text className="text-xs font-semibold text-green-700">Identity Verified</Text>
            </View>
          </View>
        </View>

        {/* Personal Information */}
        <View className="mx-5 mb-4 bg-white rounded-3xl overflow-hidden shadow-sm" style={{ elevation: 1 }}>
          <Text className="text-xs font-bold text-muted-foreground uppercase tracking-wider px-4 pt-4 pb-2">
            Personal Information
          </Text>
          <View className="h-px bg-border mx-4 mb-1" />

          <ProfileRow
            icon={<User size={16} color="#F97316" />}
            label="Full Name"
            value={`${user.firstName} ${user.middleName ? user.middleName + ' ' : ''}${user.lastName}`}
            onPress={() => Alert.alert('Edit', 'Edit name coming soon.')}
          />
          <View className="h-px bg-border mx-4" />
          <ProfileRow
            icon={<Phone size={16} color="#F97316" />}
            label="Mobile Number"
            value={user.mobile}
          />
          {user.email && (
            <>
              <View className="h-px bg-border mx-4" />
              <ProfileRow
                icon={<Mail size={16} color="#F97316" />}
                label="Email Address"
                value={user.email}
                onPress={() => Alert.alert('Edit', 'Edit email coming soon.')}
              />
            </>
          )}
          <View className="h-px bg-border mx-4" />
          <ProfileRow
            icon={<CreditCard size={16} color="#F97316" />}
            label="Valid ID"
            value={user.idImageUrl ? 'ID Uploaded' : 'No ID on file'}
            onPress={() => Alert.alert('Update ID', 'ID re-upload coming soon.')}
          />
        </View>

        {/* Account & Security */}
        <View className="mx-5 mb-4 bg-white rounded-3xl overflow-hidden shadow-sm" style={{ elevation: 1 }}>
          <Text className="text-xs font-bold text-muted-foreground uppercase tracking-wider px-4 pt-4 pb-2">
            Account & Security
          </Text>
          <View className="h-px bg-border mx-4 mb-1" />

          <ProfileRow
            icon={<Lock size={16} color="#F97316" />}
            label="Change Password"
            onPress={() => Alert.alert('Change Password', 'Password change coming soon.')}
          />
          <View className="h-px bg-border mx-4" />
          <ProfileRow
            icon={<Bell size={16} color="#F97316" />}
            label="Notification Preferences"
            onPress={() => router.push('/(app)/settings' as any)}
          />
          <View className="h-px bg-border mx-4" />
          <ProfileRow
            icon={<Shield size={16} color="#F97316" />}
            label="Data Privacy Consent"
            onPress={() => router.push('/(app)/privacy-policy' as any)}
            rightElement={
              <View className="bg-green-100 px-2.5 py-1 rounded-full">
                <Text className="text-xs font-semibold text-green-700">
                  {user.consentGiven ? 'Active' : 'Inactive'}
                </Text>
              </View>
            }
          />
          <View className="h-px bg-border mx-4" />
          <ProfileRow
            icon={<HelpCircle size={16} color="#F97316" />}
            label="Help & Support"
            onPress={() => router.push('/(app)/help-support' as any)}
          />
        </View>

        {/* Logout */}
        <View className="mx-5 mb-4">
          <Pressable
            onPress={handleLogout}
            className="bg-red-50 border border-red-100 rounded-3xl py-4 flex-row items-center justify-center gap-3"
          >
            <LogOut size={18} color="#EF4444" />
            <Text className="text-red-500 font-bold text-base">Logout</Text>
          </Pressable>
        </View>

        <Text className="text-xs text-muted-foreground text-center mb-8">
          e-Dalaw Visitor App v1.0.0
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
