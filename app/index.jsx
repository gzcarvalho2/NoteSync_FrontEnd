// app/index.tsx
import { useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { Button } from '../components/Button';
import { COLORS } from '../constants/theme';

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>NoteSync</Text>
        <Text style={styles.subtitle}>
          Dê vida às suas ideias. Capture, organize e sincronize suas notas em todos os seus dispositivos.
        </Text>
        <Button 
          title="Criar Conta" 
          onPress={() => router.push('/(auth)/signup')} 
        />
        <Button 
          title="Entrar na Conta" 
          onPress={() => router.push('/(auth)/login')} 
          variant="secondary"
          style={{ marginTop: 15 }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.bgPrimary },
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 30,
    maxWidth: 400,
    width: '100%',
    alignSelf: 'center',
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: COLORS.textWhite,
    textAlign: 'center',
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: 60,
    lineHeight: 24,
  },
});