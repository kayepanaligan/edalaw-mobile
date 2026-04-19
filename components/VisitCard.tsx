import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { StatusBadge } from '@/components/StatusBadge';
import type { Visit } from '@/types';
import { Calendar, MapPin, User, QrCode, X } from 'lucide-react-native';

interface VisitCardProps {
  visit: Visit;
  onViewPass?: () => void;
  onReschedule?: () => void;
  onCancel?: () => void;
}

export function VisitCard({ visit, onViewPass, onReschedule, onCancel }: VisitCardProps) {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const isApproved = visit.status === 'approved';
  const isPending = visit.status === 'pending';

  return (
    <View
      className="bg-white rounded-3xl mb-3 overflow-hidden"
      style={{
        shadowColor: '#F97316',
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 3,
      }}
    >
      {/* Status stripe */}
      <View
        style={{
          height: 4,
          backgroundColor: isApproved ? '#22c55e' : isPending ? '#F97316' : '#e5e7eb',
        }}
      />

      <View className="p-4">
        {/* Header row */}
        <View className="flex-row justify-between items-start mb-3">
          <View className="flex-1 mr-2">
            <Text className="text-base font-bold text-foreground" numberOfLines={1}>
              {visit.facility}
            </Text>
            <View className="flex-row items-center gap-1 mt-1">
              <User size={12} color="#a8a29e" />
              <Text className="text-xs text-muted-foreground" numberOfLines={1}>
                {visit.personToVisit}
              </Text>
            </View>
          </View>
          <StatusBadge status={visit.status} />
        </View>

        {/* Details */}
        <View className="gap-1.5 mb-3">
          <View className="flex-row items-center gap-2">
            <View className="w-6 h-6 bg-orange-50 rounded-lg items-center justify-center">
              <Calendar size={12} color="#F97316" />
            </View>
            <Text className="text-sm text-foreground font-medium">
              {formatDate(visit.date)} · {visit.time}
            </Text>
          </View>
          <View className="flex-row items-center gap-2">
            <View className="w-6 h-6 bg-orange-50 rounded-lg items-center justify-center">
              <MapPin size={12} color="#F97316" />
            </View>
            <Text className="text-sm text-muted-foreground flex-1" numberOfLines={2}>
              {visit.purpose}
            </Text>
          </View>
        </View>

        {/* Actions */}
        {isApproved && onViewPass && (
          <Pressable
            onPress={onViewPass}
            className="bg-primary rounded-2xl py-3 flex-row items-center justify-center gap-2"
          >
            <QrCode size={16} color="white" />
            <Text className="text-white font-bold text-sm">View Pass</Text>
          </Pressable>
        )}

        {isPending && onCancel && (
          <View className="flex-row gap-2">
            {onReschedule && (
              <Pressable
                onPress={onReschedule}
                className="flex-1 bg-orange-50 border border-orange-200 rounded-2xl py-3 items-center"
              >
                <Text className="text-primary font-semibold text-sm">Reschedule</Text>
              </Pressable>
            )}
            <Pressable
              onPress={onCancel}
              className="flex-1 bg-red-50 border border-red-100 rounded-2xl py-3 flex-row items-center justify-center gap-1"
            >
              <X size={14} color="#ef4444" />
              <Text className="text-red-500 font-semibold text-sm">Cancel</Text>
            </Pressable>
          </View>
        )}
      </View>
    </View>
  );
}
