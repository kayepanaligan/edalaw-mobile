import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Alert,
  Pressable,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';
import { ArrowLeft, Lock, Eye, EyeOff, CheckCircle2 } from 'lucide-react-native';
import { SuccessModal } from '@/components/SuccessModal';

export default function ChangePasswordScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const validatePassword = (password: string): string | null => {
    if (password.length < 8) return 'Password must be at least 8 characters';
    if (!/[A-Z]/.test(password)) return 'Password must contain an uppercase letter';
    if (!/[a-z]/.test(password)) return 'Password must contain a lowercase letter';
    if (!/[0-9]/.test(password)) return 'Password must contain a number';
    return null;
  };

  const handleChangePassword = async () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      Alert.alert('Missing Fields', 'Please fill in all password fields.');
      return;
    }

    if (newPassword !== confirmPassword) {
      Alert.alert('Password Mismatch', 'New password and confirmation do not match.');
      return;
    }

    const validationError = validatePassword(newPassword);
    if (validationError) {
      Alert.alert('Weak Password', validationError);
      return;
    }

    if (newPassword === currentPassword) {
      Alert.alert('Same Password', 'New password must be different from current password.');
      return;
    }

    try {
      setIsSaving(true);
      // Mock password change - in real app, call API
      await new Promise(resolve => setTimeout(resolve, 1000));
      setShowSuccess(true);
    } catch {
      Alert.alert('Error', 'Failed to change password. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleProceed = () => {
    setShowSuccess(false);
    router.back();
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }} edges={['top']}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {/* Header */}
        <View style={{ backgroundColor: '#F97316', paddingHorizontal: 24, paddingTop: 16, paddingBottom: 24 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Pressable
              onPress={() => router.back()}
              style={{ width: 40, height: 40, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.25)', alignItems: 'center', justifyContent: 'center' }}
            >
              <ArrowLeft size={22} color="#fff" />
            </Pressable>
            <Text style={{ fontSize: 20, fontWeight: '800', color: '#fff' }}>Change Password</Text>
          </View>
        </View>

        <ScrollView contentContainerStyle={{ padding: 24 }} showsVerticalScrollIndicator={false}>
          {/* Security Info */}
          <View style={{ backgroundColor: '#fff7ed', borderRadius: 16, padding: 16, marginBottom: 24, borderLeftWidth: 4, borderLeftColor: '#F97316' }}>
            <Text style={{ fontSize: 14, fontWeight: '700', color: '#1c1917', marginBottom: 8 }}>Password Requirements</Text>
            <View style={{ gap: 6 }}>
              {[
                'At least 8 characters long',
                'Contains uppercase and lowercase letters',
                'Contains at least one number',
              ].map((req, index) => (
                <View key={index} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <CheckCircle2 size={14} color="#F97316" />
                  <Text style={{ fontSize: 13, color: '#78716c' }}>{req}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Password Form */}
          <View style={{ backgroundColor: '#fff', borderRadius: 24, padding: 24, marginBottom: 24, shadowColor: '#F97316', shadowOpacity: 0.08, shadowRadius: 12, elevation: 2 }}>
            {/* Current Password */}
            <View style={{ marginBottom: 20 }}>
              <Text style={{ fontSize: 14, fontWeight: '700', color: '#1c1917', marginBottom: 8 }}>
                Current Password
              </Text>
              <View style={{ position: 'relative' }}>
                <TextInput
                  value={currentPassword}
                  onChangeText={setCurrentPassword}
                  placeholder="Enter current password"
                  secureTextEntry={!showCurrent}
                  style={{
                    height: 52,
                    borderWidth: 1.5,
                    borderColor: '#e7d5c8',
                    borderRadius: 14,
                    paddingHorizontal: 16,
                    paddingRight: 50,
                    fontSize: 15,
                    color: '#1c1917',
                    backgroundColor: '#fffaf7',
                  }}
                  placeholderTextColor="#a8a29e"
                />
                <Pressable
                  onPress={() => setShowCurrent(!showCurrent)}
                  style={{ position: 'absolute', right: 16, top: 14 }}
                >
                  {showCurrent ? <Eye size={20} color="#a8a29e" /> : <EyeOff size={20} color="#a8a29e" />}
                </Pressable>
              </View>
            </View>

            {/* New Password */}
            <View style={{ marginBottom: 20 }}>
              <Text style={{ fontSize: 14, fontWeight: '700', color: '#1c1917', marginBottom: 8 }}>
                New Password
              </Text>
              <View style={{ position: 'relative' }}>
                <TextInput
                  value={newPassword}
                  onChangeText={setNewPassword}
                  placeholder="Enter new password"
                  secureTextEntry={!showNew}
                  style={{
                    height: 52,
                    borderWidth: 1.5,
                    borderColor: '#e7d5c8',
                    borderRadius: 14,
                    paddingHorizontal: 16,
                    paddingRight: 50,
                    fontSize: 15,
                    color: '#1c1917',
                    backgroundColor: '#fffaf7',
                  }}
                  placeholderTextColor="#a8a29e"
                />
                <Pressable
                  onPress={() => setShowNew(!showNew)}
                  style={{ position: 'absolute', right: 16, top: 14 }}
                >
                  {showNew ? <Eye size={20} color="#a8a29e" /> : <EyeOff size={20} color="#a8a29e" />}
                </Pressable>
              </View>
            </View>

            {/* Confirm Password */}
            <View>
              <Text style={{ fontSize: 14, fontWeight: '700', color: '#1c1917', marginBottom: 8 }}>
                Confirm New Password
              </Text>
              <View style={{ position: 'relative' }}>
                <TextInput
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  placeholder="Confirm new password"
                  secureTextEntry={!showConfirm}
                  style={{
                    height: 52,
                    borderWidth: 1.5,
                    borderColor: '#e7d5c8',
                    borderRadius: 14,
                    paddingHorizontal: 16,
                    paddingRight: 50,
                    fontSize: 15,
                    color: '#1c1917',
                    backgroundColor: '#fffaf7',
                  }}
                  placeholderTextColor="#a8a29e"
                />
                <Pressable
                  onPress={() => setShowConfirm(!showConfirm)}
                  style={{ position: 'absolute', right: 16, top: 14 }}
                >
                  {showConfirm ? <Eye size={20} color="#a8a29e" /> : <EyeOff size={20} color="#a8a29e" />}
                </Pressable>
              </View>
            </View>
          </View>

          {/* Change Password Button */}
          <Pressable
            onPress={handleChangePassword}
            disabled={isSaving}
            style={({ pressed }) => ({
              backgroundColor: isSaving ? '#fdba74' : pressed ? '#ea580c' : '#F97316',
              borderRadius: 18,
              paddingVertical: 16,
              alignItems: 'center',
              shadowColor: '#F97316',
              shadowOpacity: isSaving ? 0 : 0.35,
              shadowRadius: 12,
              elevation: isSaving ? 0 : 5,
            })}
          >
            <Text style={{ color: '#fff', fontSize: 16, fontWeight: '700' }}>
              {isSaving ? 'Updating...' : 'Change Password'}
            </Text>
          </Pressable>

          <View style={{ height: 32 }} />
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Success Modal */}
      <SuccessModal
        visible={showSuccess}
        title="Password Updated!"
        message="Your password has been successfully changed. Please use your new password for future logins."
        buttonText="Done"
        onClose={handleProceed}
      />
    </SafeAreaView>
  );
}
