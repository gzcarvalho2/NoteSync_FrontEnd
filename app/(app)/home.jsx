// app/(app)/home.jsx
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    Alert,
    FlatList, Modal, Pressable,
    SafeAreaView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { COLORS } from '../../constants/theme';
import { useApp } from '../../hooks/useApp';

export default function HomeScreen() {
  const router = useRouter();
  const { user, notes, folders, handleCreateFolder } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [isDropdownVisible, setDropdownVisible] = useState(false);

  // Lógica de filtro (sem tipos)
  const term = searchTerm.toLowerCase();
  const filteredItems = (!term
    ? [...folders, ...notes]
    : [
        ...folders.filter(p => p.pasta_nome.toLowerCase().includes(term)),
        ...notes.filter(n => n.nota_titulo.toLowerCase().includes(term) || n.nota_conteudo.toLowerCase().includes(term))
      ]
  ).sort((a, b) => (a.pasta_nome || a.nota_titulo).localeCompare(b.pasta_nome || b.nota_titulo));

  const openNewNote = () => {
    setDropdownVisible(false);
    router.push('/(app)/editor');
  };

  const createNewFolder = () => {
    setDropdownVisible(false);
    handleCreateFolder();
  };

  const renderItem = ({ item }) => {
    if ('pasta_nome' in item) { // É uma Pasta
      return (
        <TouchableOpacity style={styles.listItem} onPress={() => Alert.alert("WIP", "Navegação de pasta em breve")}>
          <Feather name="folder" size={24} color={COLORS.textSecondary} />
          <Text style={styles.listItemTitle}>{item.pasta_nome}</Text>
        </TouchableOpacity>
      );
    } else { // É uma Nota
      return (
        <TouchableOpacity 
          style={styles.listItem} 
          onPress={() => router.push({ 
            pathname: '/(app)/editor', 
            params: { noteId: item.nota_id } 
          })}
        >
          <Feather name="file-text" size={24} color={COLORS.textSecondary} />
          <Text style={styles.listItemTitle}>{item.nota_titulo}</Text>
        </TouchableOpacity>
      );
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Cabeçalho */}
        <View style={styles.homeHeader}>
          <Text style={styles.headerTitle}>Olá, {user?.usuario_nome}</Text>
          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.headerButton} onPress={() => setDropdownVisible(true)}>
              <Feather name="plus" size={24} color={COLORS.textPrimary} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.headerButton} onPress={() => router.push('/(app)/profile')}>
              <Feather name="user" size={24} color={COLORS.textPrimary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Barra de Busca */}
        <View style={styles.searchBarContainer}>
          <Feather name="search" size={20} color={COLORS.textSecondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar em suas notas..."
            placeholderTextColor={COLORS.textSecondary}
            value={searchTerm}
            onChangeText={setSearchTerm}
          />
        </View>

        {/* Lista */}
        <FlatList
          data={filteredItems}
          renderItem={renderItem}
          keyExtractor={(item) => item.pasta_id ? `f-${item.pasta_id}` : `n-${item.nota_id}`}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      </View>

      {/* Dropdown Modal */}
      <Modal
        visible={isDropdownVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setDropdownVisible(false)}
      >
        <Pressable style={styles.modalBackdrop} onPress={() => setDropdownVisible(false)}>
          <View style={styles.dropdownMenu}>
            <TouchableOpacity style={styles.dropdownItem} onPress={openNewNote}>
              <Text style={styles.dropdownItemText}>Criar Nota</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.dropdownItem} onPress={createNewFolder}>
              <Text style={styles.dropdownItemText}>Criar Pasta</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Modal>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // ... (estilos idênticos)
  safeArea: { flex: 1, backgroundColor: COLORS.bgPrimary },
  container: { flex: 1, paddingHorizontal: 20 },
  homeHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 20 },
  headerTitle: { fontSize: 26, fontWeight: 'bold', color: COLORS.textWhite },
  headerActions: { flexDirection: 'row', gap: 10 },
  headerButton: {
    backgroundColor: COLORS.bgSecondary,
    borderWidth: 1,
    borderColor: COLORS.borderColor,
    borderRadius: 10,
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.bgSecondary,
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: COLORS.borderColor,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    marginLeft: 10,
    color: COLORS.textPrimary,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.bgSecondary,
    padding: 20,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.borderColor,
  },
  listItemTitle: {
    fontSize: 16,
    marginLeft: 15,
    color: COLORS.textPrimary,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  dropdownMenu: {
    position: 'absolute',
    top: 110, 
    right: 20,
    backgroundColor: COLORS.bgSecondary,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.borderColor,
    width: 150,
    shadowColor: '#000',
    shadowOpacity: 0.5,
    shadowRadius: 5,
    elevation: 10,
  },
  dropdownItem: {
    padding: 12,
  },
  dropdownItemText: {
    color: COLORS.textPrimary,
    fontSize: 15,
  },
});