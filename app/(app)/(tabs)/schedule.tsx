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
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Header */}
        <View className="flex-row items-center justify-between px-5 pt-3 pb-4">
          <Pressable
            onPress={openSidebar}
            className="w-10 h-10 bg-white rounded-2xl items-center justify-center shadow-sm"
            style={{ elevation: 2 }}
          >
            <Menu size={20} color="#F97316" />
          </Pressable>
          <Text className="text-lg font-bold text-foreground">Schedule Visit</Text>
          <View className="w-10" />
        </View>

        {/* Top Toggle */}
        <View className="mx-5 mb-4 bg-muted rounded-2xl p-1 flex-row">
          <Pressable
            onPress={() => setActiveTab('new')}
            className={`flex-1 flex-row items-center justify-center gap-2 py-2.5 rounded-xl ${activeTab === 'new' ? 'bg-white shadow-sm' : ''}`}
            style={activeTab === 'new' ? { elevation: 2 } : {}}
          >
            <CalendarPlus size={15} color={activeTab === 'new' ? '#F97316' : '#9CA3AF'} />
            <Text className={`text-sm font-semibold ${activeTab === 'new' ? 'text-primary' : 'text-muted-foreground'}`}>
              New Request
            </Text>
          </Pressable>
          <Pressable
            onPress={() => { setActiveTab('requests'); loadMyVisits(); }}
            className={`flex-1 flex-row items-center justify-center gap-2 py-2.5 rounded-xl ${activeTab === 'requests' ? 'bg-white shadow-sm' : ''}`}
            style={activeTab === 'requests' ? { elevation: 2 } : {}}
          >
            <ClipboardList size={15} color={activeTab === 'requests' ? '#F97316' : '#9CA3AF'} />
            <Text className={`text-sm font-semibold ${activeTab === 'requests' ? 'text-primary' : 'text-muted-foreground'}`}>
              My Requests
            </Text>
          </Pressable>
        </View>

        {activeTab === 'new' ? (
          <>
            <ScrollView className="flex-1 px-5" showsVerticalScrollIndicator={false}>
              <View className="bg-white rounded-3xl p-5 mb-4 shadow-sm" style={{ elevation: 1 }}>
                <Text className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-4">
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
                <View className="mb-4">
                  <Text className="text-sm font-semibold text-foreground mb-2">Person to Visit</Text>
                  <TextInput
                    value={personToVisit}
                    onChangeText={setPersonToVisit}
                    placeholder="Enter full name"
                    autoCapitalize="words"
                    className="h-12 px-4 rounded-2xl border border-border bg-background text-foreground text-base"
                    placeholderTextColor="#9CA3AF"
                  />
                </View>

                {/* Purpose */}
                <View className="mb-2">
                  <Text className="text-sm font-semibold text-foreground mb-2">Purpose of Visit</Text>
                  <TextInput
                    value={purpose}
                    onChangeText={setPurpose}
                    placeholder="Briefly describe the reason for your visit..."
                    multiline
                    numberOfLines={3}
                    maxLength={200}
                    className="px-4 py-3 rounded-2xl border border-border bg-background text-foreground text-base min-h-[88px]"
                    placeholderTextColor="#9CA3AF"
                    textAlignVertical="top"
                  />
                  <Text className="text-xs text-muted-foreground text-right mt-1">{purpose.length}/200</Text>
                </View>
              </View>

              <View className="bg-white rounded-3xl p-5 mb-4 shadow-sm" style={{ elevation: 1 }}>
                <Text className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-4">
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
              <View className="h-24" />
            </ScrollView>

            {/* Fixed Submit Button */}
            <View className="px-5 pb-5 pt-3 bg-background border-t border-border">
              <Pressable
                onPress={handleSubmit}
                disabled={isLoading}
                className="bg-primary rounded-2xl py-4 items-center justify-center shadow-sm"
                style={{ elevation: 3, opacity: isLoading ? 0.7 : 1 }}
              >
                <Text className="text-white font-bold text-base">
                  {isLoading ? 'Submitting...' : 'Submit Request'}
                </Text>
              </Pressable>
            </View>
          </>
        ) : (
          <ScrollView className="flex-1 px-5" showsVerticalScrollIndicator={false}>
            {myVisits.length === 0 ? (
              <View className="bg-white rounded-3xl p-8 items-center gap-3 mt-2 shadow-sm" style={{ elevation: 1 }}>
                <ClipboardList size={32} color="#F97316" />
                <Text className="text-base font-bold text-foreground">No requests yet</Text>
                <Text className="text-sm text-muted-foreground text-center">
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
            <View className="h-6" />
          </ScrollView>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
