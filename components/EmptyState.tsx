import React from 'react';
import { View, Text } from 'react-native';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { LucideIcon } from 'lucide-react-native';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export function EmptyState({
  icon: IconComponent,
  title,
  message,
  actionLabel,
  onAction,
  className,
}: EmptyStateProps) {
  return (
    <View className={`flex-1 items-center justify-center p-8 gap-4 ${className || ''}`}>
      <View className="bg-muted/50 p-6 rounded-full">
        <Icon as={IconComponent} className="size-12 text-muted-foreground" />
      </View>
      <Text className="text-xl font-semibold text-foreground text-center">{title}</Text>
      <Text className="text-sm text-muted-foreground text-center">{message}</Text>
      {actionLabel && onAction && (
        <Button onPress={onAction} className="mt-4">
          <Text>{actionLabel}</Text>
        </Button>
      )}
    </View>
  );
}
