// app/(auth)/signup.tsx
import { Link } from 'expo-router';
import { useState } from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { COLORS } from '../../constants/theme';
import { useApp } from '../../hooks/useApp';

export default function SignUpScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const { handleSignUp } = useApp();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Crie sua conta</Text>
        <Text style={styles.subtitle}>É rápido e fácil.</Text>
        
        <Input placeholder="Nome completo" value={name} onChangeText={setName} />
        <Input placeholder="E-mail" value={email} onChangeText={setEmail} />
        <Input placeholder="Senha" value={pass} onChangeText={setPass} secureTextEntry />
        
        <Button 
          title="Cadastrar" 
          onPress={() => handleSignUp(name, email, pass)} 
          style={{ marginTop: 10 }}
        />
        
        <View style={styles.linksContainer}>
          <Link href="/(auth)/login" asChild>
            <TouchableOpacity>
              <Text style={styles.linkText}>Já tenho uma conta</Text>
            </TouchableOpacity>
          </Link>
        </View>
      </View>
    </SafeAreaView>
  );
}

// Estilos (praticamente idênticos aos de login.tsx)
const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.bgPrimary },
  container: { /* ... */ },
  title: { /* ... */ },
  subtitle: { /* ... */ },
  linksContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  linkText: {
    color: COLORS.accentBlue,
    fontSize: 14,
  },
});