import { useState, useCallback } from 'react';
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

  const handleAddTodo = useCallback(() => {
    if (inputText.trim() === '') {
      Alert.alert('Erreur', 'Veuillez entrer une tâche');
      return;
    }
    addTodo(inputText.trim());
    setInputText('');
  }, [inputText, addTodo]);

  const handleDeleteTodo = useCallback(
    (id: string) => {
      Alert.alert('Supprimer', 'Voulez-vous vraiment supprimer cette tâche ?', [
        { text: 'Annuler', style: 'cancel' },
        { text: 'Supprimer', style: 'destructive', onPress: () => deleteTodo(id) },
      ]);
    },
    [deleteTodo]
  );

  const startEditing = useCallback((todo: Todo) => {
    setEditingId(todo.id);
    setInputText(todo.text);
  }, []);

  const cancelEdit = useCallback(() => {
    setEditingId(null);
    setInputText('');
  }, []);

  const saveEdit = useCallback(() => {
    if (inputText.trim() === '' || !editingId) {
      Alert.alert('Erreur', 'Le texte ne peut pas être vide');
      return;
    }
    updateTodo(editingId, inputText.trim());
    setEditingId(null);
    setInputText('');
  }, [inputText, editingId, updateTodo]);

  const handleSubmit = useCallback(() => {
    if (editingId) {
      saveEdit();
    } else {
      handleAddTodo();
    }
  }, [editingId, saveEdit, handleAddTodo]);

  const goToDetail = useCallback(
    (todo: Todo) => {
      navigation.navigate('TodoDetail', { todoId: todo.id });
    },
    [navigation]
  );

  const renderItem = useCallback(
    ({ item }: { item: Todo }) => (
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
    ),
    [goToDetail, toggleTodo, startEditing, handleDeleteTodo]
  );

  const keyExtractor = useCallback((item: Todo) => item.id, []);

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
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          initialNumToRender={10}
          maxToRenderPerBatch={10}
          windowSize={5}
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
