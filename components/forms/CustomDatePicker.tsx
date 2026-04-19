import React, { useState } from 'react';
import { View, Text, Pressable, Platform } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { cn } from '@/lib/utils';

interface CustomDatePickerProps {
  label: string;
  value: Date | null;
  onChange: (date: Date) => void;
  error?: string;
  mode?: 'date' | 'time';
  minimumDate?: Date;
  className?: string;
}

export function CustomDatePicker({
  label,
  value,
  onChange,
  error,
  mode = 'date',
  minimumDate,
  className,
}: CustomDatePickerProps) {
  const [show, setShow] = useState(false);

  const handleChange = (event: any, selectedDate?: Date) => {
    if (Platform.OS === 'android') {
      setShow(false);
    }
    if (selectedDate) {
      onChange(selectedDate);
    }
  };

  const formatDate = (date: Date) => {
    if (mode === 'time') {
      return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      });
    }
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <View className={cn('gap-2 mb-4', className)}>
      <Text className="text-sm font-medium text-foreground">{label}</Text>
      <Pressable
        onPress={() => setShow(true)}
        className={cn(
          'h-12 px-4 rounded-md border border-border bg-background justify-center',
          error && 'border-destructive'
        )}
      >
        <Text
          className={cn(
            'text-base',
            value ? 'text-foreground' : 'text-muted-foreground'
          )}
        >
          {value ? formatDate(value) : `Select ${mode === 'date' ? 'Date' : 'Time'}`}
        </Text>
      </Pressable>
      {error && <Text className="text-xs text-destructive">{error}</Text>}

      {show && (
        <DateTimePicker
          value={value || new Date()}
          mode={mode}
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={handleChange}
          minimumDate={minimumDate}
        />
      )}
    </View>
  );
}
