import React from 'react';
import { View, Text, Pressable, Modal, FlatList } from 'react-native';
import { cn } from '@/lib/utils';

interface CustomSelectProps {
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  options: { label: string; value: string }[];
  error?: string;
  placeholder?: string;
  className?: string;
}

export function CustomSelect({
  label,
  value,
  onValueChange,
  options,
  error,
  placeholder = 'Select an option',
  className,
}: CustomSelectProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const selectedOption = options.find(opt => opt.value === value);

  return (
    <View className={cn('gap-2 mb-4', className)}>
      <Text className="text-sm font-medium text-foreground">{label}</Text>
      <Pressable
        onPress={() => setIsOpen(true)}
        className={cn(
          'h-12 px-4 rounded-md border border-border bg-background justify-center',
          error && 'border-destructive'
        )}
      >
        <Text
          className={cn(
            'text-base',
            selectedOption ? 'text-foreground' : 'text-muted-foreground'
          )}
        >
          {selectedOption?.label || placeholder}
        </Text>
      </Pressable>
      {error && <Text className="text-xs text-destructive">{error}</Text>}

      <Modal visible={isOpen} transparent animationType="fade">
        <Pressable
          style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' }}
          onPress={() => setIsOpen(false)}
        >
          <View style={{ backgroundColor: '#ffffff', borderTopLeftRadius: 24, borderTopRightRadius: 24, maxHeight: 384 }}>
            <View style={{ padding: 16, borderBottomWidth: 1, borderBottomColor: '#e8ddd6' }}>
              <Text style={{ fontSize: 18, fontWeight: '600', color: '#1c1917' }}>
                {label}
              </Text>
            </View>
            <FlatList
              data={options}
              keyExtractor={(item) => item.value}
              renderItem={({ item }) => (
                <Pressable
                  onPress={() => {
                    onValueChange(item.value);
                    setIsOpen(false);
                  }}
                  style={{
                    padding: 16,
                    borderBottomWidth: 1,
                    borderBottomColor: '#e8ddd6',
                    backgroundColor: item.value === value ? '#f5f0eb' : '#ffffff',
                  }}
                >
                  <Text style={{ fontSize: 16, color: '#1c1917' }}>{item.label}</Text>
                </Pressable>
              )}
            />
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}
