import { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Alert,
  TextInput,
  ScrollView,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import type { RootStackParamList } from '../types';
import { useTodoStore } from '../store/useTodoStore';

type Props = NativeStackScreenProps<RootStackParamList, 'TodoDetail'>;

export function TodoDetailScreen({ route, navigation }: Props) {
  const { todoId } = route.params;
  const todo = useTodoStore((state) =>
    state.todos.find((t) => t.id === todoId)
  );
  const toggleTodo = useTodoStore((state) => state.toggleTodo);
  const updateTodo = useTodoStore((state) => state.updateTodo);
  const deleteTodo = useTodoStore((state) => state.deleteTodo);

  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState('');

  useEffect(() => {
    if (todo) setEditText(todo.text);
  }, [todo?.id]);

  useEffect(() => {
    if (todo) {
      navigation.setOptions({
        title: todo.text.slice(0, 20) + (todo.text.length > 20 ? '…' : ''),
      });
    }
  }, [todo?.text, navigation]);

  if (!todo) {
    return (
      <View style={styles.container}>
        <Text style={styles.error}>Tâche introuvable</Text>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>Retour</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleSaveEdit = () => {
    if (editText.trim() === '') {
      Alert.alert('Erreur', 'Le texte ne peut pas être vide');
      return;
    }
    updateTodo(todo.id, editText.trim());
    setIsEditing(false);
  };

  const handleDelete = () => {
    Alert.alert('Supprimer', 'Voulez-vous vraiment supprimer cette tâche ?', [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Supprimer',
        style: 'destructive',
        onPress: () => {
          deleteTodo(todo.id);
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.card}>
        {/* Statut */}
        <View style={styles.row}>
          <Text style={styles.label}>Statut</Text>
          <TouchableOpacity
            style={[styles.checkbox, todo.completed && styles.checkboxChecked]}
            onPress={() => toggleTodo(todo.id)}
          >
            {todo.completed && <Text style={styles.checkmark}>✓</Text>}
          </TouchableOpacity>
          <Text style={styles.statusText}>
            {todo.completed ? 'Terminée' : 'En cours'}
          </Text>
        </View>

        {/* Texte */}
        <View style={styles.row}>
          <Text style={styles.label}>Tâche</Text>
          {isEditing ? (
            <View style={styles.editRow}>
              <TextInput
                style={styles.input}
                value={editText}
                onChangeText={setEditText}
                autoFocus
                multiline
              />
              <View style={styles.editActions}>
                <TouchableOpacity
                  style={[styles.button, styles.saveButton]}
                  onPress={handleSaveEdit}
                >
                  <Text style={styles.buttonText}>Enregistrer</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.button, styles.cancelButton]}
                  onPress={() => {
                    setEditText(todo.text);
                    setIsEditing(false);
                  }}
                >
                  <Text style={styles.buttonText}>Annuler</Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <Text
              style={[styles.todoText, todo.completed && styles.todoTextCompleted]}
            >
              {todo.text}
            </Text>
          )}
        </View>

        {/* Actions */}
        {!isEditing && (
          <View style={styles.actions}>
            <TouchableOpacity
              style={[styles.button, styles.editButton]}
              onPress={() => setIsEditing(true)}
            >
              <Text style={styles.buttonText}>✏️ Modifier</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, styles.deleteButton]}
              onPress={handleDelete}
            >
              <Text style={styles.buttonText}>🗑️ Supprimer</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backButtonText}>← Retour à la liste</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  content: {
    padding: 20,
    paddingTop: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E0E6ED',
  },
  row: {
    marginBottom: 20,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: '#7F8C8D',
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  checkbox: {
    width: 32,
    height: 32,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#4A90D9',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  checkboxChecked: {
    backgroundColor: '#4A90D9',
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  statusText: {
    fontSize: 16,
    color: '#2C3E50',
  },
  todoText: {
    fontSize: 18,
    color: '#2C3E50',
    lineHeight: 26,
  },
  todoTextCompleted: {
    textDecorationLine: 'line-through',
    color: '#95A5A6',
  },
  editRow: {
    gap: 12,
  },
  input: {
    backgroundColor: '#F5F7FA',
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#E0E6ED',
    minHeight: 80,
    textAlignVertical: 'top',
  },
  editActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  saveButton: {
    backgroundColor: '#27AE60',
  },
  cancelButton: {
    backgroundColor: '#95A5A6',
  },
  editButton: {
    backgroundColor: '#4A90D9',
    flex: 1,
  },
  deleteButton: {
    backgroundColor: '#E74C3C',
    flex: 1,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  backButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E6ED',
  },
  backButtonText: {
    fontSize: 16,
    color: '#4A90D9',
    fontWeight: '600',
  },
  error: {
    fontSize: 18,
    color: '#E74C3C',
    textAlign: 'center',
    marginBottom: 20,
  },
});
