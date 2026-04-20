import React, { useEffect } from 'react';
import {
  View,
  Text,
  Pressable,
  Dimensions,
  ScrollView,
  Image,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { useSidebar } from '@/contexts/SidebarContext';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'expo-router';
import {
  X,
  Clock,
  Bell,
  HelpCircle,
  Shield,
  FileText,
  Settings,
  User,
  LogOut,
  ChevronRight,
  Video,
} from 'lucide-react-native';

const SIDEBAR_WIDTH = Dimensions.get('window').width * 0.82;

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  onPress: () => void;
  badge?: number;
}

function SidebarItem({ icon, label, onPress, badge }: SidebarItemProps) {
  return (
    <Pressable
      onPress={onPress}
      className="flex-row items-center gap-4 px-6 py-4 active:bg-orange-50"
    >
      <View className="w-9 h-9 bg-orange-50 rounded-xl items-center justify-center">
        {icon}
      </View>
      <Text className="flex-1 text-base font-medium text-foreground">{label}</Text>
      {badge !== undefined && badge > 0 ? (
        <View className="bg-primary rounded-full w-5 h-5 items-center justify-center">
          <Text className="text-xs font-bold text-white">{badge > 9 ? '9+' : badge}</Text>
        </View>
      ) : (
        <ChevronRight size={16} color="#9CA3AF" />
      )}
    </Pressable>
  );
}

export function Sidebar() {
  const { isOpen, closeSidebar } = useSidebar();
  const { user, logout } = useAuth();
  const router = useRouter();

  const translateX = useSharedValue(-SIDEBAR_WIDTH);
  const overlayOpacity = useSharedValue(0);

  useEffect(() => {
    if (isOpen) {
      translateX.value = withTiming(0, { duration: 280, easing: Easing.out(Easing.cubic) });
      overlayOpacity.value = withTiming(0.5, { duration: 280 });
    } else {
      translateX.value = withTiming(-SIDEBAR_WIDTH, { duration: 250, easing: Easing.in(Easing.cubic) });
      overlayOpacity.value = withTiming(0, { duration: 250 });
    }
  }, [isOpen]);

  const sidebarStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const overlayStyle = useAnimatedStyle(() => ({
    opacity: overlayOpacity.value,
    pointerEvents: isOpen ? 'auto' : 'none',
  }));

  const navigate = (path: string) => {
    closeSidebar();
    setTimeout(() => router.push(path as any), 150);
  };

  const handleLogout = async () => {
    closeSidebar();
    try {
      await logout();
      // Use setTimeout to ensure sidebar closes before navigation
      setTimeout(() => {
        router.replace('/(onboarding)/welcome' as any);
      }, 300);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const sidebarItems = [
    {
      icon: <Video size={18} color="#F97316" />,
      label: 'e-Burol (Virtual Wake)',
      action: () => navigate('/(app)/eburol'),
    },
    {
      icon: <Clock size={18} color="#F97316" />,
      label: 'Visit History',
      action: () => navigate('/(app)/visit-history'),
    },
    {
      icon: <Bell size={18} color="#F97316" />,
      label: 'Notifications',
      action: () => navigate('/(app)/notifications-screen'),
      badge: 2,
    },
  ];

  const supportItems = [
    {
      icon: <HelpCircle size={18} color="#F97316" />,
      label: 'Help & Support',
      action: () => navigate('/(app)/help-support'),
    },
    {
      icon: <Shield size={18} color="#F97316" />,
      label: 'Data Privacy Policy',
      action: () => navigate('/(app)/privacy-policy'),
    },
    {
      icon: <FileText size={18} color="#F97316" />,
      label: 'Terms & Conditions',
      action: () => navigate('/(app)/terms-conditions'),
    },
  ];

  return (
    <View className="absolute inset-0 z-50" pointerEvents={isOpen ? 'auto' : 'none'}>
      {/* Overlay */}
      <Animated.View
        style={[overlayStyle, { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: '#000' }]}
      >
        <Pressable onPress={closeSidebar} style={{ flex: 1 }} />
      </Animated.View>

      {/* Sidebar Panel */}
      <Animated.View
        style={[sidebarStyle, { position: 'absolute', top: 0, left: 0, bottom: 0, width: SIDEBAR_WIDTH }]}
        className="bg-card shadow-2xl"
      >
        {/* Header */}
        <View className="bg-primary px-6 pt-14 pb-6">
          <Pressable
            onPress={closeSidebar}
            className="absolute top-12 right-4 w-9 h-9 items-center justify-center rounded-full bg-white/20"
          >
            <X size={18} color="white" />
          </Pressable>

          {/* Avatar */}
          <View className="w-16 h-16 rounded-2xl bg-white/20 items-center justify-center mb-3">
            {user?.selfieUrl ? (
              <Image
                source={{ uri: user.selfieUrl }}
                style={{ width: 64, height: 64, borderRadius: 16 }}
              />
            ) : (
              <User size={32} color="white" />
            )}
          </View>

          <Text className="text-lg font-bold text-white">
            {user?.firstName} {user?.lastName}
          </Text>
          <Text className="text-sm text-white/70 mt-0.5">{user?.mobile}</Text>

          {/* Verified Badge */}
          <View className="flex-row items-center gap-1.5 mt-2">
            <View className="w-1.5 h-1.5 rounded-full bg-green-300" />
            <Text className="text-xs text-white/80">Verified Visitor</Text>
          </View>
        </View>

        {/* Navigation Items */}
        <ScrollView className="flex-1 py-2">
          {sidebarItems.map((item, index) => (
            <SidebarItem
              key={index}
              icon={item.icon}
              label={item.label}
              onPress={item.action}
              badge={item.badge}
            />
          ))}

          <View className="h-px bg-border mx-6 my-2" />

          <Text className="text-xs font-semibold text-muted-foreground uppercase px-6 py-2 tracking-wider">
            Support
          </Text>

          {supportItems.map((item, index) => (
            <SidebarItem
              key={index}
              icon={item.icon}
              label={item.label}
              onPress={item.action}
            />
          ))}

          <View className="h-px bg-border mx-6 my-2" />

          <SidebarItem
            icon={<Settings size={18} color="#F97316" />}
            label="Settings"
            onPress={() => navigate('/(app)/settings')}
          />
        </ScrollView>

        {/* Footer with Logout Button */}
        <View style={{ borderTopWidth: 1, borderTopColor: '#e7d5c8', paddingHorizontal: 24, paddingVertical: 20, backgroundColor: '#f9fafb' }}>
          <Pressable
            onPress={handleLogout}
            style={({ pressed }) => ({
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 12,
              backgroundColor: '#fef2f2',
              borderRadius: 16,
              paddingVertical: 14,
              paddingHorizontal: 16,
              opacity: pressed ? 0.8 : 1,
              elevation: 1,
            })}
          >
            <LogOut size={20} color="#EF4444" />
            <Text style={{ fontSize: 16, fontWeight: '600', color: '#dc2626' }}>Logout</Text>
          </Pressable>
          <Text style={{ fontSize: 12, color: '#78716c', marginTop: 12, textAlign: 'center' }}>
            e-Dalaw Visitor App v1.0.0
          </Text>
        </View>
      </Animated.View>
    </View>
  );
}
