# 📝 Todo List - React Native

Une application de liste de tâches simple pour apprendre les bases de React Native avec Expo.

## 🎯 Fonctionnalités

- ✅ Ajouter une tâche
- ✏️ Modifier une tâche
- 🗑️ Supprimer une tâche
- ☑️ Marquer une tâche comme terminée
- 📊 Compteur de tâches

## 🚀 Démarrage rapide

### Prérequis

- Node.js (v18 ou supérieur)
- npm ou yarn
- Application Expo Go sur votre téléphone (iOS/Android)

### Installation

```bash
# Installer les dépendances
npm install

# Lancer l'application
npm start
```

Scannez le QR code avec l'application Expo Go pour voir l'app sur votre téléphone.

## 📚 Concepts React Native utilisés

### Hooks React

- `useState` - Gestion de l'état local du composant

### StyleSheet

Tous les styles sont définis avec `StyleSheet.create()` pour des performances optimales.

## 🧪 Tests 

```bash
npm test
```

- **Store** : `store/useTodoStore.ts` (logique inline + persist AsyncStorage)
- **Tests** : `__tests__/store/useTodoStore.test.ts` — AsyncStorage est mocké, l’état est réinitialisé dans `beforeEach`, les actions sont appelées via `useTodoStore.getState()`.
- Config : Jest avec le preset `jest-expo` (voir `package.json`)

## ⚡ Optimisations

- **useCallback** dans `HomeScreen` pour les handlers passés aux enfants (références stables).
- **FlatList** : `initialNumToRender={10}`, `maxToRenderPerBatch={10}`, `windowSize={5}`, et `renderItem` / `keyExtractor` mémoïsés pour de meilleures perfs sur de longues listes.

## 📖 Ressources utiles

- [Documentation React Native](https://reactnative.dev/docs/getting-started)
- [Documentation Expo](https://docs.expo.dev/)
- [React Hooks](https://react.dev/reference/react)
