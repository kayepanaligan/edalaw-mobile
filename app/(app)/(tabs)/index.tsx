import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  RefreshControl,
  Pressable,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useFocusEffect } from '@react-navigation/native';
import { useAuth } from '@/contexts/AuthContext';
import { useSidebar } from '@/contexts/SidebarContext';
import { VisitCard } from '@/components/VisitCard';
import {
  Menu,
  Bell,
  CalendarPlus,
  QrCode,
  Activity,
  CalendarDays,
  ChevronRight,
  Video,
} from 'lucide-react-native';
import type { Visit } from '@/types';
import { mockGetVisits, mockCancelVisit, mockApproveVisit } from '@/services/mockApi';

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { openSidebar } = useSidebar();
  const [visits, setVisits] = useState<Visit[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadVisits = async () => {
    if (!user) return;
    try {
      const userVisits = await mockGetVisits(user.id);
      userVisits.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      setVisits(userVisits);
    } catch (error) {
      console.error('Error loading visits:', error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadVisits();
    }, [user])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await loadVisits();
    setRefreshing(false);
  };

  const handleCancelVisit = (visitId: string) => {
    Alert.alert('Cancel Visit', 'Are you sure you want to cancel this visit?', [
      { text: 'No', style: 'cancel' },
      {
        text: 'Yes, Cancel',
        style: 'destructive',
        onPress: async () => {
          try {
            await mockCancelVisit(visitId);
            await loadVisits();
          } catch (error: any) {
            Alert.alert('Error', error.message);
          }
        },
      },
    ]);
  };

  const handleTestApprove = async () => {
    const pendingVisit = visits.find(v => v.status === 'pending');
    if (pendingVisit) {
      await mockApproveVisit(pendingVisit.id);
      await loadVisits();
      Alert.alert('Approved ✓', 'Visit approved — check your Pass tab!');
    }
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const activeVisits = visits.filter(v => v.status === 'pending' || v.status === 'approved');
  const hasApproved = visits.some(v => v.status === 'approved');

  if (!user) return null;

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <ScrollView
        className="flex-1"
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#F97316" />}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Header ── */}
        <View className="flex-row items-center justify-between px-5 pt-3 pb-4">
          <Pressable
            onPress={openSidebar}
            className="w-10 h-10 bg-white rounded-2xl items-center justify-center shadow-sm"
            style={{ elevation: 2 }}
          >
            <Menu size={20} color="#F97316" />
          </Pressable>

          <View className="items-center">
            <Text className="text-sm text-muted-foreground">{getGreeting()},</Text>
            <Text className="text-base font-bold text-foreground">{user.firstName} {user.lastName}</Text>
          </View>

          <Pressable
            onPress={() => router.push('/(app)/notifications-screen' as any)}
            className="w-10 h-10 bg-white rounded-2xl items-center justify-center shadow-sm relative"
            style={{ elevation: 2 }}
          >
            <Bell size={20} color="#374151" />
            <View className="absolute -top-1 -right-1 w-4 h-4 bg-primary rounded-full items-center justify-center">
              <Text className="text-white text-[9px] font-bold">2</Text>
            </View>
          </Pressable>
        </View>

        {/* ── Orange Hero Banner ── */}
        <View className="mx-5 mb-5 bg-primary rounded-3xl p-5 overflow-hidden">
          <View className="absolute -top-8 -right-8 w-32 h-32 bg-white/10 rounded-full" />
          <View className="absolute -bottom-10 -right-2 w-24 h-24 bg-white/10 rounded-full" />
          <Text className="text-white/80 text-sm mb-1">Total Visits</Text>
          <Text className="text-white text-4xl font-bold mb-1">{visits.length}</Text>
          <View className="flex-row gap-3 mt-2">
            <View className="bg-white/20 rounded-xl px-3 py-1.5">
              <Text className="text-white text-xs font-semibold">
                {visits.filter(v => v.status === 'pending').length} Pending
              </Text>
            </View>
            <View className="bg-white/20 rounded-xl px-3 py-1.5">
              <Text className="text-white text-xs font-semibold">
                {visits.filter(v => v.status === 'approved').length} Approved
              </Text>
            </View>
            <View className="bg-white/20 rounded-xl px-3 py-1.5">
              <Text className="text-white text-xs font-semibold">
                {visits.filter(v => v.status === 'completed').length} Done
              </Text>
            </View>
          </View>
        </View>

        {/* ── Quick Actions ── */}
        <View className="px-5 mb-5">
          <Text className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            Quick Actions
          </Text>
          <View className="flex-row gap-3 mb-3">
            <Pressable
              onPress={() => router.push('/(app)/(tabs)/schedule' as any)}
              className="flex-1 bg-white rounded-2xl p-4 items-center gap-2 shadow-sm"
              style={{ elevation: 2 }}
            >
              <View className="w-10 h-10 bg-orange-100 rounded-xl items-center justify-center">
                <CalendarPlus size={20} color="#F97316" />
              </View>
              <Text className="text-xs font-semibold text-foreground text-center">Schedule{'\n'}Visit</Text>
            </Pressable>

            <Pressable
              onPress={() => router.push('/(app)/(tabs)/pass' as any)}
              className="flex-1 bg-white rounded-2xl p-4 items-center gap-2 shadow-sm"
              style={{ elevation: 2 }}
            >
              <View className="w-10 h-10 bg-orange-100 rounded-xl items-center justify-center">
                <QrCode size={20} color="#F97316" />
              </View>
              <Text className="text-xs font-semibold text-foreground text-center">View{'\n'}Pass</Text>
            </Pressable>

            <Pressable
              onPress={() => router.push('/(app)/visit-history' as any)}
              className="flex-1 bg-white rounded-2xl p-4 items-center gap-2 shadow-sm"
              style={{ elevation: 2 }}
            >
              <View className="w-10 h-10 bg-orange-100 rounded-xl items-center justify-center">
                <Activity size={20} color="#F97316" />
              </View>
              <Text className="text-xs font-semibold text-foreground text-center">Track{'\n'}Status</Text>
            </Pressable>
          </View>

          {/* e-Burol Quick Action */}
          <Pressable
            onPress={() => Alert.alert(
              'e-Burol Schedule',
              'This feature will allow you to request and join virtual wake sessions. Coming soon!',
              [{ text: 'OK' }]
            )}
            className="rounded-2xl p-4 flex-row items-center gap-4 shadow-sm"
            style={{ 
              elevation: 3,
              backgroundColor: '#F97316',
            }}
          >
            <View className="w-12 h-12 bg-white/20 rounded-xl items-center justify-center">
              <Video size={24} color="#fff" />
            </View>
            <View className="flex-1">
              <Text className="text-white text-base font-bold mb-0.5">Apply for e-Burol Schedule</Text>
              <Text className="text-white/80 text-xs">Request to join a supervised virtual wake session</Text>
            </View>
            <ChevronRight size={20} color="#fff" />
          </Pressable>
        </View>

        {/* ── Active & Upcoming Visits ── */}
        <View className="px-5 mb-3">
          <View className="flex-row items-center justify-between mb-3">
            <Text className="text-base font-bold text-foreground">
              {activeVisits.length > 0 ? 'Active & Upcoming' : 'Your Visits'}
            </Text>
            {visits.length > 0 && (
              <Pressable
                onPress={() => router.push('/(app)/visit-history' as any)}
                className="flex-row items-center gap-1"
              >
                <Text className="text-sm text-primary font-semibold">See all</Text>
                <ChevronRight size={14} color="#F97316" />
              </Pressable>
            )}
          </View>

          {/* Test Approve Button (dev) */}
          {visits.some(v => v.status === 'pending') && (
            <Pressable
              onPress={handleTestApprove}
              className="bg-orange-50 border border-orange-200 rounded-2xl px-4 py-2.5 mb-3 flex-row items-center gap-2"
            >
              <View className="w-2 h-2 rounded-full bg-primary" />
              <Text className="text-sm text-primary font-medium">Dev: Approve first pending visit</Text>
            </Pressable>
          )}

          {visits.length === 0 ? (
            <View className="bg-white rounded-3xl p-8 items-center gap-3 shadow-sm" style={{ elevation: 1 }}>
              <View className="w-16 h-16 bg-orange-50 rounded-full items-center justify-center">
                <CalendarDays size={28} color="#F97316" />
              </View>
              <Text className="text-lg font-bold text-foreground">No Visits Yet</Text>
              <Text className="text-sm text-muted-foreground text-center">
                Schedule your first visit and get your digital pass
              </Text>
              <Pressable
                onPress={() => router.push('/(app)/(tabs)/schedule' as any)}
                className="bg-primary rounded-2xl px-6 py-3 mt-1"
              >
                <Text className="text-white font-bold text-sm">Schedule a Visit</Text>
              </Pressable>
            </View>
          ) : (
            <>
              {activeVisits.slice(0, 3).map(visit => (
                <VisitCard
                  key={visit.id}
                  visit={visit}
                  onViewPass={visit.status === 'approved' ? () => router.push('/(app)/(tabs)/pass' as any) : undefined}
                  onCancel={() => handleCancelVisit(visit.id)}
                />
              ))}
              {activeVisits.length === 0 && visits.length > 0 && (
                <View className="bg-white rounded-3xl p-5 items-center gap-2 shadow-sm" style={{ elevation: 1 }}>
                  <Text className="text-sm text-muted-foreground text-center">
                    No active visits. Check history for past visits.
                  </Text>
                </View>
              )}
            </>
          )}
        </View>
        <View className="h-6" />
      </ScrollView>
    </SafeAreaView>
  );
}
