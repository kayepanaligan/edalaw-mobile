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
          className="flex-1 bg-black/50 justify-end"
          onPress={() => setIsOpen(false)}
        >
          <View className="bg-background rounded-t-2xl max-h-96">
            <View className="p-4 border-b border-border">
              <Text className="text-lg font-semibold text-foreground">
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
                  className={cn(
                    'p-4 border-b border-border',
                    item.value === value && 'bg-muted'
                  )}
                >
                  <Text className="text-base text-foreground">{item.label}</Text>
                </Pressable>
              )}
            />
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}
