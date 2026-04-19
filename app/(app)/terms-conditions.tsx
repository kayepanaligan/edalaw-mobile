import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, FileText } from 'lucide-react-native';

const SECTIONS = [
  {
    title: '1. Acceptance of Terms',
    body: 'By accessing or using the e-Dalaw Visitor Management System, you agree to be bound by these Terms and Conditions. If you do not agree to these terms, you may not use the application.',
  },
  {
    title: '2. Use of the Application',
    body: 'The e-Dalaw application is provided for the sole purpose of managing visitor access to government facilities. You agree to:\n• Use the app only for its intended purpose\n• Provide accurate and truthful information\n• Not misuse or attempt to circumvent security features\n• Not impersonate another person',
  },
  {
    title: '3. User Responsibilities',
    body: 'You are responsible for:\n• Maintaining the security of your account\n• Ensuring the accuracy of your submitted information\n• Using the QR pass only for the approved visit\n• Complying with all facility rules and regulations',
  },
  {
    title: '4. Visit Pass Usage',
    body: 'The digital visitor pass (QR code) issued through the app is:\n• Valid only for the specific visit it was issued for\n• Non-transferable and may not be shared\n• Subject to cancellation if misused\n• Required to be presented at facility entry points',
  },
  {
    title: '5. Prohibited Activities',
    body: 'You must not:\n• Provide false or misleading information during registration\n• Use another person\'s account or credentials\n• Attempt to forge or modify visitor passes\n• Use the application for unauthorized access to facilities',
  },
  {
    title: '6. Limitation of Liability',
    body: 'The e-Dalaw system administrators shall not be liable for any loss, damage, or injury arising from the use or inability to use the application, or from unauthorized access to your account.',
  },
  {
    title: '7. Modifications',
    body: 'We reserve the right to modify these Terms and Conditions at any time. Continued use of the application following any changes constitutes your acceptance of the new terms.',
  },
  {
    title: '8. Governing Law',
    body: 'These Terms and Conditions are governed by the laws of the Republic of the Philippines. Any disputes shall be resolved in accordance with Philippine law.',
  },
];

export default function TermsConditionsScreen() {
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
            <Text style={{ fontSize: 20, fontWeight: '800', color: '#fff' }}>Terms & Conditions</Text>
            <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)' }}>Last updated: January 2026</Text>
          </View>
          <View style={{ width: 36, height: 36, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' }}>
            <FileText size={18} color="#fff" />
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
            e-Dalaw Terms and Conditions
          </Text>
          <Text style={{ fontSize: 13, color: '#78716c', lineHeight: 21 }}>
            Please read these Terms and Conditions carefully before using the e-Dalaw Visitor Management System.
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
