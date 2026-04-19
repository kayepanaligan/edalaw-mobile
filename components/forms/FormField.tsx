import React from 'react';
import { View, Text, TextInput, type TextInputProps } from 'react-native';
import { cn } from '@/lib/utils';

interface FormFieldProps extends TextInputProps {
  label: string;
  error?: string;
  className?: string;
}

export function FormField({ label, error, className, ...props }: FormFieldProps) {
  return (
    <View className={cn('gap-1.5 mb-4', className)}>
      <Text className="text-sm font-semibold text-foreground">{label}</Text>
      <TextInput
        className={cn(
          'h-14 px-4 rounded-2xl border-2 border-border bg-white text-foreground text-base',
          error && 'border-destructive',
          props.editable === false && 'opacity-50'
        )}
        style={{ borderColor: error ? '#ef4444' : '#e7d5c8' }}
        placeholderTextColor="#a8a29e"
        {...props}
      />
      {error && <Text className="text-xs text-destructive ml-1">{error}</Text>}
    </View>
  );
}
