import { StyleSheet, View, TextInput, TouchableOpacity, Text } from 'react-native';

// Props du composant TodoInput
interface TodoInputProps {
  value: string;
  onChangeText: (text: string) => void;
  onSubmit: () => void;
  isEditing: boolean;
  onCancelEdit: () => void;
}

// Composant pour la saisie d'une nouvelle tâche ou modification
export const TodoInput = ({
  value,
  onChangeText,
  onSubmit,
  isEditing,
  onCancelEdit,
}: TodoInputProps) => {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder={isEditing ? 'Modifier la tâche...' : 'Ajouter une tâche...'}
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={onSubmit}
      />

      {isEditing ? (
        // Boutons en mode édition
        <View style={styles.editActions}>
          <TouchableOpacity style={styles.saveButton} onPress={onSubmit}>
            <Text style={styles.buttonText}>✓</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.cancelButton} onPress={onCancelEdit}>
            <Text style={styles.buttonText}>✕</Text>
          </TouchableOpacity>
        </View>
      ) : (
        // Bouton ajouter
        <TouchableOpacity style={styles.addButton} onPress={onSubmit}>
          <Text style={styles.buttonText}>+</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginBottom: 20,
    gap: 10,
  },
  input: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#E0E6ED',
  },
  addButton: {
    backgroundColor: '#4A90D9',
    borderRadius: 12,
    width: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  editActions: {
    flexDirection: 'row',
    gap: 8,
  },
  saveButton: {
    backgroundColor: '#27AE60',
    borderRadius: 12,
    width: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#E74C3C',
    borderRadius: 12,
    width: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

