import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, Shield } from 'lucide-react-native';

const SECTIONS = [
  {
    title: '1. Collection of Personal Information',
    body: 'We collect personal information including but not limited to your name, contact details, identification documents, and biometric data (selfie) for the purpose of visitor management and facility security.',
  },
  {
    title: '2. Purpose of Data Processing',
    body: 'Your personal data will be used for:\n• Verifying your identity during facility visits\n• Processing visit requests and approvals\n• Generating digital visitor passes\n• Maintaining security logs\n• Communicating visit-related notifications',
  },
  {
    title: '3. Data Storage and Security',
    body: 'We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction. Your data is stored securely and accessed only by authorized personnel.',
  },
  {
    title: '4. Data Sharing',
    body: 'Your personal information will not be sold or shared with third parties except:\n• When required by law\n• To facility hosts you are visiting\n• With your explicit consent',
  },
  {
    title: '5. Your Rights',
    body: 'You have the right to:\n• Access your personal data\n• Request correction of inaccurate data\n• Request deletion of your data\n• Withdraw consent at any time\n• Lodge a complaint with data protection authorities',
  },
  {
    title: '6. Data Retention',
    body: 'Your personal data will be retained only for as long as necessary to fulfill the purposes outlined in this policy, or as required by law.',
  },
  {
    title: '7. Consent',
    body: 'By using this application, you consent to the collection and processing of your personal data as described. You may withdraw your consent at any time by contacting our data protection officer.',
  },
  {
    title: '8. Contact Information',
    body: 'Data Protection Officer\nprivacy@edalaw.gov.ph\n+63 2 8123 4567',
  },
];

export default function PrivacyPolicyScreen() {
  const router = useRouter();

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
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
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
            <Text style={{ fontSize: 20, fontWeight: '800', color: '#fff' }}>Data Privacy Policy</Text>
            <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)' }}>Last updated: January 2026</Text>
          </View>
          <View style={{ width: 36, height: 36, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' }}>
            <Shield size={18} color="#fff" />
          </View>
        </View>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Intro */}
        <View style={{ backgroundColor: '#fff', borderRadius: 20, padding: 18, marginBottom: 12, borderWidth: 1, borderColor: '#f3e8dc' }}>
          <Text style={{ fontSize: 14, fontWeight: '700', color: '#1c1917', marginBottom: 8 }}>
            e-Dalaw Data Privacy Policy
          </Text>
          <Text style={{ fontSize: 13, color: '#78716c', lineHeight: 21 }}>
            This policy explains how we collect, use, store, and protect your personal information when you use the e-Dalaw Visitor Management System.
          </Text>
        </View>

        {SECTIONS.map((section, i) => (
          <View
            key={i}
            style={{
              backgroundColor: '#fff',
              borderRadius: 20,
              padding: 18,
              marginBottom: 10,
              borderWidth: 1,
              borderColor: '#f3e8dc',
            }}
          >
            <Text style={{ fontSize: 13, fontWeight: '700', color: '#F97316', marginBottom: 8 }}>
              {section.title}
            </Text>
            <Text style={{ fontSize: 13, color: '#78716c', lineHeight: 21 }}>{section.body}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
