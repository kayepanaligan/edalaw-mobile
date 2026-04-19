import React from 'react';
import { View } from 'react-native';

interface StepIndicatorProps {
  totalSteps: number;
  currentStep: number;
  className?: string;
}

export function StepIndicator({ totalSteps, currentStep, className }: StepIndicatorProps) {
  return (
    <View className={`flex-row gap-2 justify-center ${className || ''}`}>
      {Array.from({ length: totalSteps }).map((_, index) => (
        <View
          key={index}
          className={`h-2 rounded-full transition-all ${
            index < currentStep
              ? 'w-8 bg-primary'
              : 'w-2 bg-muted'
          }`}
        />
      ))}
    </View>
  );
}
