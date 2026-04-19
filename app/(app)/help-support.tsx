import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  ArrowLeft,
  HelpCircle,
  MessageCircle,
  Phone,
  Mail,
  ChevronDown,
  ChevronUp,
} from 'lucide-react-native';

const FAQS = [
  {
    q: 'How do I schedule a visit?',
    a: 'Tap the "Schedule" tab at the bottom, fill in the facility, person to visit, purpose, and preferred date/time, then submit your request.',
  },
  {
    q: 'How long does approval take?',
    a: 'Visit requests are typically reviewed within 1–2 business days. You will receive a notification once approved or declined.',
  },
  {
    q: 'Where can I find my QR pass?',
    a: 'Once your visit is approved, tap the "Pass" tab to view and download your QR code visitor pass.',
  },
  {
    q: 'Can I cancel a scheduled visit?',
    a: 'Yes. Go to the Home tab or Visit History, find the visit, and tap "Cancel". Cancellations must be made at least 2 hours before the scheduled time.',
  },
  {
    q: 'What ID documents are accepted?',
    a: "Government-issued IDs such as SSS, GSIS, Passport, Driver's License, PhilSys ID, and UMID are accepted.",
  },
  {
    q: 'How do I update my profile information?',
    a: 'Go to the Profile tab, tap the edit icon on any field, make your changes, and save.',
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <Pressable
      onPress={() => setOpen(o => !o)}
      style={{
        backgroundColor: '#fff',
        borderRadius: 18,
        padding: 16,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: open ? '#fed7aa' : '#f3e8dc',
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Text style={{ fontSize: 14, fontWeight: '600', color: '#1c1917', flex: 1, marginRight: 8 }}>{q}</Text>
        {open ? <ChevronUp size={16} color="#F97316" /> : <ChevronDown size={16} color="#9CA3AF" />}
      </View>
      {open && (
        <Text style={{ fontSize: 13, color: '#78716c', lineHeight: 21, marginTop: 10 }}>{a}</Text>
      )}
    </Pressable>
  );
}

export default function HelpSupportScreen() {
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
            <Text style={{ fontSize: 20, fontWeight: '800', color: '#fff' }}>Help & Support</Text>
            <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)' }}>FAQ & contact options</Text>
          </View>
          <View style={{ width: 36, height: 36, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' }}>
            <HelpCircle size={18} color="#fff" />
          </View>
        </View>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Contact Cards */}
        <Text style={{ fontSize: 13, fontWeight: '700', color: '#78716c', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 12 }}>
          Contact Us
        </Text>
        <View style={{ flexDirection: 'row', gap: 10, marginBottom: 20 }}>
          <Pressable
            onPress={() => Linking.openURL('tel:+6328123456')}
            style={{
              flex: 1,
              backgroundColor: '#fff',
              borderRadius: 20,
              padding: 16,
              alignItems: 'center',
              gap: 8,
              borderWidth: 1,
              borderColor: '#f3e8dc',
              shadowColor: '#F97316',
              shadowOpacity: 0.06,
              shadowRadius: 8,
              elevation: 2,
            }}
          >
            <View style={{ width: 44, height: 44, borderRadius: 16, backgroundColor: '#fff7ed', alignItems: 'center', justifyContent: 'center' }}>
              <Phone size={20} color="#F97316" />
            </View>
            <Text style={{ fontSize: 12, fontWeight: '700', color: '#1c1917' }}>Call Us</Text>
            <Text style={{ fontSize: 11, color: '#a8a29e' }}>+63 2 8123 4567</Text>
          </Pressable>

          <Pressable
            onPress={() => Linking.openURL('mailto:support@edalaw.gov.ph')}
            style={{
              flex: 1,
              backgroundColor: '#fff',
              borderRadius: 20,
              padding: 16,
              alignItems: 'center',
              gap: 8,
              borderWidth: 1,
              borderColor: '#f3e8dc',
              shadowColor: '#F97316',
              shadowOpacity: 0.06,
              shadowRadius: 8,
              elevation: 2,
            }}
          >
            <View style={{ width: 44, height: 44, borderRadius: 16, backgroundColor: '#fff7ed', alignItems: 'center', justifyContent: 'center' }}>
              <Mail size={20} color="#F97316" />
            </View>
            <Text style={{ fontSize: 12, fontWeight: '700', color: '#1c1917' }}>Email</Text>
            <Text style={{ fontSize: 11, color: '#a8a29e' }}>support@edalaw.gov.ph</Text>
          </Pressable>

          <Pressable
            onPress={() => Linking.openURL('https://m.me/edalaw')}
            style={{
              flex: 1,
              backgroundColor: '#fff',
              borderRadius: 20,
              padding: 16,
              alignItems: 'center',
              gap: 8,
              borderWidth: 1,
              borderColor: '#f3e8dc',
              shadowColor: '#F97316',
              shadowOpacity: 0.06,
              shadowRadius: 8,
              elevation: 2,
            }}
          >
            <View style={{ width: 44, height: 44, borderRadius: 16, backgroundColor: '#fff7ed', alignItems: 'center', justifyContent: 'center' }}>
              <MessageCircle size={20} color="#F97316" />
            </View>
            <Text style={{ fontSize: 12, fontWeight: '700', color: '#1c1917' }}>Chat</Text>
            <Text style={{ fontSize: 11, color: '#a8a29e' }}>Live chat</Text>
          </Pressable>
        </View>

        {/* FAQ */}
        <Text style={{ fontSize: 13, fontWeight: '700', color: '#78716c', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 12 }}>
          Frequently Asked Questions
        </Text>
        {FAQS.map((faq, i) => (
          <FAQItem key={i} q={faq.q} a={faq.a} />
        ))}

        {/* Office Hours */}
        <View style={{ backgroundColor: '#fff', borderRadius: 20, padding: 18, marginTop: 8, borderWidth: 1, borderColor: '#f3e8dc' }}>
          <Text style={{ fontSize: 14, fontWeight: '700', color: '#1c1917', marginBottom: 10 }}>Office Hours</Text>
          {[
            { day: 'Monday – Friday', time: '8:00 AM – 5:00 PM' },
            { day: 'Saturday', time: '8:00 AM – 12:00 PM' },
            { day: 'Sunday & Holidays', time: 'Closed' },
          ].map((item, i) => (
            <View key={i} style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 }}>
              <Text style={{ fontSize: 13, color: '#78716c' }}>{item.day}</Text>
              <Text style={{ fontSize: 13, fontWeight: '600', color: item.time === 'Closed' ? '#ef4444' : '#1c1917' }}>
                {item.time}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
