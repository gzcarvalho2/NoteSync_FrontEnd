// app/(auth)/login.jsx
import { Link } from 'expo-router';
import { useState } from 'react';
import { Alert, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { COLORS } from '../../constants/theme';
import { useApp } from '../../hooks/useApp';

export default function LoginScreen() {
  const [email, setEmail] = useState('user@app.com');
  const [pass, setPass] = useState('123456');
  const { handleLogin } = useApp();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Bem-vindo de volta!</Text>
        <Text style={styles.subtitle}>Faça login para continuar.</Text>
        
        <Input 
          placeholder="E-mail"
          value={email}
          onChangeText={setEmail}
        />
        <Input 
          placeholder="Senha"
          value={pass}
          onChangeText={setPass}
          secureTextEntry
        />
        
        <Button 
          title="Entrar" 
          onPress={() => handleLogin(email, pass)} 
          style={{ marginTop: 10 }}
        />
        
        <View style={styles.linksContainer}>
          <Link href="/(auth)/signup" asChild>
            <TouchableOpacity>
              <Text style={styles.linkText}>Criar conta</Text>
            </TouchableOpacity>
          </Link>
          <TouchableOpacity onPress={() => Alert.alert("WIP", "Recuperação em breve")}>
            <Text style={styles.linkText}>Esqueci minha senha</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // ... (estilos idênticos)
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
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.textWhite,
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: 40,
  },
  linksContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  linkText: {
    color: COLORS.accentBlue,
    fontSize: 14,
  },
});