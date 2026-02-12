import { useState } from 'react';
import {
  StyleSheet,
  Text,
  FlatList,
  Alert,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import type { Todo, RootStackParamList } from '../types';
import { useTodoStore } from '../store/useTodoStore';
import { TodoItem } from '../components/TodoItem';
import { TodoInput } from '../components/TodoInput';
import { EmptyState } from '../components/EmptyState';
import { Footer } from '../components/Footer';

interface HomeScreenProps {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>;
}

export function HomeScreen({ navigation }: HomeScreenProps) {
  const { todos, addTodo, toggleTodo, updateTodo, deleteTodo } = useTodoStore();
  const [inputText, setInputText] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleAddTodo = () => {
    if (inputText.trim() === '') {
      Alert.alert('Erreur', 'Veuillez entrer une tâche');
      return;
    }
    addTodo(inputText.trim());
    setInputText('');
  };

  const handleDeleteTodo = (id: string) => {
    Alert.alert('Supprimer', 'Voulez-vous vraiment supprimer cette tâche ?', [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Supprimer',
        style: 'destructive',
        onPress: () => deleteTodo(id),
      },
    ]);
  };

  const startEditing = (todo: Todo) => {
    setEditingId(todo.id);
    setInputText(todo.text);
  };

  const saveEdit = () => {
    if (inputText.trim() === '' || !editingId) {
      Alert.alert('Erreur', 'Le texte ne peut pas être vide');
      return;
    }
    updateTodo(editingId, inputText.trim());
    cancelEdit();
  };

  const cancelEdit = () => {
    setEditingId(null);
    setInputText('');
  };

  const handleSubmit = () => {
    if (editingId) saveEdit();
    else handleAddTodo();
  };

  const goToDetail = (todo: Todo) => {
    navigation.navigate('TodoDetail', { todoId: todo.id });
  };

  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      <Text style={styles.title}>📝 Ma Todo List</Text>

      <TodoInput
        value={inputText}
        onChangeText={setInputText}
        onSubmit={handleSubmit}
        isEditing={editingId !== null}
        onCancelEdit={cancelEdit}
      />

      {todos.length === 0 ? (
        <EmptyState />
      ) : (
        <FlatList
          data={todos}
          renderItem={({ item }) => (
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => goToDetail(item)}
            >
              <TodoItem
                item={item}
                onToggle={toggleTodo}
                onEdit={startEditing}
                onDelete={handleDeleteTodo}
              />
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item.id}
          style={styles.list}
          contentContainerStyle={styles.listContent}
        />
      )}

      {todos.length > 0 && (
        <Footer completedCount={completedCount} totalCount={todos.length} />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 24,
    textAlign: 'center',
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 20,
  },
});
