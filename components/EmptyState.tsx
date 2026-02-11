import { StyleSheet, Text, View } from 'react-native';

// Composant affiché quand la liste est vide
export const EmptyState = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Aucune tâche pour le moment</Text>
      <Text style={styles.subtext}>Ajoutez votre première tâche !</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 20,
    color: '#95A5A6',
    marginBottom: 8,
  },
  subtext: {
    fontSize: 16,
    color: '#BDC3C7',
  },
});

