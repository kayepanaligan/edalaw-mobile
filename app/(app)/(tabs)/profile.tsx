import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  Alert,
  Pressable,
  Modal,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';
import { useSidebar } from '@/contexts/SidebarContext';
import * as ImagePicker from 'expo-image-picker';
import { useCameraPermissions } from 'expo-camera';
import { SuccessModal } from '@/components/SuccessModal';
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
  ArrowLeft,
  X,
  Upload,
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
      style={({ pressed }) => ({
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingHorizontal: 16,
        paddingVertical: 14,
        backgroundColor: pressed && onPress ? '#fff7ed' : 'transparent',
      })}
      disabled={!onPress}
    >
      <View style={{ width: 36, height: 36, backgroundColor: '#fff7ed', borderRadius: 12, alignItems: 'center', justifyContent: 'center' }}>
        {icon}
      </View>
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 12, color: '#a8a29e', fontWeight: '500' }}>{label}</Text>
        {value ? <Text style={{ fontSize: 14, fontWeight: '600', color: '#1c1917', marginTop: 1 }}>{value}</Text> : null}
      </View>
      {rightElement ?? (onPress ? <ChevronRight size={16} color="#9CA3AF" /> : null)}
    </Pressable>
  );
}

function Divider() {
  return <View style={{ height: 1, backgroundColor: '#f3e8dc', marginHorizontal: 16 }} />;
}

export default function ProfileScreen() {
  const router = useRouter();
  const { user, logout, updateUser } = useAuth();
  const { openSidebar } = useSidebar();
  const [cameraPermission, requestCameraPermission] = useCameraPermissions();

  // Edit modal state
  const [showEditModal, setShowEditModal] = useState(false);
  const [editFirstName, setEditFirstName] = useState('');
  const [editLastName, setEditLastName] = useState('');
  const [editMiddleName, setEditMiddleName] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editSelfie, setEditSelfie] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showPhotoOptions, setShowPhotoOptions] = useState(false);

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

  const openEditModal = () => {
    if (!user) return;
    setEditFirstName(user.firstName);
    setEditLastName(user.lastName);
    setEditMiddleName(user.middleName ?? '');
    setEditEmail(user.email ?? '');
    setEditSelfie(null);
    setShowEditModal(true);
  };

  const handlePickSelfie = async (fromCamera: boolean) => {
    setShowPhotoOptions(false);
    try {
      let result;
      if (fromCamera) {
        const { status } = await requestCameraPermission();
        if (status !== 'granted') {
          Alert.alert('Permission Required', 'Camera access is needed to take a photo.');
          return;
        }
        result = await ImagePicker.launchCameraAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.Images,
          allowsEditing: true,
          aspect: [1, 1],
          quality: 0.8,
        });
      } else {
        result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.Images,
          allowsEditing: true,
          aspect: [1, 1],
          quality: 0.8,
        });
      }
      if (!result.canceled && result.assets[0]) {
        setEditSelfie(result.assets[0].uri);
      }
    } catch {
      Alert.alert('Error', 'Failed to pick image.');
    }
  };

  const handleSaveProfile = async () => {
    if (!editFirstName.trim() || !editLastName.trim()) {
      Alert.alert('Required', 'First name and last name are required.');
      return;
    }
    if (!user) return;

    try {
      setIsSaving(true);
      await updateUser({
        ...user,
        firstName: editFirstName.trim(),
        lastName: editLastName.trim(),
        middleName: editMiddleName.trim() || undefined,
        email: editEmail.trim() || undefined,
        selfieUrl: editSelfie ?? user.selfieUrl,
      });
      setShowEditModal(false);
      setShowSuccess(true);
    } catch {
      Alert.alert('Error', 'Failed to save profile changes.');
    } finally {
      setIsSaving(false);
    }
  };

  if (!user) return null;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f9fafb' }} edges={['top']}>
      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        {/* ── Header ── */}
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 12, paddingBottom: 16 }}>
          <Pressable
            onPress={openSidebar}
            style={({ pressed }) => ({
              width: 40, height: 40,
              backgroundColor: pressed ? '#f3e8dc' : '#fff',
              borderRadius: 16,
              alignItems: 'center', justifyContent: 'center',
              shadowColor: '#F97316', shadowOpacity: 0.1, shadowRadius: 8, elevation: 2,
            })}
          >
            <Menu size={20} color="#F97316" />
          </Pressable>
          <Text style={{ fontSize: 18, fontWeight: '800', color: '#1c1917' }}>My Profile</Text>
          <Pressable
            onPress={openEditModal}
            style={({ pressed }) => ({
              width: 40, height: 40,
              backgroundColor: pressed ? '#f3e8dc' : '#fff7ed',
              borderRadius: 16, alignItems: 'center', justifyContent: 'center',
              borderWidth: 1.5, borderColor: '#fed7aa',
            })}
          >
            <Edit2 size={18} color="#F97316" />
          </Pressable>
        </View>

        {/* ── Profile Card ── */}
        <View style={{ marginHorizontal: 20, marginBottom: 20, backgroundColor: '#fff', borderRadius: 28, overflow: 'hidden', shadowColor: '#F97316', shadowOpacity: 0.1, shadowRadius: 16, elevation: 4 }}>
          {/* Banner */}
          <View style={{ backgroundColor: '#F97316', height: 96 }}>
            <View style={{ position: 'absolute', top: -20, right: -20, width: 100, height: 100, borderRadius: 50, backgroundColor: 'rgba(255,255,255,0.1)' }} />
            <View style={{ position: 'absolute', bottom: -15, left: 40, width: 60, height: 60, borderRadius: 30, backgroundColor: 'rgba(255,255,255,0.08)' }} />
          </View>

          {/* Avatar + Info */}
          <View style={{ alignItems: 'center', marginTop: -44, paddingBottom: 24, paddingHorizontal: 20 }}>
            <View style={{ position: 'relative' }}>
              <View style={{ width: 88, height: 88, borderRadius: 44, borderWidth: 4, borderColor: '#fff', backgroundColor: '#fff7ed', alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.12, shadowRadius: 8, elevation: 4 }}>
                {user.selfieUrl ? (
                  <Image source={{ uri: user.selfieUrl }} style={{ width: 80, height: 80, borderRadius: 40 }} />
                ) : (
                  <User size={34} color="#F97316" />
                )}
              </View>
              <Pressable
                onPress={openEditModal}
                style={{ position: 'absolute', bottom: -2, right: -2, width: 28, height: 28, backgroundColor: '#F97316', borderRadius: 14, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#fff' }}
              >
                <Camera size={13} color="#fff" />
              </Pressable>
            </View>

            <Text style={{ fontSize: 20, fontWeight: '800', color: '#1c1917', marginTop: 14 }}>
              {user.firstName} {user.lastName}
            </Text>
            <Text style={{ fontSize: 14, color: '#78716c', marginTop: 2 }}>{user.mobile}</Text>

            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 10, backgroundColor: '#f0fdf4', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20, borderWidth: 1, borderColor: '#bbf7d0' }}>
              <View style={{ width: 7, height: 7, borderRadius: 3.5, backgroundColor: '#22c55e' }} />
              <Text style={{ fontSize: 12, fontWeight: '700', color: '#16a34a' }}>Identity Verified</Text>
            </View>
          </View>
        </View>

        {/* ── Personal Information ── */}
        <View style={{ marginHorizontal: 20, marginBottom: 14, backgroundColor: '#fff', borderRadius: 24, overflow: 'hidden', shadowColor: '#F97316', shadowOpacity: 0.06, shadowRadius: 10, elevation: 1 }}>
          <Text style={{ fontSize: 11, fontWeight: '800', color: '#a8a29e', textTransform: 'uppercase', letterSpacing: 1, paddingHorizontal: 16, paddingTop: 16, paddingBottom: 8 }}>
            Personal Information
          </Text>
          <Divider />
          <ProfileRow
            icon={<User size={16} color="#F97316" />}
            label="Full Name"
            value={`${user.firstName}${user.middleName ? ' ' + user.middleName : ''} ${user.lastName}`}
            onPress={openEditModal}
          />
          <Divider />
          <ProfileRow
            icon={<Phone size={16} color="#F97316" />}
            label="Mobile Number"
            value={user.mobile}
          />
          {user.email ? (
            <>
              <Divider />
              <ProfileRow
                icon={<Mail size={16} color="#F97316" />}
                label="Email Address"
                value={user.email}
                onPress={openEditModal}
              />
            </>
          ) : (
            <>
              <Divider />
              <ProfileRow
                icon={<Mail size={16} color="#F97316" />}
                label="Email Address"
                value="Not provided"
                onPress={openEditModal}
              />
            </>
          )}
          <Divider />
          <ProfileRow
            icon={<CreditCard size={16} color="#F97316" />}
            label="Valid ID"
            value={user.idImageUrl ? 'ID Uploaded ✓' : 'No ID on file'}
            onPress={() => Alert.alert('Update ID', 'ID re-upload coming soon.')}
          />
        </View>

        {/* ── Account & Security ── */}
        <View style={{ marginHorizontal: 20, marginBottom: 14, backgroundColor: '#fff', borderRadius: 24, overflow: 'hidden', shadowColor: '#F97316', shadowOpacity: 0.06, shadowRadius: 10, elevation: 1 }}>
          <Text style={{ fontSize: 11, fontWeight: '800', color: '#a8a29e', textTransform: 'uppercase', letterSpacing: 1, paddingHorizontal: 16, paddingTop: 16, paddingBottom: 8 }}>
            Account & Security
          </Text>
          <Divider />
          <ProfileRow
            icon={<Lock size={16} color="#F97316" />}
            label="Change Password"
            onPress={() => Alert.alert('Change Password', 'Password change coming soon.')}
          />
          <Divider />
          <ProfileRow
            icon={<Bell size={16} color="#F97316" />}
            label="Notification Preferences"
            onPress={() => router.push('/(app)/settings' as any)}
          />
          <Divider />
          <ProfileRow
            icon={<Shield size={16} color="#F97316" />}
            label="Data Privacy Consent"
            onPress={() => router.push('/(app)/privacy-policy' as any)}
            rightElement={
              <View style={{ backgroundColor: user.consentGiven ? '#dcfce7' : '#fee2e2', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 }}>
                <Text style={{ fontSize: 11, fontWeight: '700', color: user.consentGiven ? '#16a34a' : '#dc2626' }}>
                  {user.consentGiven ? 'Active' : 'Inactive'}
                </Text>
              </View>
            }
          />
          <Divider />
          <ProfileRow
            icon={<HelpCircle size={16} color="#F97316" />}
            label="Help & Support"
            onPress={() => router.push('/(app)/help-support' as any)}
          />
        </View>

        {/* ── Logout ── */}
        <View style={{ marginHorizontal: 20, marginBottom: 12 }}>
          <Pressable
            onPress={handleLogout}
            style={({ pressed }) => ({
              backgroundColor: pressed ? '#fee2e2' : '#fef2f2',
              borderWidth: 1.5,
              borderColor: '#fecaca',
              borderRadius: 24,
              paddingVertical: 15,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
            })}
          >
            <LogOut size={18} color="#EF4444" />
            <Text style={{ color: '#ef4444', fontWeight: '800', fontSize: 15 }}>Logout</Text>
          </Pressable>
        </View>

        <Text style={{ fontSize: 12, color: '#a8a29e', textAlign: 'center', marginBottom: 32 }}>
          e-Dalaw Visitor App v1.0.0
        </Text>
      </ScrollView>

      {/* ── Edit Profile Modal ── */}
      <Modal
        visible={showEditModal}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowEditModal(false)}
      >
        <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }} edges={['top']}>
          <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            {/* Modal Header */}
            <View style={{ backgroundColor: '#F97316', paddingHorizontal: 20, paddingTop: 16, paddingBottom: 24 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Pressable
                  onPress={() => setShowEditModal(false)}
                  style={{ width: 36, height: 36, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.25)', alignItems: 'center', justifyContent: 'center' }}
                >
                  <X size={20} color="#fff" />
                </Pressable>
                <Text style={{ fontSize: 18, fontWeight: '800', color: '#fff' }}>Edit Profile</Text>
                <Pressable
                  onPress={handleSaveProfile}
                  disabled={isSaving}
                  style={{ paddingHorizontal: 16, paddingVertical: 8, backgroundColor: 'rgba(255,255,255,0.25)', borderRadius: 14 }}
                >
                  {isSaving ? (
                    <ActivityIndicator size="small" color="#fff" />
                  ) : (
                    <Text style={{ fontSize: 14, fontWeight: '800', color: '#fff' }}>Save</Text>
                  )}
                </Pressable>
              </View>
            </View>

            <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40 }} keyboardShouldPersistTaps="handled">
              {/* Photo Update */}
              <View style={{ alignItems: 'center', marginBottom: 28 }}>
                <View style={{ position: 'relative' }}>
                  <View style={{ width: 100, height: 100, borderRadius: 50, backgroundColor: '#fff7ed', borderWidth: 3, borderColor: '#fed7aa', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                    {editSelfie ? (
                      <Image source={{ uri: editSelfie }} style={{ width: 94, height: 94, borderRadius: 47 }} />
                    ) : user.selfieUrl ? (
                      <Image source={{ uri: user.selfieUrl }} style={{ width: 94, height: 94, borderRadius: 47 }} />
                    ) : (
                      <User size={40} color="#F97316" />
                    )}
                  </View>
                  <Pressable
                    onPress={() => setShowPhotoOptions(true)}
                    style={{ position: 'absolute', bottom: 0, right: 0, width: 32, height: 32, backgroundColor: '#F97316', borderRadius: 16, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#fff' }}
                  >
                    <Camera size={15} color="#fff" />
                  </Pressable>
                </View>
                <Text style={{ fontSize: 13, color: '#78716c', marginTop: 10 }}>Tap camera icon to update photo</Text>
              </View>

              {/* Name Fields */}
              <View style={{ backgroundColor: '#fff', borderRadius: 20, padding: 18, marginBottom: 16, shadowColor: '#F97316', shadowOpacity: 0.07, shadowRadius: 10, elevation: 2 }}>
                <Text style={{ fontSize: 12, fontWeight: '800', color: '#a8a29e', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 14 }}>
                  Personal Details
                </Text>

                <View style={{ marginBottom: 14 }}>
                  <Text style={{ fontSize: 13, fontWeight: '700', color: '#1c1917', marginBottom: 7 }}>
                    First Name <Text style={{ color: '#ef4444' }}>*</Text>
                  </Text>
                  <TextInput
                    value={editFirstName}
                    onChangeText={setEditFirstName}
                    placeholder="First name"
                    placeholderTextColor="#a8a29e"
                    autoCapitalize="words"
                    style={{ height: 50, borderWidth: 1.5, borderColor: '#e7d5c8', borderRadius: 14, paddingHorizontal: 14, fontSize: 15, color: '#1c1917', backgroundColor: '#fffaf7' }}
                  />
                </View>

                <View style={{ marginBottom: 14 }}>
                  <Text style={{ fontSize: 13, fontWeight: '700', color: '#1c1917', marginBottom: 7 }}>
                    Last Name <Text style={{ color: '#ef4444' }}>*</Text>
                  </Text>
                  <TextInput
                    value={editLastName}
                    onChangeText={setEditLastName}
                    placeholder="Last name"
                    placeholderTextColor="#a8a29e"
                    autoCapitalize="words"
                    style={{ height: 50, borderWidth: 1.5, borderColor: '#e7d5c8', borderRadius: 14, paddingHorizontal: 14, fontSize: 15, color: '#1c1917', backgroundColor: '#fffaf7' }}
                  />
                </View>

                <View>
                  <Text style={{ fontSize: 13, fontWeight: '700', color: '#1c1917', marginBottom: 7 }}>
                    Middle Name <Text style={{ fontSize: 12, color: '#a8a29e', fontWeight: '400' }}>(Optional)</Text>
                  </Text>
                  <TextInput
                    value={editMiddleName}
                    onChangeText={setEditMiddleName}
                    placeholder="Middle name"
                    placeholderTextColor="#a8a29e"
                    autoCapitalize="words"
                    style={{ height: 50, borderWidth: 1.5, borderColor: '#e7d5c8', borderRadius: 14, paddingHorizontal: 14, fontSize: 15, color: '#1c1917', backgroundColor: '#fffaf7' }}
                  />
                </View>
              </View>

              {/* Contact */}
              <View style={{ backgroundColor: '#fff', borderRadius: 20, padding: 18, marginBottom: 16, shadowColor: '#F97316', shadowOpacity: 0.07, shadowRadius: 10, elevation: 2 }}>
                <Text style={{ fontSize: 12, fontWeight: '800', color: '#a8a29e', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 14 }}>
                  Contact
                </Text>

                <View style={{ marginBottom: 4 }}>
                  <Text style={{ fontSize: 13, fontWeight: '700', color: '#1c1917', marginBottom: 7 }}>
                    Email Address <Text style={{ fontSize: 12, color: '#a8a29e', fontWeight: '400' }}>(Optional)</Text>
                  </Text>
                  <TextInput
                    value={editEmail}
                    onChangeText={setEditEmail}
                    placeholder="your@email.com"
                    placeholderTextColor="#a8a29e"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    style={{ height: 50, borderWidth: 1.5, borderColor: '#e7d5c8', borderRadius: 14, paddingHorizontal: 14, fontSize: 15, color: '#1c1917', backgroundColor: '#fffaf7' }}
                  />
                </View>

                {/* Mobile (read-only) */}
                <View style={{ marginTop: 14 }}>
                  <Text style={{ fontSize: 13, fontWeight: '700', color: '#1c1917', marginBottom: 7 }}>Mobile Number</Text>
                  <View style={{ height: 50, borderWidth: 1.5, borderColor: '#e7d5c8', borderRadius: 14, paddingHorizontal: 14, justifyContent: 'center', backgroundColor: '#f9fafb' }}>
                    <Text style={{ fontSize: 15, color: '#9ca3af' }}>{user.mobile}</Text>
                  </View>
                  <Text style={{ fontSize: 11, color: '#a8a29e', marginTop: 4 }}>Mobile number cannot be changed</Text>
                </View>
              </View>

              {/* Save Button */}
              <Pressable
                onPress={handleSaveProfile}
                disabled={isSaving}
                style={({ pressed }) => ({
                  backgroundColor: isSaving ? '#fdba74' : pressed ? '#ea580c' : '#F97316',
                  borderRadius: 18,
                  paddingVertical: 15,
                  alignItems: 'center',
                  shadowColor: '#F97316',
                  shadowOpacity: isSaving ? 0 : 0.35,
                  shadowRadius: 12,
                  elevation: isSaving ? 0 : 5,
                  flexDirection: 'row',
                  justifyContent: 'center',
                  gap: 8,
                })}
              >
                {isSaving ? (
                  <ActivityIndicator size="small" color="#fff" />
                ) : null}
                <Text style={{ color: '#fff', fontSize: 16, fontWeight: '800' }}>
                  {isSaving ? 'Saving...' : 'Save Changes'}
                </Text>
              </Pressable>
            </ScrollView>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </Modal>

      {/* ── Photo Options Modal ── */}
      <Modal
        visible={showPhotoOptions}
        animationType="fade"
        transparent
        onRequestClose={() => setShowPhotoOptions(false)}
      >
        <Pressable
          style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' }}
          onPress={() => setShowPhotoOptions(false)}
        >
          <View style={{ backgroundColor: '#fff', borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 24 }}>
            <Text style={{ fontSize: 16, fontWeight: '800', color: '#1c1917', marginBottom: 16, textAlign: 'center' }}>
              Update Profile Photo
            </Text>
            <Pressable
              onPress={() => handlePickSelfie(true)}
              style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: pressed ? '#fff7ed' : '#fff', padding: 16, borderRadius: 16, marginBottom: 8 })}
            >
              <View style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: '#fff7ed', alignItems: 'center', justifyContent: 'center' }}>
                <Camera size={22} color="#F97316" />
              </View>
              <View>
                <Text style={{ fontSize: 15, fontWeight: '700', color: '#1c1917' }}>Take Photo</Text>
                <Text style={{ fontSize: 12, color: '#78716c' }}>Use camera to capture a new selfie</Text>
              </View>
            </Pressable>
            <Pressable
              onPress={() => handlePickSelfie(false)}
              style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: pressed ? '#fff7ed' : '#fff', padding: 16, borderRadius: 16, marginBottom: 16 })}
            >
              <View style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: '#fff7ed', alignItems: 'center', justifyContent: 'center' }}>
                <Upload size={22} color="#F97316" />
              </View>
              <View>
                <Text style={{ fontSize: 15, fontWeight: '700', color: '#1c1917' }}>Choose from Gallery</Text>
                <Text style={{ fontSize: 12, color: '#78716c' }}>Select a photo from your library</Text>
              </View>
            </Pressable>
            <Pressable
              onPress={() => setShowPhotoOptions(false)}
              style={{ paddingVertical: 12, alignItems: 'center' }}
            >
              <Text style={{ fontSize: 15, color: '#78716c', fontWeight: '600' }}>Cancel</Text>
            </Pressable>
          </View>
        </Pressable>
      </Modal>

      {/* ── Success Modal ── */}
      <SuccessModal
        visible={showSuccess}
        title="Profile Updated!"
        message="Your profile has been successfully updated."
        buttonText="Done"
        onClose={() => setShowSuccess(false)}
      />
    </SafeAreaView>
  );
}
