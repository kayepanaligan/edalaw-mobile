import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  Alert,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useFocusEffect } from '@react-navigation/native';
import { useAuth } from '@/contexts/AuthContext';
import { useSidebar } from '@/contexts/SidebarContext';
import QRCode from 'react-native-qrcode-svg';
import {
  Menu,
  CalendarCheck,
  CheckCircle2,
  MapPin,
  Calendar,
  Clock,
  User,
  Share2,
  Download,
  ChevronLeft,
  ChevronRight,
  QrCode,
} from 'lucide-react-native';
import type { Visit } from '@/types';
import { mockGetVisits } from '@/services/mockApi';

const SCREEN_W = Dimensions.get('window').width;
const QR_SIZE = SCREEN_W * 0.62;

export default function PassScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { openSidebar } = useSidebar();
  const [approvedVisits, setApprovedVisits] = useState<Visit[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      loadApprovedVisits();
    }, [user])
  );

  const loadApprovedVisits = async () => {
    if (!user) return;
    try {
      setLoading(true);
      const visits = await mockGetVisits(user.id);
      const approved = visits
        .filter(v => v.status === 'approved')
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
      setApprovedVisits(approved);
      setCurrentIndex(0);
    } catch (error) {
      console.error('Error loading visits:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });

  const handleShare = () => Alert.alert('Share Pass', 'Sharing functionality coming soon.');
  const handleDownload = () => Alert.alert('Download', 'Download functionality coming soon.');

  if (!user) return null;

  if (!loading && approvedVisits.length === 0) {
    return (
      <SafeAreaView className="flex-1 bg-background" edges={['top']}>
        {/* Header */}
        <View className="flex-row items-center justify-between px-5 pt-3 pb-4">
          <Pressable onPress={openSidebar} className="w-10 h-10 bg-white rounded-2xl items-center justify-center shadow-sm" style={{ elevation: 2 }}>
            <Menu size={20} color="#F97316" />
          </Pressable>
          <Text className="text-lg font-bold text-foreground">Visitor Pass</Text>
          <View className="w-10" />
        </View>

        <View className="flex-1 items-center justify-center px-8 gap-5">
          <View className="w-24 h-24 bg-orange-50 rounded-full items-center justify-center">
            <QrCode size={40} color="#F97316" />
          </View>
          <Text className="text-2xl font-bold text-foreground text-center">No Active Pass</Text>
          <Text className="text-sm text-muted-foreground text-center leading-5">
            Once your visit request is approved, your digital pass will appear here.
          </Text>
          <Pressable
            onPress={() => router.push('/(app)/(tabs)/schedule' as any)}
            className="bg-primary rounded-2xl px-8 py-4"
          >
            <Text className="text-white font-bold">Schedule a Visit</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const visit = approvedVisits[currentIndex];

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="flex-row items-center justify-between px-5 pt-3 pb-2">
          <Pressable onPress={openSidebar} className="w-10 h-10 bg-white rounded-2xl items-center justify-center shadow-sm" style={{ elevation: 2 }}>
            <Menu size={20} color="#F97316" />
          </Pressable>
          <Text className="text-lg font-bold text-foreground">Visitor Pass</Text>
          <View className="w-10 h-10 bg-green-50 rounded-2xl items-center justify-center">
            <CheckCircle2 size={20} color="#22C55E" />
          </View>
        </View>

        {/* Approved Banner */}
        <View className="mx-5 mb-4 bg-green-50 border border-green-200 rounded-2xl px-4 py-3 flex-row items-center gap-3">
          <CheckCircle2 size={18} color="#16A34A" />
          <Text className="text-sm font-semibold text-green-800 flex-1">
            Present this QR code at the facility entrance
          </Text>
        </View>

        {/* QR Code Card */}
        <View className="mx-5 mb-4 bg-white rounded-3xl p-6 items-center shadow-md" style={{ elevation: 4 }}>
          {/* Visitor Name */}
          <Text className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Visitor</Text>
          <Text className="text-xl font-bold text-foreground mb-5">
            {user.firstName} {user.lastName}
          </Text>

          {/* QR Code */}
          <View
            className="bg-white border-4 border-orange-100 rounded-3xl p-4"
            style={{ shadowColor: '#F97316', shadowOpacity: 0.15, shadowRadius: 12, elevation: 3 }}
          >
            {visit?.qrCode ? (
              <QRCode
                value={visit.qrCode}
                size={QR_SIZE}
                color="#1F2937"
                backgroundColor="white"
              />
            ) : (
              <View style={{ width: QR_SIZE, height: QR_SIZE }} className="items-center justify-center bg-orange-50 rounded-2xl">
                <QrCode size={48} color="#F97316" />
              </View>
            )}
          </View>

          {/* Pass Number */}
          <Text className="text-xs text-muted-foreground font-mono mt-5">
            PASS #{visit?.id?.slice(-8).toUpperCase()}
          </Text>
        </View>

        {/* Visit Details Card */}
        {visit && (
          <View className="mx-5 mb-4 bg-white rounded-3xl p-5 shadow-sm" style={{ elevation: 2 }}>
            <Text className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-4">
              Visit Details
            </Text>

            <View className="gap-3">
              <View className="flex-row items-center gap-3">
                <View className="w-8 h-8 bg-orange-50 rounded-xl items-center justify-center">
                  <MapPin size={15} color="#F97316" />
                </View>
                <View className="flex-1">
                  <Text className="text-xs text-muted-foreground">Facility</Text>
                  <Text className="text-sm font-semibold text-foreground">{visit.facility}</Text>
                </View>
              </View>

              <View className="flex-row items-center gap-3">
                <View className="w-8 h-8 bg-orange-50 rounded-xl items-center justify-center">
                  <User size={15} color="#F97316" />
                </View>
                <View className="flex-1">
                  <Text className="text-xs text-muted-foreground">Person to Visit</Text>
                  <Text className="text-sm font-semibold text-foreground">{visit.personToVisit}</Text>
                </View>
              </View>

              <View className="flex-row items-center gap-3">
                <View className="w-8 h-8 bg-orange-50 rounded-xl items-center justify-center">
                  <Calendar size={15} color="#F97316" />
                </View>
                <View className="flex-1">
                  <Text className="text-xs text-muted-foreground">Date</Text>
                  <Text className="text-sm font-semibold text-foreground">{formatDate(visit.date)}</Text>
                </View>
              </View>

              <View className="flex-row items-center gap-3">
                <View className="w-8 h-8 bg-orange-50 rounded-xl items-center justify-center">
                  <Clock size={15} color="#F97316" />
                </View>
                <View className="flex-1">
                  <Text className="text-xs text-muted-foreground">Time</Text>
                  <Text className="text-sm font-semibold text-foreground">{visit.time}</Text>
                </View>
              </View>
            </View>
          </View>
        )}

        {/* Actions */}
        <View className="mx-5 mb-4 flex-row gap-3">
          <Pressable
            onPress={handleShare}
            className="flex-1 bg-white rounded-2xl py-3.5 flex-row items-center justify-center gap-2 shadow-sm"
            style={{ elevation: 2 }}
          >
            <Share2 size={16} color="#F97316" />
            <Text className="text-sm font-semibold text-primary">Share</Text>
          </Pressable>
          <Pressable
            onPress={handleDownload}
            className="flex-1 bg-white rounded-2xl py-3.5 flex-row items-center justify-center gap-2 shadow-sm"
            style={{ elevation: 2 }}
          >
            <Download size={16} color="#F97316" />
            <Text className="text-sm font-semibold text-primary">Download</Text>
          </Pressable>
        </View>

        {/* Multi-pass navigation */}
        {approvedVisits.length > 1 && (
          <View className="mx-5 mb-4 flex-row items-center justify-between bg-white rounded-2xl px-4 py-3 shadow-sm" style={{ elevation: 1 }}>
            <Pressable
              onPress={() => setCurrentIndex(i => Math.max(0, i - 1))}
              disabled={currentIndex === 0}
              className={currentIndex === 0 ? 'opacity-30' : ''}
            >
              <ChevronLeft size={20} color="#F97316" />
            </Pressable>
            <Text className="text-sm font-semibold text-foreground">
              Pass {currentIndex + 1} of {approvedVisits.length}
            </Text>
            <Pressable
              onPress={() => setCurrentIndex(i => Math.min(approvedVisits.length - 1, i + 1))}
              disabled={currentIndex === approvedVisits.length - 1}
              className={currentIndex === approvedVisits.length - 1 ? 'opacity-30' : ''}
            >
              <ChevronRight size={20} color="#F97316" />
            </Pressable>
          </View>
        )}

        <View className="h-6" />
      </ScrollView>
    </SafeAreaView>
  );
}
