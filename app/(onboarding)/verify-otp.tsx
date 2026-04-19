import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TextInput, Alert, ScrollView, KeyboardAvoidingView, Platform, Dimensions } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '@/components/ui/button';
import { CheckboxWithLabel } from '@/components/forms/CheckboxWithLabel';
import { ArrowLeft, MessageSquare, Shield } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';
import { mockVerifyOTP, mockSendOTP } from '@/services/mockApi';

const { height } = Dimensions.get('window');

export default function VerifyOTPScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { login } = useAuth();
  
  // Support both registration (mobile) and login (identifier)
  const mobile = params.mobile as string;
  const identifier = params.identifier as string;
  const isEmail = params.isEmail === 'true';
  const isLoginFlow = !!identifier;
  
  const displayValue = identifier || mobile;

  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(60);
  const [agreedToConsent, setAgreedToConsent] = useState(!isLoginFlow); // Auto-agree for registration
  const inputRefs = useRef<Array<TextInput | null>>([]);

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  const handleOTPChange = (value: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const otpCode = otp.join('');
    if (otpCode.length !== 6) {
      Alert.alert('Error', 'Please enter the complete 6-digit code');
      return;
    }

    if (isLoginFlow && !agreedToConsent) {
      Alert.alert('Required', 'Please agree to the Data Privacy Policy to continue');
      return;
    }

    try {
      setIsLoading(true);
      const isValid = await mockVerifyOTP(otpCode);
      
      if (isValid) {
        if (isLoginFlow) {
          // Login flow - create mock user and login
          const mockUser = {
            id: `user_${Date.now()}`,
            firstName: 'Juan',
            lastName: 'Dela Cruz',
            mobile: isEmail ? '' : displayValue,
            email: isEmail ? displayValue : '',
            consentGiven: true,
            createdAt: new Date().toISOString(),
          };
          
          const mockToken = `token_${Date.now()}`;
          await login(mockUser, mockToken);
          
          Alert.alert('Success', 'Login successful!', [
            { text: 'OK', onPress: () => router.replace('/(app)/(tabs)' as any) },
          ]);
        } else {
          // Registration flow - proceed to profile setup
          router.push({ 
            pathname: '/(onboarding)/profile-setup', 
            params: { mobile } 
          });
        }
      }
    } catch (error: any) {
      Alert.alert('Verification Failed', error.message || 'Invalid OTP code');
      setOtp(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    if (resendTimer > 0) return;
    try {
      const phoneNumber = isEmail ? '09123456789' : displayValue;
      await mockSendOTP(phoneNumber);
      setResendTimer(60);
      Alert.alert('Sent!', 'New OTP sent to your mobile number');
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to resend OTP');
    }
  };

  const allFilled = otp.every(d => d !== '');
  const canProceed = allFilled && (isLoginFlow ? agreedToConsent : true);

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
            height: height * 0.25,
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
            <View
              style={{
                width: 48,
                height: 48,
                borderRadius: 16,
                backgroundColor: 'rgba(255,255,255,0.25)',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 12,
              }}
            >
              <MessageSquare size={24} color="#fff" />
            </View>
            <Text style={{ fontSize: 28, fontWeight: '800', color: '#fff', marginBottom: 6 }}>
              {isLoginFlow ? 'Verify Identity' : 'Verify OTP'}
            </Text>
            <Text style={{ fontSize: 14, color: 'rgba(255,255,255,0.9)', lineHeight: 20 }}>
              Code sent to {displayValue}
            </Text>
          </View>
        </View>

        {/* Content */}
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 28, paddingBottom: 32 }}
          keyboardShouldPersistTaps="handled"
        >
          <View style={{ gap: 24 }}>
            {/* OTP Inputs */}
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8 }}>
              {otp.map((digit, index) => (
                <TextInput
                  key={index}
                  ref={(ref) => {
                    inputRefs.current[index] = ref;
                  }}
                  value={digit}
                  onChangeText={(value) => handleOTPChange(value, index)}
                  onKeyPress={(e) => handleKeyPress(e, index)}
                  keyboardType="number-pad"
                  maxLength={1}
                  style={{
                    flex: 1,
                    aspectRatio: 0.83,
                    textAlign: 'center',
                    fontSize: 24,
                    fontWeight: '700',
                    borderWidth: 2,
                    borderColor: digit ? '#F97316' : '#e7d5c8',
                    borderRadius: 16,
                    backgroundColor: digit ? '#fff7ed' : '#fff',
                    color: '#1c1917',
                  }}
                  selectionColor="transparent"
                />
              ))}
            </View>

            {/* Consent Checkbox for Login Flow */}
            {isLoginFlow && (
              <View
                style={{
                  backgroundColor: '#fff7ed',
                  borderRadius: 16,
                  padding: 16,
                }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12, marginBottom: 12 }}>
                  <View
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 10,
                      backgroundColor: '#F97316',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Shield size={18} color="#fff" />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 14, fontWeight: '700', color: '#1c1917', marginBottom: 4 }}>
                      Data Privacy Consent
                    </Text>
                    <Text style={{ fontSize: 12, color: '#78716c', lineHeight: 18 }}>
                      By continuing, you consent to the collection and processing of your personal information in accordance with our Data Privacy Policy
                    </Text>
                  </View>
                </View>
                <CheckboxWithLabel
                  checked={agreedToConsent}
                  onValueChange={setAgreedToConsent}
                  label="I have read and agree to the Data Privacy Policy"
                />
              </View>
            )}

            {/* Verify Button */}
            <Button
              size="lg"
              onPress={handleVerify}
              disabled={isLoading || !canProceed}
              className="rounded-2xl"
            >
              <Text style={{ color: '#fff', fontSize: 16, fontWeight: '700' }}>
                {isLoading ? 'Verifying...' : isLoginFlow ? 'Verify & Sign In' : 'Verify Code'}
              </Text>
            </Button>

            {/* Resend */}
            <View style={{ alignItems: 'center' }}>
              <Text style={{ fontSize: 14, color: '#78716c', marginBottom: 6 }}>
                Didn't receive the code?
              </Text>
              <Button
                variant="ghost"
                size="sm"
                onPress={handleResend}
                disabled={resendTimer > 0}
              >
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: '700',
                    color: resendTimer > 0 ? '#a8a29e' : '#F97316',
                  }}
                >
                  {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend OTP'}
                </Text>
              </Button>
            </View>

            {/* Dev hint */}
            <View
              style={{
                backgroundColor: '#fff7ed',
                borderRadius: 16,
                padding: 16,
                borderWidth: 1,
                borderColor: '#fed7aa',
              }}
            >
              <Text style={{ fontSize: 13, fontWeight: '700', color: '#F97316', marginBottom: 4 }}>
                Test Mode
              </Text>
              <Text style={{ fontSize: 12, color: '#78716c', lineHeight: 18 }}>
                Check the console logs for the generated OTP code
              </Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
