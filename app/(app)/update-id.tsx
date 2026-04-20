import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Alert,
  Pressable,
  Image,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';
import * as ImagePicker from 'expo-image-picker';
import { useCameraPermissions } from 'expo-camera';
import { ArrowLeft, Camera, Upload, CheckCircle2 } from 'lucide-react-native';
import { SuccessModal } from '@/components/SuccessModal';

export default function UpdateIDScreen() {
  const router = useRouter();
  const { user, updateUser } = useAuth();
  const [cameraPermission, requestCameraPermission] = useCameraPermissions();
  const [idImage, setIdImage] = useState<string | null>(user?.idImageUrl || null);
  const [isUploading, setIsUploading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handlePickImage = async (fromCamera: boolean) => {
    try {
      let result;
      if (fromCamera) {
        const { status } = await requestCameraPermission();
        if (status !== 'granted') {
          Alert.alert('Permission Required', 'Camera access is needed to take photos.');
          return;
        }
        result = await ImagePicker.launchCameraAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.Images,
          allowsEditing: true,
          aspect: [4, 3],
          quality: 0.8,
        });
      } else {
        result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.Images,
          allowsEditing: true,
          aspect: [4, 3],
          quality: 0.8,
        });
      }
      if (!result.canceled && result.assets[0]) {
        setIdImage(result.assets[0].uri);
      }
    } catch {
      Alert.alert('Error', 'Failed to pick image.');
    }
  };

  const handleSaveID = async () => {
    if (!idImage) {
      Alert.alert('Required', 'Please upload a valid ID photo.');
      return;
    }
    if (!user) return;

    try {
      setIsUploading(true);
      await updateUser({
        ...user,
        idImageUrl: idImage,
      });
      setShowSuccess(true);
    } catch {
      Alert.alert('Error', 'Failed to update ID.');
    } finally {
      setIsUploading(false);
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
            <Text style={{ fontSize: 20, fontWeight: '800', color: '#fff' }}>Update Valid ID</Text>
          </View>
        </View>

        <ScrollView contentContainerStyle={{ padding: 24 }} showsVerticalScrollIndicator={false}>
          {/* Info Box */}
          <View style={{ backgroundColor: '#fff7ed', borderRadius: 16, padding: 16, marginBottom: 24, borderLeftWidth: 4, borderLeftColor: '#F97316' }}>
            <Text style={{ fontSize: 14, fontWeight: '700', color: '#1c1917', marginBottom: 8 }}>Important</Text>
            <Text style={{ fontSize: 13, color: '#78716c', lineHeight: 20 }}>
              Please upload a clear photo of a valid government-issued ID (passport, driver's license, UMID, etc.). This will be used for identity verification during your visits.
            </Text>
          </View>

          {/* ID Preview */}
          <View style={{ backgroundColor: '#fff', borderRadius: 24, padding: 24, marginBottom: 24, shadowColor: '#F97316', shadowOpacity: 0.08, shadowRadius: 12, elevation: 2 }}>
            <Text style={{ fontSize: 14, fontWeight: '700', color: '#1c1917', marginBottom: 16 }}>ID Photo</Text>
            
            {idImage ? (
              <View style={{ gap: 16 }}>
                <Image 
                  source={{ uri: idImage }} 
                  style={{ width: '100%', height: 200, borderRadius: 16 }} 
                  resizeMode="cover" 
                />
                <Pressable
                  onPress={() => setIdImage(null)}
                  style={{ borderWidth: 1.5, borderColor: '#F97316', borderRadius: 16, paddingVertical: 14, alignItems: 'center' }}
                >
                  <Text style={{ color: '#F97316', fontWeight: '700' }}>Remove & Retake</Text>
                </Pressable>
              </View>
            ) : (
              <View style={{ gap: 12 }}>
                <Pressable
                  onPress={() => handlePickImage(true)}
                  style={({ pressed }) => ({
                    backgroundColor: pressed ? '#ea580c' : '#F97316',
                    borderRadius: 16,
                    paddingVertical: 16,
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 10,
                  })}
                >
                  <Camera size={20} color="white" />
                  <Text style={{ color: '#fff', fontWeight: '700', fontSize: 15 }}>Take Photo</Text>
                </Pressable>
                <Pressable
                  onPress={() => handlePickImage(false)}
                  style={{ borderWidth: 1.5, borderColor: '#F97316', borderRadius: 16, paddingVertical: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 }}
                >
                  <Upload size={20} color="#F97316" />
                  <Text style={{ color: '#F97316', fontWeight: '700', fontSize: 15 }}>Choose from Gallery</Text>
                </Pressable>
              </View>
            )}
          </View>

          {/* Accepted IDs */}
          <View style={{ backgroundColor: '#fff', borderRadius: 24, padding: 24, marginBottom: 24, shadowColor: '#F97316', shadowOpacity: 0.08, shadowRadius: 12, elevation: 2 }}>
            <Text style={{ fontSize: 14, fontWeight: '700', color: '#1c1917', marginBottom: 12 }}>Accepted IDs</Text>
            <View style={{ gap: 8 }}>
              {['Passport', "Driver's License", 'UMID / SSS ID', 'PhilSys National ID', "Voter's ID", 'PRC ID'].map((id, index) => (
                <View key={index} style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                  <CheckCircle2 size={16} color="#22c55e" />
                  <Text style={{ fontSize: 14, color: '#44403c' }}>{id}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Save Button */}
          <Pressable
            onPress={handleSaveID}
            disabled={isUploading || !idImage}
            style={({ pressed }) => ({
              backgroundColor: isUploading || !idImage ? '#fdba74' : pressed ? '#ea580c' : '#F97316',
              borderRadius: 18,
              paddingVertical: 16,
              alignItems: 'center',
              shadowColor: '#F97316',
              shadowOpacity: isUploading || !idImage ? 0 : 0.35,
              shadowRadius: 12,
              elevation: isUploading || !idImage ? 0 : 5,
            })}
          >
            <Text style={{ color: '#fff', fontSize: 16, fontWeight: '700' }}>
              {isUploading ? 'Saving...' : 'Save ID'}
            </Text>
          </Pressable>

          <View style={{ height: 32 }} />
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Success Modal */}
      <SuccessModal
        visible={showSuccess}
        title="ID Updated!"
        message="Your valid ID has been successfully uploaded and will be used for identity verification."
        buttonText="Done"
        onClose={handleProceed}
      />
    </SafeAreaView>
  );
}
