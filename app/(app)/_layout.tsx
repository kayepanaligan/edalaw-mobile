import { Stack } from 'expo-router';
import { SidebarProvider } from '@/contexts/SidebarContext';

export default function AppLayout() {
  return (
    <SidebarProvider>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      />
    </SidebarProvider>
  );
}
