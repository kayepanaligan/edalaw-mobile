import React from 'react';
import { View, Text } from 'react-native';
import { cn } from '@/lib/utils';
import type { VisitStatus } from '@/types';

interface StatusBadgeProps {
  status: VisitStatus;
  className?: string;
}

const STATUS_CONFIG = {
  pending: {
    label: 'Pending',
    bgColor: 'bg-orange-100',
    textColor: 'text-orange-800',
    darkBgColor: 'dark:bg-orange-900/30',
    darkTextColor: 'dark:text-orange-300',
  },
  approved: {
    label: 'Approved',
    bgColor: 'bg-green-100',
    textColor: 'text-green-800',
    darkBgColor: 'dark:bg-green-900/30',
    darkTextColor: 'dark:text-green-300',
  },
  cancelled: {
    label: 'Cancelled',
    bgColor: 'bg-red-100',
    textColor: 'text-red-800',
    darkBgColor: 'dark:bg-red-900/30',
    darkTextColor: 'dark:text-red-300',
  },
  completed: {
    label: 'Completed',
    bgColor: 'bg-blue-100',
    textColor: 'text-blue-800',
    darkBgColor: 'dark:bg-blue-900/30',
    darkTextColor: 'dark:text-blue-300',
  },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status];

  return (
    <View
      className={cn(
        'px-3 py-1 rounded-full',
        config.bgColor,
        config.darkBgColor,
        className
      )}
    >
      <Text
        className={cn(
          'text-xs font-semibold',
          config.textColor,
          config.darkTextColor
        )}
      >
        {config.label}
      </Text>
    </View>
  );
}
