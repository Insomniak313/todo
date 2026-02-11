import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { Todo } from '../types';

// Props du composant TodoItem
interface TodoItemProps {
  item: Todo;
  onToggle: (id: string) => void;
  onEdit: (todo: Todo) => void;
  onDelete: (id: string) => void;
}

// Composant pour afficher une tâche individuelle
export const TodoItem = ({ item, onToggle, onEdit, onDelete }: TodoItemProps) => {
  return (
    <View style={styles.container}>
      {/* Case à cocher */}
      <TouchableOpacity
        style={[styles.checkbox, item.completed && styles.checkboxChecked]}
        onPress={() => onToggle(item.id)}
      >
        {item.completed && <Text style={styles.checkmark}>✓</Text>}
      </TouchableOpacity>

      {/* Texte de la tâche */}
      <Text style={[styles.text, item.completed && styles.textCompleted]}>
        {item.text}
      </Text>

      {/* Boutons d'action */}
      <View style={styles.actions}>
        <TouchableOpacity style={styles.button} onPress={() => onEdit(item)}>
          <Text style={styles.buttonText}>✏️</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={() => onDelete(item.id)}>
          <Text style={styles.buttonText}>🗑️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E0E6ED',
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#4A90D9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  checkboxChecked: {
    backgroundColor: '#4A90D9',
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  text: {
    flex: 1,
    fontSize: 16,
    color: '#2C3E50',
  },
  textCompleted: {
    textDecorationLine: 'line-through',
    color: '#95A5A6',
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  button: {
    padding: 8,
  },
  buttonText: {
    fontSize: 18,
  },
});

