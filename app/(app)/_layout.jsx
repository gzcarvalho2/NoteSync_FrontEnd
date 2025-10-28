// app/(app)/_layout.tsx
import { Redirect, Stack } from 'expo-router';
import { useApp } from '../../hooks/useApp';

export default function AppLayout() {
  const { user } = useApp();

  // Se não há usuário, redireciona para a tela de login
  if (!user) {
    return <Redirect href="/(auth)/login" />;
  }

  // Se há usuário, mostra o layout normal do app
  return (
    <Stack screenOptions={{ headerShown: false }} />
  );
}