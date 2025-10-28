// context/AppContext.jsx
import { useRouter } from 'expo-router';
import React, { createContext, useState } from 'react';
import { Alert } from 'react-native';

// Seus dados iniciais
const INITIAL_DATA = {
  usuario: {
    usuario_id: 1,
    usuario_nome: 'Usuário App',
    usuario_email: 'user@app.com',
  },
  pastas: [
    { pasta_id: 1, pasta_nome: 'Projetos Pessoais', usuario_id: 1 },
    { pasta_id: 2, pasta_nome: 'Trabalho', usuario_id: 1 },
  ],
  notas: [
    { nota_id: 101, nota_titulo: 'Requisitos do App', nota_conteudo: '# Requisitos Funcionais', pasta_id: 2, usuario_id: 1 },
    { nota_id: 102, nota_titulo: 'Ideia para novo recurso', nota_conteudo: 'Criar **tags**.', pasta_id: null, usuario_id: 1 },
  ],
};

// 1. Criar o Contexto (sem tipos)
export const AppContext = createContext(undefined);

// 2. Criar o Provedor
export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [notes, setNotes] = useState(INITIAL_DATA.notas);
  const [folders, setFolders] = useState(INITIAL_DATA.pastas);
  const router = useRouter();

  // (Antiga handleLogin)
  const handleLogin = (email, pass) => {
    if (email && pass) {
      setUser(INITIAL_DATA.usuario);
      router.replace('/(app)/home');
    } else {
      Alert.alert("Erro", "Por favor, preencha e-mail e senha.");
    }
  };

  // (Antiga handleLogout)
  const handleLogout = () => {
    setUser(null);
    router.replace('/(auth)/login');
  };

  // (Antiga handleSignUp)
  const handleSignUp = (name, email, pass) => {
     if (name && email && pass) {
      const newUser = { 
        usuario_nome: name, 
        usuario_email: email, 
        usuario_id: Date.now() 
      };
      setUser(newUser);
      router.replace('/(app)/home');
    } else {
      Alert.alert("Erro", "Por favor, preencha todos os campos.");
    }
  };

  // (Antiga handleUpdateUser)
  const handleUpdateUser = (name, email) => {
    if(!user) return;
    setUser({ ...user, usuario_nome: name, usuario_email: email });
    Alert.alert("Sucesso", "Perfil atualizado!");
  };

  // (Antiga handleSaveNote)
  const handleSaveNote = (title, content, noteId) => {
    if (!user) return;
    
    if (noteId) { // Editando
      setNotes(notes.map(n => 
        n.nota_id === noteId ? { ...n, nota_titulo: title, nota_conteudo: content } : n
      ));
    } else { // Criando
      const newNote = { 
        nota_id: Date.now(), 
        nota_titulo: title || "Sem Título", 
        nota_conteudo: content,
        pasta_id: null,
        usuario_id: user.usuario_id
      };
      setNotes([...notes, newNote]);
    }
    router.back();
  };

  // (Antiga handleCreateFolder)
  const handleCreateFolder = () => {
    if(!user) return;
    const folderName = `Nova Pasta ${folders.length + 1}`;
    const newFolder = {
      pasta_id: Date.now(),
      pasta_nome: folderName,
      usuario_id: user.usuario_id
    };
    setFolders([...folders, newFolder]);
  };

  const value = {
    user,
    notes,
    folders,
    handleLogin,
    handleLogout,
    handleSignUp,
    handleUpdateUser,
    handleSaveNote,
    handleCreateFolder,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};