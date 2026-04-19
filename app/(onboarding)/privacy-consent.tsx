import React, { useState } from 'react';
import { View, Text, ScrollView, Alert, Pressable } from 'react-native';
import { CheckboxWithLabel } from '@/components/forms/CheckboxWithLabel';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '@/contexts/AuthContext';
import { mockCompleteRegistration } from '@/services/mockApi';
import { ArrowLeft, Shield } from 'lucide-react-native';

export default function PrivacyConsentScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { login } = useAuth();
  
  const [agreed, setAgreed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const mobile = params.mobile as string;
  const firstName = params.firstName as string;
  const lastName = params.lastName as string;
  const middleName = params.middleName as string;
  const idImage = params.idImage as string;
  const selfieImage = params.selfieImage as string;

  const handleAgree = async () => {
    if (!agreed) {
      Alert.alert('Required', 'Please agree to the privacy policy to continue');
      return;
    }

    try {
      setIsLoading(true);

      // Complete registration
      const userProfile = await mockCompleteRegistration(mobile, {
        firstName,
        lastName,
        middleName,
        email: '',
        idImageUrl: idImage,
        selfieUrl: selfieImage,
      });

      // Generate mock token
      const token = `token_${Date.now()}`;

      // Login user
      await login(userProfile, token);

      // Navigate to main app
      router.replace('/(app)/(tabs)' as any);
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to complete registration');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff7ed' }}>
      {/* Orange top bar */}
      <View
        style={{
          backgroundColor: '#F97316',
          paddingTop: 8,
          paddingBottom: 28,
          paddingHorizontal: 20,
          borderBottomLeftRadius: 32,
          borderBottomRightRadius: 32,
        }}
      >
        <Pressable
          onPress={() => router.back()}
          style={{
            width: 38,
            height: 38,
            borderRadius: 14,
            backgroundColor: 'rgba(255,255,255,0.25)',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 16,
          }}
        >
          <ArrowLeft size={20} color="#fff" />
        </Pressable>
        <View
          style={{
            width: 48,
            height: 48,
            borderRadius: 18,
            backgroundColor: 'rgba(255,255,255,0.25)',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 12,
          }}
        >
          <Shield size={24} color="#fff" />
        </View>
        <Text style={{ fontSize: 26, fontWeight: '800', color: '#fff' }}>Data Privacy</Text>
        <Text style={{ fontSize: 13, color: 'rgba(255,255,255,0.8)', marginTop: 4 }}>
          Please read and agree to continue
        </Text>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 24 }}>
        {/* Privacy Policy Content */}
        <View
          style={{
            backgroundColor: '#fff',
            borderRadius: 24,
            padding: 18,
            shadowColor: '#F97316',
            shadowOpacity: 0.06,
            shadowRadius: 12,
            elevation: 2,
            marginBottom: 16,
            maxHeight: 300,
          }}
        >
          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={{ fontSize: 13, color: '#44403c', lineHeight: 22 }}>
              <Text style={{ fontWeight: '700', fontSize: 15 }}>Data Privacy Policy{'\n\n'}</Text>
              <Text style={{ fontWeight: '600' }}>1. Collection of Personal Information{'\n'}</Text>
              We collect personal information including your name, contact details, identification documents, and biometric data (selfie) for the purpose of visitor management and facility security.
              {'\n\n'}
              <Text style={{ fontWeight: '600' }}>2. Purpose of Data Processing{'\n'}</Text>
              Your personal data will be used for:{'\n'}
              • Verifying your identity during facility visits{'\n'}
              • Processing visit requests and approvals{'\n'}
              • Generating digital visitor passes{'\n'}
              • Maintaining security logs{'\n'}
              • Communicating visit-related notifications{'\n\n'}
              <Text style={{ fontWeight: '600' }}>3. Data Storage and Security{'\n'}</Text>
              We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction.
              {'\n\n'}
              <Text style={{ fontWeight: '600' }}>4. Data Sharing{'\n'}</Text>
              Your personal information will not be sold or shared with third parties except when required by law, to facility hosts, or with your explicit consent.
              {'\n\n'}
              <Text style={{ fontWeight: '600' }}>5. Your Rights{'\n'}</Text>
              You have the right to access, correct, delete your data, and withdraw consent at any time.
              {'\n\n'}
              <Text style={{ fontSize: 11, color: '#a8a29e' }}>Last updated: January 2026</Text>
            </Text>
          </ScrollView>
        </View>

        {/* Agreement Checkbox */}
        <View
          style={{
            backgroundColor: '#fff',
            borderRadius: 20,
            padding: 16,
            marginBottom: 20,
            shadowColor: '#F97316',
            shadowOpacity: 0.06,
            shadowRadius: 8,
            elevation: 1,
          }}
        >
          <CheckboxWithLabel
            checked={agreed}
            onValueChange={setAgreed}
            label="I have read and agree to the collection and processing of my personal data in accordance with the Data Privacy Policy"
          />
        </View>

        {/* Action Buttons */}
        <View style={{ gap: 12 }}>
          <Pressable
            onPress={handleAgree}
            disabled={!agreed || isLoading}
            style={({ pressed }) => ({
              backgroundColor: !agreed || isLoading ? '#fdba74' : pressed ? '#ea580c' : '#F97316',
              borderRadius: 20,
              paddingVertical: 16,
              alignItems: 'center',
              shadowColor: '#F97316',
              shadowOpacity: agreed ? 0.35 : 0,
              shadowRadius: 12,
              elevation: agreed ? 5 : 0,
            })}
          >
            <Text style={{ color: '#fff', fontSize: 16, fontWeight: '800' }}>
              {isLoading ? 'Processing...' : 'Agree & Continue'}
            </Text>
          </Pressable>

          <Pressable
            onPress={() => router.back()}
            style={{ paddingVertical: 14, alignItems: 'center' }}
          >
            <Text style={{ color: '#78716c', fontSize: 15, fontWeight: '600' }}>Go Back</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
