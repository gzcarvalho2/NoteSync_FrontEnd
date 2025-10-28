// app/(app)/profile.tsx
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { COLORS } from '../../constants/theme';
import { useApp } from '../../hooks/useApp';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, handleLogout, handleUpdateUser } = useApp();

  const [name, setName] = useState(user?.usuario_nome || '');
  const [email, setEmail] = useState(user?.usuario_email || '');

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Cabeçalho */}
        <View style={styles.pageHeader}>
          <TouchableOpacity onPress={() => router.back()}>
            <Feather name="chevron-left" size={30} color={COLORS.accentBlue} />
          </TouchableOpacity>
          <Text style={styles.pageTitle}>Perfil</Text>
        </View>

        {/* Formulário */}
        <ScrollView style={styles.scrollContainer}>
          <Text style={styles.formLabel}>Nome</Text>
          <Input 
            placeholder="Seu nome"
            value={name}
            onChangeText={setName}
          />
          <Text style={styles.formLabel}>E-mail</Text>
          <Input 
            placeholder="Seu e-mail"
            value={email}
            onChangeText={setEmail}
          />
          <Button 
            title="Salvar Alterações" 
            onPress={() => handleUpdateUser(name, email)} 
            style={{ marginTop: 30 }}
          />
          <Button 
            title="Sair" 
            onPress={handleLogout} 
            variant="secondary"
            style={{ marginTop: 20 }}
          />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.bgPrimary },
  container: { flex: 1, paddingHorizontal: 20 },
  pageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  pageTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.textWhite,
    marginLeft: 10,
  },
  scrollContainer: {
    paddingTop: 20,
  },
  formLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: 8,
    marginTop: 15,
  },
});