import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  TextInput,
  Alert,
  Modal,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useFocusEffect } from '@react-navigation/native';
import { useAuth } from '@/contexts/AuthContext';
import { CustomDatePicker } from '@/components/forms/CustomDatePicker';
import { CustomSelect } from '@/components/forms/CustomSelect';
import { SuccessModal } from '@/components/SuccessModal';
import {
  ArrowLeft,
  Video,
  FileText,
  Calendar,
  Clock,
  Play,
  Shield,
  X,
  CheckCircle2,
  AlertCircle,
  Info,
  ChevronRight,
} from 'lucide-react-native';
import {
  mockCreateEBurolRequest,
  mockGetEBurolRequests,
  mockApproveEBurolRequest,
  mockCancelEBurolRequest,
} from '@/services/mockApi';
import type { EBurolRequest } from '@/types';

const RELATIONSHIP_OPTIONS = [
  { label: 'Son / Daughter', value: 'Son/Daughter' },
  { label: 'Spouse', value: 'Spouse' },
  { label: 'Parent', value: 'Parent' },
  { label: 'Sibling', value: 'Sibling' },
  { label: 'Grandchild / Grandparent', value: 'Grandchild/Grandparent' },
  { label: 'Aunt / Uncle / Nephew / Niece', value: 'Extended Family' },
  { label: 'Close Friend', value: 'Close Friend' },
  { label: 'Other', value: 'Other' },
];

function getStatusConfig(status: string) {
  switch (status) {
    case 'pending':
      return { color: '#F97316', bg: '#fff7ed', border: '#fed7aa', label: 'Pending Review' };
    case 'approved':
      return { color: '#22c55e', bg: '#f0fdf4', border: '#bbf7d0', label: 'Approved' };
    case 'scheduled':
      return { color: '#3b82f6', bg: '#eff6ff', border: '#bfdbfe', label: 'Scheduled' };
    case 'completed':
      return { color: '#6b7280', bg: '#f9fafb', border: '#e5e7eb', label: 'Completed' };
    case 'rejected':
      return { color: '#ef4444', bg: '#fef2f2', border: '#fecaca', label: 'Rejected' };
    default:
      return { color: '#9ca3af', bg: '#f9fafb', border: '#e5e7eb', label: status };
  }
}

function StatusIcon({ status }: { status: string }) {
  if (status === 'approved' || status === 'scheduled' || status === 'completed')
    return <CheckCircle2 size={14} color={getStatusConfig(status).color} />;
  if (status === 'rejected') return <X size={14} color="#ef4444" />;
  return <Clock size={14} color="#F97316" />;
}

function EBurolCard({
  request,
  onJoin,
  onCancel,
}: {
  request: EBurolRequest;
  onJoin?: () => void;
  onCancel?: () => void;
}) {
  const cfg = getStatusConfig(request.status);
  const canJoin = request.status === 'scheduled' || request.status === 'approved';
  const canCancel = request.status === 'pending';

  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

  return (
    <View
      style={{
        backgroundColor: '#fff',
        borderRadius: 24,
        marginBottom: 14,
        overflow: 'hidden',
        shadowColor: '#F97316',
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 3,
      }}
    >
      {/* Color stripe */}
      <View style={{ height: 4, backgroundColor: cfg.color }} />

      <View style={{ padding: 16 }}>
        {/* Header */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
          <View style={{ flex: 1, marginRight: 10 }}>
            <Text style={{ fontSize: 16, fontWeight: '800', color: '#1c1917' }} numberOfLines={1}>
              {request.deceasedName}
            </Text>
            <Text style={{ fontSize: 13, color: '#78716c', marginTop: 2 }}>
              {request.relationship}
            </Text>
          </View>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 5,
              backgroundColor: cfg.bg,
              borderRadius: 20,
              paddingHorizontal: 10,
              paddingVertical: 5,
              borderWidth: 1,
              borderColor: cfg.border,
            }}
          >
            <StatusIcon status={request.status} />
            <Text style={{ fontSize: 12, fontWeight: '700', color: cfg.color }}>{cfg.label}</Text>
          </View>
        </View>

        {/* Details */}
        <View style={{ gap: 8, marginBottom: 12 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <View style={{ width: 28, height: 28, borderRadius: 10, backgroundColor: '#fff7ed', alignItems: 'center', justifyContent: 'center' }}>
              <Calendar size={13} color="#F97316" />
            </View>
            <Text style={{ fontSize: 13, color: '#44403c', fontWeight: '500' }}>
              {formatDate(request.preferredDate)}
            </Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <View style={{ width: 28, height: 28, borderRadius: 10, backgroundColor: '#fff7ed', alignItems: 'center', justifyContent: 'center' }}>
              <Clock size={13} color="#F97316" />
            </View>
            <Text style={{ fontSize: 13, color: '#44403c', fontWeight: '500' }}>
              {request.preferredTime}
            </Text>
          </View>
          {request.notes ? (
            <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 8 }}>
              <View style={{ width: 28, height: 28, borderRadius: 10, backgroundColor: '#fff7ed', alignItems: 'center', justifyContent: 'center' }}>
                <FileText size={13} color="#F97316" />
              </View>
              <Text style={{ fontSize: 13, color: '#78716c', flex: 1, lineHeight: 18 }} numberOfLines={2}>
                {request.notes}
              </Text>
            </View>
          ) : null}
        </View>

        {/* Scheduled info */}
        {request.status === 'scheduled' && request.scheduledDate && (
          <View style={{ backgroundColor: '#eff6ff', borderRadius: 12, padding: 10, marginBottom: 12, borderWidth: 1, borderColor: '#bfdbfe' }}>
            <Text style={{ fontSize: 12, fontWeight: '700', color: '#3b82f6', marginBottom: 2 }}>
              Session Scheduled
            </Text>
            <Text style={{ fontSize: 12, color: '#1d4ed8' }}>
              {formatDate(request.scheduledDate)} at {request.scheduledTime}
            </Text>
          </View>
        )}

        {/* Action Buttons */}
        {canJoin && onJoin && (
          <Pressable
            onPress={onJoin}
            style={({ pressed }) => ({
              backgroundColor: pressed ? '#2563eb' : '#3b82f6',
              borderRadius: 16,
              paddingVertical: 12,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            })}
          >
            <Play size={16} color="#fff" />
            <Text style={{ color: '#fff', fontWeight: '700', fontSize: 14 }}>Join Session</Text>
          </Pressable>
        )}
        {canCancel && onCancel && (
          <Pressable
            onPress={onCancel}
            style={{
              borderWidth: 1.5,
              borderColor: '#fca5a5',
              borderRadius: 16,
              paddingVertical: 10,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              backgroundColor: '#fef2f2',
            }}
          >
            <X size={14} color="#ef4444" />
            <Text style={{ color: '#ef4444', fontWeight: '600', fontSize: 13 }}>Cancel Request</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

export default function EBurolScreen() {
  const router = useRouter();
  const { user } = useAuth();

  const [activeTab, setActiveTab] = useState<'apply' | 'sessions'>('apply');
  const [requests, setRequests] = useState<EBurolRequest[]>([]);

  // Form state
  const [deceasedName, setDeceasedName] = useState('');
  const [relationship, setRelationship] = useState('');
  const [preferredDate, setPreferredDate] = useState<Date | null>(null);
  const [preferredTime, setPreferredTime] = useState<Date | null>(null);
  const [notes, setNotes] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Modal state
  const [showSuccess, setShowSuccess] = useState(false);
  const [showConsent, setShowConsent] = useState(false);
  const [consentChecked, setConsentChecked] = useState(false);
  const [joiningRequestId, setJoiningRequestId] = useState<string | null>(null);

  useFocusEffect(
    useCallback(() => {
      if (user) loadRequests();
    }, [user])
  );

  const loadRequests = async () => {
    if (!user) return;
    try {
      const data = await mockGetEBurolRequests(user.id);
      data.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      setRequests(data);
    } catch (e) {
      console.error(e);
    }
  };

  const handleSubmit = async () => {
    if (!deceasedName.trim()) {
      Alert.alert('Required', 'Please enter the name of the deceased.');
      return;
    }
    if (!relationship) {
      Alert.alert('Required', 'Please select your relationship to the deceased.');
      return;
    }
    if (!preferredDate) {
      Alert.alert('Required', 'Please select a preferred date.');
      return;
    }
    if (!preferredTime) {
      Alert.alert('Required', 'Please select a preferred time.');
      return;
    }
    if (!user) return;

    try {
      setIsLoading(true);
      await mockCreateEBurolRequest(user.id, {
        deceasedName: deceasedName.trim(),
        relationship,
        preferredDate: preferredDate.toISOString(),
        preferredTime: preferredTime.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }),
        notes: notes.trim() || undefined,
      });

      // Reset form
      setDeceasedName('');
      setRelationship('');
      setPreferredDate(null);
      setPreferredTime(null);
      setNotes('');

      setShowSuccess(true);
    } catch (e: any) {
      Alert.alert('Error', e.message || 'Failed to submit request');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDevApprove = async () => {
    const pending = requests.find(r => r.status === 'pending');
    if (pending) {
      await mockApproveEBurolRequest(pending.id);
      await loadRequests();
      Alert.alert('Dev', 'Request approved and scheduled!');
    }
  };

  const handleJoinRequest = (requestId: string) => {
    setJoiningRequestId(requestId);
    setConsentChecked(false);
    setShowConsent(true);
  };

  const handleConfirmJoin = () => {
    if (!consentChecked) {
      Alert.alert('Required', 'Please confirm that you have read and agree to the session consent.');
      return;
    }
    setShowConsent(false);
    Alert.alert(
      'Joining Session',
      'Connecting to your supervised virtual wake session. You will be connected momentarily.',
      [{ text: 'OK' }]
    );
  };

  const handleCancelRequest = (requestId: string) => {
    Alert.alert('Cancel Request', 'Are you sure you want to cancel this e-Burol request?', [
      { text: 'No', style: 'cancel' },
      {
        text: 'Yes, Cancel',
        style: 'destructive',
        onPress: async () => {
          try {
            await mockCancelEBurolRequest(requestId);
            await loadRequests();
          } catch (e: any) {
            Alert.alert('Error', e.message);
          }
        },
      },
    ]);
  };

  if (!user) return null;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff7ed' }} edges={['top']}>
      {/* ── Orange Hero Header ── */}
      <View
        style={{
          backgroundColor: '#F97316',
          paddingTop: 8,
          paddingBottom: 24,
          paddingHorizontal: 20,
          borderBottomLeftRadius: 32,
          borderBottomRightRadius: 32,
          overflow: 'hidden',
        }}
      >
        {/* Decorative circles */}
        <View style={{ position: 'absolute', top: -20, right: -20, width: 100, height: 100, borderRadius: 50, backgroundColor: 'rgba(255,255,255,0.1)' }} />
        <View style={{ position: 'absolute', bottom: -10, left: -10, width: 70, height: 70, borderRadius: 35, backgroundColor: 'rgba(255,255,255,0.08)' }} />

        {/* Back button */}
        <Pressable
          onPress={() => router.back()}
          style={{ width: 38, height: 38, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.25)', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}
        >
          <ArrowLeft size={20} color="#fff" />
        </Pressable>

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          <View style={{ width: 52, height: 52, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.25)', alignItems: 'center', justifyContent: 'center' }}>
            <Video size={28} color="#fff" />
          </View>
          <View>
            <Text style={{ fontSize: 26, fontWeight: '800', color: '#fff' }}>e-Burol</Text>
            <Text style={{ fontSize: 13, color: 'rgba(255,255,255,0.85)', marginTop: 2 }}>
              Virtual Wake Session Management
            </Text>
          </View>
        </View>
      </View>

      {/* ── Tab Switcher ── */}
      <View style={{ marginHorizontal: 20, marginTop: 16, marginBottom: 14, backgroundColor: '#fff', borderRadius: 18, padding: 4, flexDirection: 'row', shadowColor: '#F97316', shadowOpacity: 0.08, shadowRadius: 8, elevation: 2 }}>
        <Pressable
          onPress={() => setActiveTab('apply')}
          style={{ flex: 1, paddingVertical: 11, borderRadius: 14, backgroundColor: activeTab === 'apply' ? '#F97316' : 'transparent', alignItems: 'center' }}
        >
          <Text style={{ fontSize: 14, fontWeight: '700', color: activeTab === 'apply' ? '#fff' : '#78716c' }}>
            Apply
          </Text>
        </Pressable>
        <Pressable
          onPress={() => { setActiveTab('sessions'); loadRequests(); }}
          style={{ flex: 1, paddingVertical: 11, borderRadius: 14, backgroundColor: activeTab === 'sessions' ? '#F97316' : 'transparent', alignItems: 'center' }}
        >
          <Text style={{ fontSize: 14, fontWeight: '700', color: activeTab === 'sessions' ? '#fff' : '#78716c' }}>
            My Sessions
          </Text>
        </Pressable>
      </View>

      {/* ── Apply Tab ── */}
      {activeTab === 'apply' ? (
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
            {/* Info Card */}
            <View style={{ backgroundColor: '#fff', borderRadius: 20, padding: 16, marginBottom: 16, flexDirection: 'row', gap: 12, borderWidth: 1, borderColor: '#fed7aa', shadowColor: '#F97316', shadowOpacity: 0.06, shadowRadius: 8, elevation: 1 }}>
              <View style={{ width: 38, height: 38, borderRadius: 12, backgroundColor: '#fff7ed', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Info size={18} color="#F97316" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 14, fontWeight: '700', color: '#1c1917', marginBottom: 4 }}>
                  About e-Burol
                </Text>
                <Text style={{ fontSize: 13, color: '#78716c', lineHeight: 19 }}>
                  e-Burol allows you to attend a supervised virtual wake session via video call. Sessions are monitored and subject to strict guidelines.
                </Text>
              </View>
            </View>

            {/* Form */}
            <View style={{ backgroundColor: '#fff', borderRadius: 24, padding: 20, marginBottom: 16, shadowColor: '#F97316', shadowOpacity: 0.07, shadowRadius: 12, elevation: 2 }}>
              <Text style={{ fontSize: 13, fontWeight: '800', color: '#a8a29e', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 16 }}>
                Request Details
              </Text>

              {/* Name of Deceased */}
              <View style={{ marginBottom: 16 }}>
                <Text style={{ fontSize: 14, fontWeight: '700', color: '#1c1917', marginBottom: 8 }}>
                  Name of Deceased <Text style={{ color: '#ef4444' }}>*</Text>
                </Text>
                <TextInput
                  value={deceasedName}
                  onChangeText={setDeceasedName}
                  placeholder="Full name of the deceased"
                  placeholderTextColor="#a8a29e"
                  style={{
                    height: 52,
                    borderWidth: 1.5,
                    borderColor: '#e7d5c8',
                    borderRadius: 16,
                    paddingHorizontal: 16,
                    fontSize: 15,
                    color: '#1c1917',
                    backgroundColor: '#fffaf7',
                  }}
                />
              </View>

              {/* Relationship */}
              <CustomSelect
                label="Relationship to Deceased"
                value={relationship}
                onValueChange={setRelationship}
                options={RELATIONSHIP_OPTIONS}
                placeholder="Select relationship"
              />

              {/* Date & Time */}
              <CustomDatePicker
                label="Preferred Date"
                value={preferredDate}
                onChange={setPreferredDate}
                minimumDate={new Date()}
              />
              <CustomDatePicker
                label="Preferred Time"
                value={preferredTime}
                onChange={setPreferredTime}
                mode="time"
              />

              {/* Notes */}
              <View>
                <Text style={{ fontSize: 14, fontWeight: '700', color: '#1c1917', marginBottom: 8 }}>
                  Notes <Text style={{ color: '#a8a29e', fontWeight: '400' }}>(Optional)</Text>
                </Text>
                <TextInput
                  value={notes}
                  onChangeText={setNotes}
                  placeholder="Any additional information or special requests..."
                  placeholderTextColor="#a8a29e"
                  multiline
                  numberOfLines={3}
                  maxLength={300}
                  textAlignVertical="top"
                  style={{
                    borderWidth: 1.5,
                    borderColor: '#e7d5c8',
                    borderRadius: 16,
                    paddingHorizontal: 16,
                    paddingVertical: 12,
                    fontSize: 14,
                    color: '#1c1917',
                    backgroundColor: '#fffaf7',
                    minHeight: 90,
                  }}
                />
                <Text style={{ fontSize: 11, color: '#a8a29e', textAlign: 'right', marginTop: 4 }}>{notes.length}/300</Text>
              </View>
            </View>

            {/* Guidelines Card */}
            <View style={{ backgroundColor: '#fff', borderRadius: 20, padding: 16, marginBottom: 20, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 8, elevation: 1 }}>
              <Text style={{ fontSize: 13, fontWeight: '800', color: '#44403c', marginBottom: 10, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                Session Guidelines
              </Text>
              {[
                'Sessions are supervised and recorded by authorized personnel.',
                'Conduct must remain respectful at all times.',
                'Sessions may be terminated for violations of conduct.',
                'No recording or screenshotting is allowed by participants.',
                'Sessions are limited to 30 minutes per request.',
              ].map((item, i) => (
                <View key={i} style={{ flexDirection: 'row', gap: 8, marginBottom: 6 }}>
                  <Text style={{ fontSize: 13, color: '#F97316', fontWeight: '800' }}>•</Text>
                  <Text style={{ fontSize: 13, color: '#78716c', flex: 1, lineHeight: 19 }}>{item}</Text>
                </View>
              ))}
            </View>

            {/* Submit Button */}
            <Pressable
              onPress={handleSubmit}
              disabled={isLoading}
              style={({ pressed }) => ({
                backgroundColor: isLoading ? '#fdba74' : pressed ? '#ea580c' : '#F97316',
                borderRadius: 20,
                paddingVertical: 16,
                alignItems: 'center',
                shadowColor: '#F97316',
                shadowOpacity: isLoading ? 0 : 0.35,
                shadowRadius: 12,
                elevation: isLoading ? 0 : 5,
              })}
            >
              <Text style={{ color: '#fff', fontSize: 16, fontWeight: '800' }}>
                {isLoading ? 'Submitting...' : 'Submit Request'}
              </Text>
            </Pressable>
          </ScrollView>
        </KeyboardAvoidingView>
      ) : (
        /* ── My Sessions Tab ── */
        <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
          {/* Dev button */}
          {requests.some(r => r.status === 'pending') && (
            <Pressable
              onPress={handleDevApprove}
              style={{ backgroundColor: '#eff6ff', borderWidth: 1, borderColor: '#bfdbfe', borderRadius: 16, paddingHorizontal: 16, paddingVertical: 10, marginBottom: 14, flexDirection: 'row', alignItems: 'center', gap: 8 }}
            >
              <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: '#3b82f6' }} />
              <Text style={{ fontSize: 13, color: '#3b82f6', fontWeight: '600' }}>Dev: Approve first pending session</Text>
            </Pressable>
          )}

          {requests.length === 0 ? (
            <View style={{ backgroundColor: '#fff', borderRadius: 24, padding: 40, alignItems: 'center', shadowColor: '#F97316', shadowOpacity: 0.06, shadowRadius: 12, elevation: 1 }}>
              <View style={{ width: 72, height: 72, borderRadius: 36, backgroundColor: '#fff7ed', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                <Video size={32} color="#F97316" />
              </View>
              <Text style={{ fontSize: 18, fontWeight: '800', color: '#1c1917', marginBottom: 8 }}>No Sessions Yet</Text>
              <Text style={{ fontSize: 14, color: '#78716c', textAlign: 'center', lineHeight: 20, marginBottom: 20 }}>
                Submit an application to request a virtual wake session.
              </Text>
              <Pressable
                onPress={() => setActiveTab('apply')}
                style={{ backgroundColor: '#F97316', borderRadius: 14, paddingVertical: 12, paddingHorizontal: 24 }}
              >
                <Text style={{ color: '#fff', fontWeight: '700', fontSize: 14 }}>Apply Now</Text>
              </Pressable>
            </View>
          ) : (
            requests.map(request => (
              <EBurolCard
                key={request.id}
                request={request}
                onJoin={['scheduled', 'approved'].includes(request.status) ? () => handleJoinRequest(request.id) : undefined}
                onCancel={request.status === 'pending' ? () => handleCancelRequest(request.id) : undefined}
              />
            ))
          )}
        </ScrollView>
      )}

      {/* ── Success Modal ── */}
      <SuccessModal
        visible={showSuccess}
        title="Request Submitted!"
        message="Your e-Burol request has been submitted for review. You will be notified once it is approved and a session is scheduled."
        buttonText="View My Sessions"
        onClose={() => {
          setShowSuccess(false);
          setActiveTab('sessions');
          loadRequests();
        }}
      />

      {/* ── Session Consent Modal ── */}
      <Modal
        visible={showConsent}
        animationType="slide"
        transparent
        onRequestClose={() => setShowConsent(false)}
      >
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' }}>
          <View style={{ backgroundColor: '#fff', borderTopLeftRadius: 32, borderTopRightRadius: 32, padding: 28, maxHeight: '85%' }}>
            {/* Handle */}
            <View style={{ width: 40, height: 4, borderRadius: 2, backgroundColor: '#e7d5c8', alignSelf: 'center', marginBottom: 20 }} />

            {/* Header */}
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 20 }}>
              <View style={{ width: 48, height: 48, borderRadius: 16, backgroundColor: '#fff7ed', alignItems: 'center', justifyContent: 'center' }}>
                <Shield size={24} color="#F97316" />
              </View>
              <View>
                <Text style={{ fontSize: 20, fontWeight: '800', color: '#1c1917' }}>Session Consent</Text>
                <Text style={{ fontSize: 13, color: '#78716c' }}>Read carefully before joining</Text>
              </View>
            </View>

            <ScrollView style={{ maxHeight: 260 }} showsVerticalScrollIndicator={false}>
              <View style={{ backgroundColor: '#fff7ed', borderRadius: 16, padding: 14, marginBottom: 16, borderLeftWidth: 4, borderLeftColor: '#F97316' }}>
                <Text style={{ fontSize: 13, color: '#78716c', lineHeight: 20 }}>
                  By joining this session, you acknowledge and agree to the following terms:
                </Text>
              </View>

              {[
                'This session is supervised and recorded by authorized BJMP personnel.',
                'You must maintain respectful and appropriate conduct throughout the session.',
                'The session may be immediately terminated if you violate conduct guidelines.',
                'No unauthorized recording, screenshotting, or sharing of the session content is permitted.',
                'You may not disclose any information shared during the session.',
                'Session duration is strictly limited to 30 minutes.',
                'Inmate information will not be shared or displayed during the session.',
              ].map((item, i) => (
                <View key={i} style={{ flexDirection: 'row', gap: 10, marginBottom: 10 }}>
                  <View style={{ width: 20, height: 20, borderRadius: 10, backgroundColor: '#fff7ed', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Text style={{ fontSize: 11, fontWeight: '800', color: '#F97316' }}>{i + 1}</Text>
                  </View>
                  <Text style={{ fontSize: 13, color: '#44403c', flex: 1, lineHeight: 19 }}>{item}</Text>
                </View>
              ))}
            </ScrollView>

            {/* Consent Checkbox */}
            <Pressable
              onPress={() => setConsentChecked(!consentChecked)}
              style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 16, marginBottom: 20, backgroundColor: consentChecked ? '#f0fdf4' : '#f9fafb', borderRadius: 14, padding: 14, borderWidth: 1.5, borderColor: consentChecked ? '#86efac' : '#e5e7eb' }}
            >
              <View style={{ width: 24, height: 24, borderRadius: 8, backgroundColor: consentChecked ? '#22c55e' : '#fff', borderWidth: 2, borderColor: consentChecked ? '#22c55e' : '#d1d5db', alignItems: 'center', justifyContent: 'center' }}>
                {consentChecked && <Text style={{ color: '#fff', fontSize: 14, fontWeight: '900' }}>✓</Text>}
              </View>
              <Text style={{ fontSize: 13, color: '#44403c', flex: 1, lineHeight: 18, fontWeight: '500' }}>
                I have read and agree to the e-Burol Session Guidelines and Terms
              </Text>
            </Pressable>

            {/* Buttons */}
            <View style={{ gap: 10 }}>
              <Pressable
                onPress={handleConfirmJoin}
                style={({ pressed }) => ({
                  backgroundColor: !consentChecked ? '#fdba74' : pressed ? '#2563eb' : '#3b82f6',
                  borderRadius: 18,
                  paddingVertical: 15,
                  alignItems: 'center',
                  shadowColor: '#3b82f6',
                  shadowOpacity: consentChecked ? 0.3 : 0,
                  shadowRadius: 10,
                  elevation: consentChecked ? 4 : 0,
                  flexDirection: 'row',
                  justifyContent: 'center',
                  gap: 8,
                })}
              >
                <Play size={18} color="#fff" />
                <Text style={{ color: '#fff', fontSize: 15, fontWeight: '800' }}>I Consent & Join Session</Text>
              </Pressable>
              <Pressable
                onPress={() => setShowConsent(false)}
                style={{ paddingVertical: 13, alignItems: 'center' }}
              >
                <Text style={{ fontSize: 15, color: '#78716c', fontWeight: '600' }}>Cancel</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
