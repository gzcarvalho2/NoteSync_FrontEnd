// app/(app)/editor.jsx
import { Feather } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { COLORS } from '../../constants/theme';
import { useApp } from '../../hooks/useApp';

export default function EditorScreen() {
  const router = useRouter();
  const { notes, handleSaveNote } = useApp();
  
  // 1. Pega o 'noteId' (sem tipos)
  const { noteId } = useLocalSearchParams();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    if (noteId) {
      const numericId = Number(noteId);
      const existingNote = notes.find(n => n.nota_id === numericId);
      if (existingNote) {
        setTitle(existingNote.nota_titulo);
        setContent(existingNote.nota_conteudo);
      }
    }
  }, [noteId, notes]);

  const onSave = () => {
    const idToSave = noteId ? Number(noteId) : null;
    handleSaveNote(title, content, idToSave);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        style={styles.container}
      >
        {/* Cabeçalho */}
        <View style={styles.pageHeader}>
          <TouchableOpacity onPress={() => router.back()}>
            <Feather name="chevron-left" size={30} color={COLORS.accentBlue} />
          </TouchableOpacity>
          <TouchableOpacity onPress={onSave}>
            <Text style={styles.saveButton}>Salvar</Text>
          </TouchableOpacity>
        </View>

        {/* Editor */}
        <ScrollView style={styles.editorScrollView}>
          <TextInput
            style={styles.editorTitleInput}
            placeholder="Título"
            placeholderTextColor={COLORS.textSecondary}
            value={title}
            onChangeText={setTitle}
          />
          <TextInput
            style={styles.editorContentInput}
            placeholder="Comece a escrever..."
            placeholderTextColor={COLORS.textSecondary}
            value={content}
            onChangeText={setContent}
            multiline
          />
        </ScrollView>
        
        <View style={styles.toolbar}>
          <Text style={{color: COLORS.textSecondary}}>Toolbar (desabilitada)</Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // ... (estilos idênticos)
  safeArea: { flex: 1, backgroundColor: COLORS.bgPrimary },
  container: { flex: 1 },
  pageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  saveButton: {
    fontSize: 16,
    color: COLORS.accentBlue,
    fontWeight: '600',
  },
  editorScrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  editorTitleInput: {
    fontSize: 24,
    fontWeight: 'bold',
    paddingVertical: 10,
    color: COLORS.textWhite,
  },
  editorContentInput: {
    flex: 1,
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.textPrimary,
    minHeight: 300,
    textAlignVertical: 'top',
  },
  toolbar: {
    backgroundColor: COLORS.bgSecondary,
    padding: 10,
    borderTopWidth: 1,
    borderColor: COLORS.borderColor,
    alignItems: 'center',
    justifyContent: 'center',
  },
});