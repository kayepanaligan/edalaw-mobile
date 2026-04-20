import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  Alert,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useFocusEffect } from '@react-navigation/native';
import { useAuth } from '@/contexts/AuthContext';
import { useSidebar } from '@/contexts/SidebarContext';
import { CustomSelect } from '@/components/forms/CustomSelect';
import { CustomDatePicker } from '@/components/forms/CustomDatePicker';
import { VisitCard } from '@/components/VisitCard';
import { mockCreateVisit, mockGetFacilities, mockGetVisits } from '@/services/mockApi';
import type { Facility, Visit } from '@/types';
import { Menu, CalendarPlus, ClipboardList } from 'lucide-react-native';

export default function ScheduleScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { openSidebar } = useSidebar();

  const [activeTab, setActiveTab] = useState<'new' | 'requests'>('new');
  const [facilities, setFacilities] = useState<Facility[]>([]);
  const [myVisits, setMyVisits] = useState<Visit[]>([]);

  // Form state
  const [selectedFacility, setSelectedFacility] = useState('');
  const [personToVisit, setPersonToVisit] = useState('');
  const [purpose, setPurpose] = useState('');
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<Date | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => { loadFacilities(); }, []);

  useFocusEffect(
    useCallback(() => {
      if (user) loadMyVisits();
    }, [user])
  );

  const loadFacilities = async () => {
    const data = await mockGetFacilities();
    setFacilities(data);
  };

  const loadMyVisits = async () => {
    if (!user) return;
    const visits = await mockGetVisits(user.id);
    visits.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    setMyVisits(visits);
  };

  const handleSubmit = async () => {
    if (!selectedFacility || !personToVisit || !purpose || !selectedDate || !selectedTime) {
      Alert.alert('Missing Fields', 'Please complete all required fields before submitting.');
      return;
    }
    if (!user) return;

    try {
      setIsLoading(true);
      await mockCreateVisit(user.id, {
        facility: facilities.find(f => f.id === selectedFacility)?.name || '',
        personToVisit,
        purpose,
        date: selectedDate.toISOString(),
        time: selectedTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
      });

      // Reset form
      setSelectedFacility('');
      setPersonToVisit('');
      setPurpose('');
      setSelectedDate(null);
      setSelectedTime(null);

      Alert.alert('Request Submitted!', 'Your visit request has been sent for approval. We\'ll notify you once it\'s reviewed.', [
        { text: 'View Requests', onPress: () => { setActiveTab('requests'); loadMyVisits(); } },
        { text: 'OK' },
      ]);
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to submit');
    } finally {
      setIsLoading(false);
    }
  };

  const facilityOptions = facilities.map(f => ({ label: f.name, value: f.id }));

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#faf7f5' }} edges={['top']}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Header */}
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 12, paddingBottom: 16 }}>
          <Pressable
            onPress={openSidebar}
            style={{ width: 40, height: 40, backgroundColor: '#fff', borderRadius: 16, alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 }}
          >
            <Menu size={20} color="#F97316" />
          </Pressable>
          <Text style={{ fontSize: 18, fontWeight: '700', color: '#1c1917' }}>Schedule Visit</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Top Toggle */}
        <View style={{ marginHorizontal: 20, marginBottom: 16, backgroundColor: '#f0ebe6', borderRadius: 16, padding: 4, flexDirection: 'row' }}>
          <Pressable
            onPress={() => setActiveTab('new')}
            style={{ flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 10, borderRadius: 12, backgroundColor: activeTab === 'new' ? '#fff' : 'transparent', shadowColor: activeTab === 'new' ? '#000' : 'transparent', shadowOpacity: activeTab === 'new' ? 0.1 : 0, shadowRadius: 4, elevation: activeTab === 'new' ? 2 : 0 }}
          >
            <CalendarPlus size={15} color={activeTab === 'new' ? '#F97316' : '#9CA3AF'} />
            <Text style={{ fontSize: 14, fontWeight: '600', color: activeTab === 'new' ? '#F97316' : '#9CA3AF' }}>
              New Request
            </Text>
          </Pressable>
          <Pressable
            onPress={() => { setActiveTab('requests'); loadMyVisits(); }}
            style={{ flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 10, borderRadius: 12, backgroundColor: activeTab === 'requests' ? '#fff' : 'transparent', shadowColor: activeTab === 'requests' ? '#000' : 'transparent', shadowOpacity: activeTab === 'requests' ? 0.1 : 0, shadowRadius: 4, elevation: activeTab === 'requests' ? 2 : 0 }}
          >
            <ClipboardList size={15} color={activeTab === 'requests' ? '#F97316' : '#9CA3AF'} />
            <Text style={{ fontSize: 14, fontWeight: '600', color: activeTab === 'requests' ? '#F97316' : '#9CA3AF' }}>
              My Requests
            </Text>
          </Pressable>
        </View>

        {activeTab === 'new' ? (
          <>
            <ScrollView style={{ flex: 1, paddingHorizontal: 20 }} showsVerticalScrollIndicator={false}>
              <View style={{ backgroundColor: '#fff', borderRadius: 24, padding: 20, marginBottom: 16, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 8, elevation: 1 }}>
                <Text style={{ fontSize: 12, fontWeight: '700', color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 16 }}>
                  Visit Details
                </Text>

                <CustomSelect
                  label="Facility"
                  value={selectedFacility}
                  onValueChange={setSelectedFacility}
                  options={facilityOptions}
                  placeholder="Select a facility"
                />

                {/* Person to Visit */}
                <View style={{ marginBottom: 16 }}>
                  <Text style={{ fontSize: 14, fontWeight: '600', color: '#1c1917', marginBottom: 8 }}>Person to Visit</Text>
                  <TextInput
                    value={personToVisit}
                    onChangeText={setPersonToVisit}
                    placeholder="Enter full name"
                    autoCapitalize="words"
                    style={{ height: 48, paddingHorizontal: 16, borderRadius: 16, borderWidth: 1, borderColor: '#e5e7eb', backgroundColor: '#faf7f5', color: '#1c1917', fontSize: 16 }}
                    placeholderTextColor="#9CA3AF"
                  />
                </View>

                {/* Purpose */}
                <View style={{ marginBottom: 8 }}>
                  <Text style={{ fontSize: 14, fontWeight: '600', color: '#1c1917', marginBottom: 8 }}>Purpose of Visit</Text>
                  <TextInput
                    value={purpose}
                    onChangeText={setPurpose}
                    placeholder="Briefly describe the reason for your visit..."
                    multiline
                    numberOfLines={3}
                    maxLength={200}
                    style={{ paddingHorizontal: 16, paddingVertical: 12, borderRadius: 16, borderWidth: 1, borderColor: '#e5e7eb', backgroundColor: '#faf7f5', color: '#1c1917', fontSize: 16, minHeight: 88 }}
                    placeholderTextColor="#9CA3AF"
                    textAlignVertical="top"
                  />
                  <Text style={{ fontSize: 12, color: '#9CA3AF', textAlign: 'right', marginTop: 4 }}>{purpose.length}/200</Text>
                </View>
              </View>

              <View style={{ backgroundColor: '#fff', borderRadius: 24, padding: 20, marginBottom: 16, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 8, elevation: 1 }}>
                <Text style={{ fontSize: 12, fontWeight: '700', color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 16 }}>
                  Date & Time
                </Text>

                <CustomDatePicker
                  label="Visit Date"
                  value={selectedDate}
                  onChange={setSelectedDate}
                  minimumDate={new Date()}
                />

                <CustomDatePicker
                  label="Preferred Time"
                  value={selectedTime}
                  onChange={setSelectedTime}
                  mode="time"
                />
              </View>
              <View style={{ height: 96 }} />
            </ScrollView>

            {/* Fixed Submit Button */}
            <View style={{ paddingHorizontal: 20, paddingBottom: 20, paddingTop: 12, backgroundColor: '#faf7f5', borderTopWidth: 1, borderTopColor: '#e5e7eb' }}>
              <Pressable
                onPress={handleSubmit}
                disabled={isLoading}
                style={{ backgroundColor: '#F97316', borderRadius: 16, paddingVertical: 16, alignItems: 'center', justifyContent: 'center', shadowColor: '#F97316', shadowOpacity: 0.3, shadowRadius: 8, elevation: 3, opacity: isLoading ? 0.7 : 1 }}
              >
                <Text style={{ color: '#fff', fontWeight: '700', fontSize: 16 }}>
                  {isLoading ? 'Submitting...' : 'Submit Request'}
                </Text>
              </Pressable>
            </View>
          </>
        ) : (
          <ScrollView style={{ flex: 1, paddingHorizontal: 20 }} showsVerticalScrollIndicator={false}>
            {myVisits.length === 0 ? (
              <View style={{ backgroundColor: '#fff', borderRadius: 24, padding: 32, alignItems: 'center', gap: 12, marginTop: 8, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 8, elevation: 1 }}>
                <ClipboardList size={32} color="#F97316" />
                <Text style={{ fontSize: 16, fontWeight: '700', color: '#1c1917' }}>No requests yet</Text>
                <Text style={{ fontSize: 14, color: '#9CA3AF', textAlign: 'center' }}>
                  Switch to "New Request" to schedule your first visit
                </Text>
              </View>
            ) : (
              myVisits.map(visit => (
                <VisitCard
                  key={visit.id}
                  visit={visit}
                  onViewPass={visit.status === 'approved' ? () => setActiveTab('new') : undefined}
                />
              ))
            )}
            <View style={{ height: 24 }} />
          </ScrollView>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
