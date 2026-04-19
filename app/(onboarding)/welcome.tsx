import React from 'react';
import { View, Text, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '@/components/ui/button';

const { height } = Dimensions.get('window');

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }} edges={['top', 'left', 'right']}>
      {/* Hero Section */}
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          paddingHorizontal: 28,
        }}
      >
        {/* Logo */}
        <View
          style={{
            width: 120,
            height: 120,
            borderRadius: 32,
            backgroundColor: '#F97316',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 24,
            shadowColor: '#F97316',
            shadowOpacity: 0.3,
            shadowRadius: 20,
            elevation: 8,
          }}
        >
          <Text style={{ fontSize: 48, fontWeight: '900', color: '#fff' }}>eD</Text>
        </View>
        <Text style={{ fontSize: 36, fontWeight: '800', color: '#1c1917', letterSpacing: -0.5, marginBottom: 12 }}>
          e-Dalaw
        </Text>
        <Text style={{ fontSize: 16, color: '#78716c', textAlign: 'center', lineHeight: 24, marginBottom: 8 }}>
          Visitor Management System
        </Text>
        <Text style={{ fontSize: 14, color: '#a8a29e', textAlign: 'center', lineHeight: 22 }}>
          Your secure gateway to seamless facility visits with digital verification
        </Text>
      </View>

      {/* Buttons */}
      <View style={{ paddingHorizontal: 28, paddingBottom: 32, gap: 12 }}>
        <Button
          size="lg"
          onPress={() => router.push('/(onboarding)/register')}
          className="rounded-2xl"
        >
          <Text style={{ color: '#fff', fontSize: 16, fontWeight: '700' }}>Get Started</Text>
        </Button>

        <Button
          size="lg"
          variant="outline"
          onPress={() => router.push('/(onboarding)/login')}
          className="rounded-2xl border-2 border-orange-500"
        >
          <Text style={{ color: '#F97316', fontSize: 16, fontWeight: '700' }}>Sign In</Text>
        </Button>

        <Text style={{ fontSize: 12, color: '#a8a29e', textAlign: 'center', lineHeight: 18, marginTop: 8 }}>
          By continuing, you agree to our Terms of Service and Privacy Policy
        </Text>
      </View>
    </SafeAreaView>
  );
}
