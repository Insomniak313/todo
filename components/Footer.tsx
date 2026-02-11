import { StyleSheet, View, Text } from 'react-native';

// Props du composant Footer
interface FooterProps {
  completedCount: number;
  totalCount: number;
}

// Composant pour afficher le compteur de tâches
export const Footer = ({ completedCount, totalCount }: FooterProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        {completedCount} / {totalCount} tâches terminées
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#E0E6ED',
    alignItems: 'center',
  },
  text: {
    fontSize: 14,
    color: '#7F8C8D',
  },
});

