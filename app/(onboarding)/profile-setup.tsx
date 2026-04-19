import React, { useState } from 'react';
import { View, Text, ScrollView, Alert, Image, Pressable } from 'react-native';
import { FormField } from '@/components/forms/FormField';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft, Camera, Upload, CheckCircle } from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';
import { useCameraPermissions } from 'expo-camera';

const personalInfoSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  middleName: z.string().optional(),
});

type PersonalInfoData = z.infer<typeof personalInfoSchema>;

export default function ProfileSetupScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const mobile = params.mobile as string;

  const [currentStep, setCurrentStep] = useState(1);
  const [cameraPermission, requestCameraPermission] = useCameraPermissions();

  const [personalInfo, setPersonalInfo] = useState<PersonalInfoData>({
    firstName: '',
    lastName: '',
    middleName: '',
  });
  const [idImage, setIdImage] = useState<string | null>(null);
  const [selfieImage, setSelfieImage] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<PersonalInfoData>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: personalInfo,
  });

  const handleNextStep = () => {
    if (currentStep === 1) {
      handleSubmit((data) => {
        setPersonalInfo(data);
        setCurrentStep(2);
      })();
    } else if (currentStep === 2) {
      if (!idImage) {
        Alert.alert('Required', 'Please upload your ID');
        return;
      }
      setCurrentStep(3);
    }
  };

  const handlePickImage = async (fromCamera: boolean) => {
    try {
      let result;
      if (fromCamera) {
        const { status } = await requestCameraPermission();
        if (status !== 'granted') {
          Alert.alert('Permission Required', 'Camera access is needed to take photos');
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
        if (currentStep === 2) setIdImage(result.assets[0].uri);
        else if (currentStep === 3) setSelfieImage(result.assets[0].uri);
      }
    } catch {
      Alert.alert('Error', 'Failed to pick image');
    }
  };

  const handleContinue = () => {
    if (!selfieImage) {
      Alert.alert('Required', 'Please take a selfie');
      return;
    }
    router.push({
      pathname: '/(onboarding)/privacy-consent',
      params: {
        mobile,
        firstName: personalInfo.firstName,
        lastName: personalInfo.lastName,
        middleName: personalInfo.middleName || '',
        idImage,
        selfieImage,
      },
    });
  };

  const renderPersonalInfo = () => (
    <View>
      <Text style={{ fontSize: 16, fontWeight: '700', color: '#44403c', marginBottom: 16 }}>
        Please provide your basic details
      </Text>
      <Controller
        control={control}
        name="firstName"
        render={({ field: { onChange, value } }) => (
          <FormField
            label="First Name"
            placeholder="Juan"
            value={value}
            onChangeText={onChange}
            error={errors.firstName?.message}
            autoCapitalize="words"
          />
        )}
      />
      <Controller
        control={control}
        name="lastName"
        render={({ field: { onChange, value } }) => (
          <FormField
            label="Last Name"
            placeholder="Dela Cruz"
            value={value}
            onChangeText={onChange}
            error={errors.lastName?.message}
            autoCapitalize="words"
          />
        )}
      />
      <Controller
        control={control}
        name="middleName"
        render={({ field: { onChange, value } }) => (
          <FormField
            label="Middle Name (Optional)"
            placeholder="Santos"
            value={value}
            onChangeText={onChange}
            autoCapitalize="words"
          />
        )}
      />
    </View>
  );

  const renderIDUpload = () => (
    <View>
      <Text style={{ fontSize: 16, fontWeight: '700', color: '#44403c', marginBottom: 16 }}>
        Take a photo or choose from gallery
      </Text>
      {idImage ? (
        <View style={{ gap: 12 }}>
          <Image source={{ uri: idImage }} style={{ width: '100%', height: 200, borderRadius: 16 }} resizeMode="cover" />
          <Pressable
            onPress={() => setIdImage(null)}
            style={{ borderWidth: 1.5, borderColor: '#F97316', borderRadius: 16, paddingVertical: 14, alignItems: 'center' }}
          >
            <Text style={{ color: '#F97316', fontWeight: '700' }}>Retake Photo</Text>
          </Pressable>
        </View>
      ) : (
        <View style={{ gap: 12 }}>
          <Pressable
            onPress={() => handlePickImage(true)}
            style={({ pressed }) => ({
              backgroundColor: pressed ? '#ea580c' : '#F97316',
              borderRadius: 16,
              paddingVertical: 14,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            })}
          >
            <Camera size={18} color="white" />
            <Text style={{ color: '#fff', fontWeight: '700' }}>Take Photo</Text>
          </Pressable>
          <Pressable
            onPress={() => handlePickImage(false)}
            style={{ borderWidth: 1.5, borderColor: '#F97316', borderRadius: 16, paddingVertical: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 }}
          >
            <Upload size={18} color="#F97316" />
            <Text style={{ color: '#F97316', fontWeight: '700' }}>Choose from Gallery</Text>
          </Pressable>
        </View>
      )}
    </View>
  );

  const renderSelfieCapture = () => (
    <View>
      <Text style={{ fontSize: 16, fontWeight: '700', color: '#44403c', marginBottom: 16 }}>
        This will be used for identity verification
      </Text>
      {selfieImage ? (
        <View style={{ gap: 12 }}>
          <Image source={{ uri: selfieImage }} style={{ width: '100%', height: 260, borderRadius: 16 }} resizeMode="cover" />
          <Pressable
            onPress={() => setSelfieImage(null)}
            style={{ borderWidth: 1.5, borderColor: '#F97316', borderRadius: 16, paddingVertical: 14, alignItems: 'center' }}
          >
            <Text style={{ color: '#F97316', fontWeight: '700' }}>Retake Selfie</Text>
          </Pressable>
        </View>
      ) : (
        <View style={{ gap: 12 }}>
          <Pressable
            onPress={() => handlePickImage(true)}
            style={({ pressed }) => ({
              backgroundColor: pressed ? '#ea580c' : '#F97316',
              borderRadius: 16,
              paddingVertical: 14,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            })}
          >
            <Camera size={18} color="white" />
            <Text style={{ color: '#fff', fontWeight: '700' }}>Open Camera</Text>
          </Pressable>
          <Pressable
            onPress={() => handlePickImage(false)}
            style={{ borderWidth: 1.5, borderColor: '#F97316', borderRadius: 16, paddingVertical: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 }}
          >
            <Upload size={18} color="#F97316" />
            <Text style={{ color: '#F97316', fontWeight: '700' }}>Choose from Gallery</Text>
          </Pressable>
        </View>
      )}
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff7ed' }}>
      {/* Orange top bar */}
      <View
        style={{
          backgroundColor: '#F97316',
          paddingTop: 8,
          paddingBottom: 24,
          paddingHorizontal: 20,
          borderBottomLeftRadius: 32,
          borderBottomRightRadius: 32,
        }}
      >
        <Pressable
          onPress={() => {
            if (currentStep > 1) setCurrentStep(currentStep - 1);
            else router.back();
          }}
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

        <Text style={{ fontSize: 22, fontWeight: '800', color: '#fff', marginBottom: 14 }}>
          {currentStep === 1 ? 'Personal Info' : currentStep === 2 ? 'Upload ID' : 'Take Selfie'}
        </Text>

        {/* Step Indicator */}
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          {[1, 2, 3].map((step, i) => (
            <React.Fragment key={step}>
              <View
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 16,
                  backgroundColor: step <= currentStep ? '#fff' : 'rgba(255,255,255,0.3)',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {step < currentStep ? (
                  <CheckCircle size={18} color="#F97316" />
                ) : (
                  <Text
                    style={{
                      fontSize: 13,
                      fontWeight: '800',
                      color: step === currentStep ? '#F97316' : 'rgba(255,255,255,0.7)',
                    }}
                  >
                    {step}
                  </Text>
                )}
              </View>
              {i < 2 && (
                <View
                  style={{
                    flex: 1,
                    height: 3,
                    backgroundColor:
                      step < currentStep ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.3)',
                    marginHorizontal: 4,
                    borderRadius: 2,
                  }}
                />
              )}
            </React.Fragment>
          ))}
        </View>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 24 }}
        keyboardShouldPersistTaps="handled"
      >
        {/* Step Content in white card */}
        <View
          style={{
            backgroundColor: '#fff',
            borderRadius: 24,
            padding: 20,
            shadowColor: '#F97316',
            shadowOpacity: 0.08,
            shadowRadius: 12,
            elevation: 3,
            marginBottom: 20,
          }}
        >
          {currentStep === 1 && renderPersonalInfo()}
          {currentStep === 2 && renderIDUpload()}
          {currentStep === 3 && renderSelfieCapture()}
        </View>

        {/* Navigation Button */}
        <Pressable
          onPress={currentStep < 3 ? handleNextStep : handleContinue}
          disabled={currentStep === 3 && !selfieImage}
          style={({ pressed }) => ({
            backgroundColor:
              currentStep === 3 && !selfieImage ? '#fdba74' : pressed ? '#ea580c' : '#F97316',
            borderRadius: 20,
            paddingVertical: 16,
            alignItems: 'center',
            shadowColor: '#F97316',
            shadowOpacity: 0.35,
            shadowRadius: 12,
            elevation: 5,
          })}
        >
          <Text style={{ color: '#fff', fontSize: 16, fontWeight: '800' }}>
            {currentStep < 3 ? 'Continue' : 'Continue to Consent'}
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
