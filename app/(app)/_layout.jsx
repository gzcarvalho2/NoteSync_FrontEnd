// app/(app)/_layout.tsx
import { Redirect, Stack } from 'expo-router';
import { useApp } from '../../hooks/useApp';

export default function AppLayout() {
  const { user } = useApp();

  if (!user) {
    return <Redirect href="/(auth)/login" />;
  }

  return (
    <Stack screenOptions={{ headerShown: false }} />
  );
}