import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Icon } from '@/components/ui/icon';
import { Check } from 'lucide-react-native';
import { cn } from '@/lib/utils';

interface CheckboxWithLabelProps {
  checked: boolean;
  onValueChange: (checked: boolean) => void;
  label: string;
  error?: string;
  className?: string;
}

export function CheckboxWithLabel({
  checked,
  onValueChange,
  label,
  error,
  className,
}: CheckboxWithLabelProps) {
  return (
    <View className={cn('gap-2 mb-4', className)}>
      <Pressable
        onPress={() => onValueChange(!checked)}
        className="flex-row items-start gap-3"
      >
        <View
          className={cn(
            'w-6 h-6 rounded border-2 justify-center items-center',
            checked
              ? 'bg-primary border-primary'
              : 'bg-background border-border'
          )}
        >
          {checked && <Icon as={Check} className="size-4 text-primary-foreground" />}
        </View>
        <Text className="flex-1 text-sm text-foreground leading-5">{label}</Text>
      </Pressable>
      {error && <Text className="text-xs text-destructive ml-9">{error}</Text>}
    </View>
  );
}
