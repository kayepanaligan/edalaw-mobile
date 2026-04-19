import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  RefreshControl,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useFocusEffect } from '@react-navigation/native';
import { useAuth } from '@/contexts/AuthContext';
import { VisitCard } from '@/components/VisitCard';
import { mockGetVisits, mockCancelVisit } from '@/services/mockApi';
import { ArrowLeft, Clock } from 'lucide-react-native';
import type { Visit } from '@/types';

const STATUS_FILTERS = ['All', 'Pending', 'Approved', 'Completed', 'Cancelled'];

export default function VisitHistoryScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const [visits, setVisits] = useState<Visit[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');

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

  useFocusEffect(useCallback(() => { loadVisits(); }, [user]));

  const onRefresh = async () => {
    setRefreshing(true);
    await loadVisits();
    setRefreshing(false);
  };

  const filteredVisits = activeFilter === 'All'
    ? visits
    : visits.filter(v => v.status === activeFilter.toLowerCase());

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
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 4 }}>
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
            <Text style={{ fontSize: 20, fontWeight: '800', color: '#fff' }}>Visit History</Text>
            <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)' }}>
              {visits.length} total visit{visits.length !== 1 ? 's' : ''}
            </Text>
          </View>
          <View style={{ width: 36, height: 36, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' }}>
            <Clock size={18} color="#fff" />
          </View>
        </View>
      </View>

      {/* Filter Pills */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 12, gap: 8 }}
      >
        {STATUS_FILTERS.map(f => (
          <Pressable
            key={f}
            onPress={() => setActiveFilter(f)}
            style={{
              paddingHorizontal: 16,
              paddingVertical: 8,
              borderRadius: 20,
              backgroundColor: activeFilter === f ? '#F97316' : '#fff',
              borderWidth: 1.5,
              borderColor: activeFilter === f ? '#F97316' : '#e7d5c8',
            }}
          >
            <Text
              style={{
                fontSize: 13,
                fontWeight: '600',
                color: activeFilter === f ? '#fff' : '#78716c',
              }}
            >
              {f}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Visit List */}
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 24 }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#F97316" />
        }
        showsVerticalScrollIndicator={false}
      >
        {filteredVisits.length === 0 ? (
          <View
            style={{
              backgroundColor: '#fff',
              borderRadius: 24,
              padding: 32,
              alignItems: 'center',
              marginTop: 8,
            }}
          >
            <View style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: '#fff7ed', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
              <Clock size={24} color="#F97316" />
            </View>
            <Text style={{ fontSize: 16, fontWeight: '700', color: '#1c1917', marginBottom: 6 }}>
              No visits found
            </Text>
            <Text style={{ fontSize: 13, color: '#78716c', textAlign: 'center' }}>
              {activeFilter === 'All' ? 'Schedule your first visit to get started.' : `No ${activeFilter.toLowerCase()} visits found.`}
            </Text>
          </View>
        ) : (
          filteredVisits.map(visit => (
            <VisitCard
              key={visit.id}
              visit={visit}
              onCancel={visit.status === 'pending' ? async () => {
                await mockCancelVisit(visit.id);
                await loadVisits();
              } : undefined}
            />
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
