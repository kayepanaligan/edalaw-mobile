import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Modal,
  Pressable,
  Animated,
} from 'react-native';
import { CheckCircle2 } from 'lucide-react-native';

interface SuccessModalProps {
  visible: boolean;
  title?: string;
  message?: string;
  buttonText?: string;
  onClose: () => void;
}

export function SuccessModal({
  visible,
  title = 'Success!',
  message = 'Your action was completed successfully.',
  buttonText = 'Continue',
  onClose,
}: SuccessModalProps) {
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      scaleAnim.setValue(0);
      opacityAnim.setValue(0);
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 6,
          tension: 100,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible]);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View
        style={{
          flex: 1,
          backgroundColor: 'rgba(0,0,0,0.5)',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 32,
        }}
      >
        <Animated.View
          style={{
            backgroundColor: '#fff',
            borderRadius: 28,
            padding: 32,
            alignItems: 'center',
            width: '100%',
            maxWidth: 340,
            opacity: opacityAnim,
            transform: [{ scale: scaleAnim }],
            shadowColor: '#000',
            shadowOpacity: 0.15,
            shadowRadius: 20,
            elevation: 10,
          }}
        >
          {/* Icon */}
          <View
            style={{
              width: 80,
              height: 80,
              borderRadius: 40,
              backgroundColor: '#f0fdf4',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 20,
              borderWidth: 4,
              borderColor: '#bbf7d0',
            }}
          >
            <CheckCircle2 size={44} color="#22c55e" />
          </View>

          {/* Title */}
          <Text
            style={{
              fontSize: 24,
              fontWeight: '800',
              color: '#1c1917',
              marginBottom: 10,
              textAlign: 'center',
            }}
          >
            {title}
          </Text>

          {/* Message */}
          <Text
            style={{
              fontSize: 14,
              color: '#78716c',
              textAlign: 'center',
              lineHeight: 22,
              marginBottom: 28,
            }}
          >
            {message}
          </Text>

          {/* Button */}
          <Pressable
            onPress={onClose}
            style={({ pressed }) => ({
              backgroundColor: pressed ? '#ea580c' : '#F97316',
              borderRadius: 16,
              paddingVertical: 14,
              paddingHorizontal: 40,
              width: '100%',
              alignItems: 'center',
              shadowColor: '#F97316',
              shadowOpacity: 0.3,
              shadowRadius: 8,
              elevation: 4,
            })}
          >
            <Text style={{ color: '#fff', fontSize: 16, fontWeight: '700' }}>
              {buttonText}
            </Text>
          </Pressable>
        </Animated.View>
      </View>
    </Modal>
  );
}
