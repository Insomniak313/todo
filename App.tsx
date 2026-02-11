import { useState } from 'react';
import { StyleSheet, Text, FlatList, Alert, SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';

// Import des types
import type { Todo } from './types';

// Import des composants
import { TodoItem } from './components/TodoItem';
import { TodoInput } from './components/TodoInput';
import { EmptyState } from './components/EmptyState';
import { Footer } from './components/Footer';

export default function App() {
  // État pour stocker la liste des tâches
  const [todos, setTodos] = useState<Todo[]>([]);

  // État pour le texte de la nouvelle tâche
  const [inputText, setInputText] = useState('');

  // État pour savoir si on est en mode édition et quelle tâche on édite
  const [editingId, setEditingId] = useState<string | null>(null);

  // Fonction pour ajouter une nouvelle tâche
  const addTodo = () => {
    // Vérifier que le texte n'est pas vide
    if (inputText.trim() === '') {
      Alert.alert('Erreur', 'Veuillez entrer une tâche');
      return;
    }

    // Créer une nouvelle tâche avec un ID unique
    const newTodo: Todo = {
      id: Date.now().toString(),
      text: inputText.trim(),
      completed: false,
    };

    // Ajouter la tâche à la liste
    setTodos([...todos, newTodo]);

    // Vider le champ de saisie
    setInputText('');
  };

  // Fonction pour supprimer une tâche
  const deleteTodo = (id: string) => {
    Alert.alert('Supprimer', 'Voulez-vous vraiment supprimer cette tâche ?', [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Supprimer',
        style: 'destructive',
        onPress: () => {
          // Filtrer la liste pour enlever la tâche avec cet ID
          setTodos(todos.filter((todo) => todo.id !== id));
        },
      },
    ]);
  };

  // Fonction pour cocher/décocher une tâche
  const toggleTodo = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Fonction pour commencer l'édition d'une tâche
  const startEditing = (todo: Todo) => {
    setEditingId(todo.id);
    setInputText(todo.text);
  };

  // Fonction pour sauvegarder les modifications
  const saveEdit = () => {
    if (inputText.trim() === '') {
      Alert.alert('Erreur', 'Le texte ne peut pas être vide');
      return;
    }

    setTodos(
      todos.map((todo) =>
        todo.id === editingId ? { ...todo, text: inputText.trim() } : todo
      )
    );

    // Réinitialiser l'état d'édition
    cancelEdit();
  };

  // Fonction pour annuler l'édition
  const cancelEdit = () => {
    setEditingId(null);
    setInputText('');
  };

  // Fonction appelée lors de la soumission (ajout ou modification)
  const handleSubmit = () => {
    if (editingId) {
      saveEdit();
    } else {
      addTodo();
    }
  };

  // Calcul du nombre de tâches terminées
  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      {/* Titre de l'application */}
      <Text style={styles.title}>📝 Ma Todo List</Text>

      {/* Zone de saisie */}
      <TodoInput
        value={inputText}
        onChangeText={setInputText}
        onSubmit={handleSubmit}
        isEditing={editingId !== null}
        onCancelEdit={cancelEdit}
      />

      {/* Liste des tâches ou état vide */}
      {todos.length === 0 ? (
        <EmptyState />
      ) : (
        <FlatList
          data={todos}
          renderItem={({ item }) => (
            <TodoItem
              item={item}
              onToggle={toggleTodo}
              onEdit={startEditing}
              onDelete={deleteTodo}
            />
          )}
          keyExtractor={(item) => item.id}
          style={styles.list}
          contentContainerStyle={styles.listContent}
        />
      )}

      {/* Compteur de tâches */}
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
