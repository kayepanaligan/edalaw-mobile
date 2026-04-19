import React, { useState } from 'react';
import { View, Text, ScrollView, Alert, KeyboardAvoidingView, Platform, Dimensions, Modal, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { FormField } from '@/components/forms/FormField';
import { CheckboxWithLabel } from '@/components/forms/CheckboxWithLabel';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Mail, Phone, Lock, Shield, X } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';

const { height } = Dimensions.get('window');

const loginSchema = z.object({
  identifier: z
    .string()
    .min(1, 'Email or mobile number is required')
    .refine(
      (val) => {
        // Check if it's an email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        // Check if it's a Philippine mobile number
        const mobileRegex = /^09\d{9}$/;
        
        return emailRegex.test(val) || mobileRegex.test(val);
      },
      { message: 'Invalid email or mobile number format' }
    ),
  password: z
    .string()
    .min(6, 'Password must be at least 6 characters'),
  agreedToConsent: z
    .boolean()
    .refine((val) => val === true, {
      message: 'You must agree to the Data Privacy Policy',
    }),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginScreen() {
  const router = useRouter();
  const { login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [showConsentModal, setShowConsentModal] = useState(false);
  const [agreedToConsent, setAgreedToConsent] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      identifier: '',
      password: '',
      agreedToConsent: false,
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    if (!agreedToConsent) {
      Alert.alert('Consent Required', 'Please read and agree to the Data Privacy Policy to continue');
      return;
    }

    setIsLoading(true);
    try {
      // Determine if identifier is email or mobile
      const isEmail = data.identifier.includes('@');
      
      // Store login data for OTP verification
      // In real app, this would validate credentials first, then send OTP
      router.push({
        pathname: '/(onboarding)/verify-otp' as any,
        params: {
          identifier: data.identifier,
          isEmail: isEmail.toString(),
        },
      });
    } catch (error) {
      Alert.alert('Error', 'An error occurred during login');
      console.error('Login error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }} edges={['top', 'left', 'right']}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Hero Section */}
        <View
          style={{
            backgroundColor: '#F97316',
            height: height * 0.28,
            borderBottomLeftRadius: 32,
            borderBottomRightRadius: 32,
            paddingHorizontal: 24,
            paddingTop: 16,
            overflow: 'hidden',
          }}
        >
          {/* Decorative elements */}
          <View
            style={{
              position: 'absolute',
              top: -30,
              right: -30,
              width: 120,
              height: 120,
              borderRadius: 60,
              backgroundColor: 'rgba(255,255,255,0.1)',
            }}
          />
          <View
            style={{
              position: 'absolute',
              bottom: -20,
              left: -20,
              width: 80,
              height: 80,
              borderRadius: 40,
              backgroundColor: 'rgba(255,255,255,0.08)',
            }}
          />

          {/* Back Button */}
          <Button
            variant="ghost"
            size="icon"
            onPress={() => router.back()}
            className="mb-4 -ml-2 self-start"
            style={{ backgroundColor: 'rgba(255,255,255,0.2)' }}
          >
            <ArrowLeft size={24} color="#fff" />
          </Button>

          {/* Title */}
          <View style={{ marginTop: 8 }}>
            <Text style={{ fontSize: 32, fontWeight: '800', color: '#fff', marginBottom: 8 }}>
              Welcome Back
            </Text>
            <Text style={{ fontSize: 15, color: 'rgba(255,255,255,0.9)', lineHeight: 22 }}>
              Sign in to access your visitor dashboard
            </Text>
          </View>
        </View>

        {/* Form Section */}
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 28, paddingBottom: 32 }}
          keyboardShouldPersistTaps="handled"
        >
          <View style={{ gap: 20 }}>
            {/* Identifier Field (Email or Mobile) */}
            <View style={{ position: 'relative' }}>
              <Controller
                control={control}
                name="identifier"
                render={({ field: { onChange, onBlur, value } }) => (
                  <FormField
                    label="Email or Mobile Number"
                    placeholder="email@example.com or 09XXXXXXXXX"
                    keyboardType="email-address"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    error={errors.identifier?.message}
                    autoCapitalize="none"
                  />
                )}
              />
              <View style={{ position: 'absolute', right: 16, top: 44 }}>
                {watch('identifier').includes('@') ? (
                  <Mail size={20} color="#a8a29e" />
                ) : (
                  <Phone size={20} color="#a8a29e" />
                )}
              </View>
            </View>

            {/* Password Field */}
            <View style={{ position: 'relative' }}>
              <Controller
                control={control}
                name="password"
                render={({ field: { onChange, onBlur, value } }) => (
                  <FormField
                    label="Password"
                    placeholder="Enter your password"
                    secureTextEntry
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    error={errors.password?.message}
                    autoCapitalize="none"
                  />
                )}
              />
              <View style={{ position: 'absolute', right: 16, top: 44 }}>
                <Lock size={20} color="#a8a29e" />
              </View>
            </View>

            {/* Data Privacy Policy Link */}
            <View style={{ alignItems: 'center', marginTop: 4 }}>
              <Pressable
                onPress={() => setShowConsentModal(true)}
                style={({ pressed }) => ({
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 8,
                  padding: 12,
                  opacity: pressed ? 0.7 : 1,
                })}
              >
                <Shield size={18} color="#F97316" />
                <Text style={{ fontSize: 15, color: '#F97316', fontWeight: '700', textDecorationLine: 'underline' }}>
                  Read Data Privacy Policy & Terms
                </Text>
              </Pressable>
              {agreedToConsent && (
                <View style={{ marginTop: 8, flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <View style={{ width: 18, height: 18, borderRadius: 9, backgroundColor: '#10B981', alignItems: 'center', justifyContent: 'center' }}>
                    <Text style={{ color: '#fff', fontSize: 12, fontWeight: 'bold' }}>✓</Text>
                  </View>
                  <Text style={{ fontSize: 13, color: '#10B981', fontWeight: '600' }}>Policy agreed</Text>
                </View>
              )}
            </View>

            {/* Sign In Button */}
            <Button
              size="lg"
              onPress={handleSubmit(onSubmit)}
              disabled={isLoading || !agreedToConsent}
              className="rounded-2xl mt-4"
            >
              <Text style={{ color: '#fff', fontSize: 16, fontWeight: '700' }}>
                {isLoading ? 'Signing In...' : 'Sign In'}
              </Text>
            </Button>

            {/* Sign Up Link */}
            <View style={{ alignItems: 'center', marginTop: 20 }}>
              <Text style={{ fontSize: 14, color: '#78716c' }}>
                Don't have an account?{' '}
                <Text
                  style={{ color: '#F97316', fontWeight: '600' }}
                  onPress={() => router.push('/(onboarding)/register')}
                >
                  Sign Up
                </Text>
              </Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Data Privacy Policy Modal */}
      <Modal
        visible={showConsentModal}
        animationType="slide"
        transparent={false}
        onRequestClose={() => setShowConsentModal(false)}
      >
        <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }} edges={['top', 'left', 'right']}>
          {/* Modal Header */}
          <View style={{ backgroundColor: '#F97316', paddingHorizontal: 24, paddingTop: 16, paddingBottom: 20 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.25)', alignItems: 'center', justifyContent: 'center' }}>
                  <Shield size={22} color="#fff" />
                </View>
                <Text style={{ fontSize: 22, fontWeight: '800', color: '#fff' }}>Data Privacy Policy</Text>
              </View>
              <Pressable
                onPress={() => setShowConsentModal(false)}
                style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.25)', alignItems: 'center', justifyContent: 'center' }}
              >
                <X size={20} color="#fff" />
              </Pressable>
            </View>
          </View>

          {/* Modal Content */}
          <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 24 }}>
            <View style={{ backgroundColor: '#fff7ed', borderRadius: 16, padding: 16, marginBottom: 20, borderLeftWidth: 4, borderLeftColor: '#F97316' }}>
              <Text style={{ fontSize: 14, fontWeight: '700', color: '#1c1917', marginBottom: 8 }}>Important Notice</Text>
              <Text style={{ fontSize: 13, color: '#78716c', lineHeight: 20 }}>
                Please read this policy carefully. By agreeing, you consent to the collection and processing of your personal information for visitor management purposes.
              </Text>
            </View>

            <View style={{ gap: 16 }}>
              <View>
                <Text style={{ fontSize: 16, fontWeight: '700', color: '#1c1917', marginBottom: 8 }}>1. Collection of Personal Information</Text>
                <Text style={{ fontSize: 14, color: '#44403c', lineHeight: 22 }}>
                  We collect personal information including your name, contact details (email and mobile number), identification documents, and biometric data (selfie) for the purpose of visitor management and facility security.
                </Text>
              </View>

              <View>
                <Text style={{ fontSize: 16, fontWeight: '700', color: '#1c1917', marginBottom: 8 }}>2. Purpose of Data Processing</Text>
                <Text style={{ fontSize: 14, color: '#44403c', lineHeight: 22 }}>
                  Your personal data will be used for:
                </Text>
                <Text style={{ fontSize: 14, color: '#44403c', lineHeight: 22, marginTop: 8 }}>
                  • Verifying your identity during facility visits{'\n'}
                  • Processing visit requests and approvals{'\n'}
                  • Generating digital visitor passes{'\n'}
                  • Maintaining security logs{'\n'}
                  • Communicating visit-related notifications
                </Text>
              </View>

              <View>
                <Text style={{ fontSize: 16, fontWeight: '700', color: '#1c1917', marginBottom: 8 }}>3. Data Storage and Security</Text>
                <Text style={{ fontSize: 14, color: '#44403c', lineHeight: 22 }}>
                  We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction. Your data is stored securely using encryption and access controls.
                </Text>
              </View>

              <View>
                <Text style={{ fontSize: 16, fontWeight: '700', color: '#1c1917', marginBottom: 8 }}>4. Data Sharing</Text>
                <Text style={{ fontSize: 14, color: '#44403c', lineHeight: 22 }}>
                  Your personal information will not be sold or shared with third parties except when required by law, to facility hosts for visit verification, or with your explicit consent.
                </Text>
              </View>

              <View>
                <Text style={{ fontSize: 16, fontWeight: '700', color: '#1c1917', marginBottom: 8 }}>5. Your Rights</Text>
                <Text style={{ fontSize: 14, color: '#44403c', lineHeight: 22 }}>
                  You have the right to access, correct, delete your data, and withdraw consent at any time. Contact our Data Protection Officer for any privacy-related concerns.
                </Text>
              </View>

              <View>
                <Text style={{ fontSize: 16, fontWeight: '700', color: '#1c1917', marginBottom: 8 }}>6. Consent Withdrawal</Text>
                <Text style={{ fontSize: 14, color: '#44403c', lineHeight: 22 }}>
                  You may withdraw your consent by contacting support. Note that withdrawal may affect your ability to use certain features of the application.
                </Text>
              </View>
            </View>

            <Text style={{ fontSize: 12, color: '#a8a29e', marginTop: 24, textAlign: 'center' }}>
              Last updated: January 2026
            </Text>
          </ScrollView>

          {/* Modal Footer with Checkbox */}
          <View style={{ borderTopWidth: 1, borderTopColor: '#e7d5c8', padding: 24, backgroundColor: '#fff' }}>
            <CheckboxWithLabel
              checked={agreedToConsent}
              onValueChange={setAgreedToConsent}
              label="I have read and agree to the Data Privacy Policy and consent to the collection and processing of my personal information"
            />
            
            <Button
              size="lg"
              onPress={() => {
                if (agreedToConsent) {
                  setShowConsentModal(false);
                } else {
                  Alert.alert('Agreement Required', 'Please check the box to agree to the Data Privacy Policy');
                }
              }}
              disabled={!agreedToConsent}
              className="rounded-2xl mt-4"
            >
              <Text style={{ color: '#fff', fontSize: 16, fontWeight: '700' }}>
                {agreedToConsent ? 'Continue to Login' : 'Agree to Continue'}
              </Text>
            </Button>
          </View>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}
