import { useTodoStore } from '../../store/useTodoStore';

const mockStorageState = JSON.stringify({
  state: { todos: [] },
  version: 0,
});

jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(() => Promise.resolve(mockStorageState)),
  setItem: jest.fn(() => Promise.resolve()),
  removeItem: jest.fn(() => Promise.resolve()),
}));

describe('useTodoStore', () => {
  beforeEach(() => {
    useTodoStore.setState({ todos: [] });
  });

  describe('addTodo', () => {
    it('ajoute une tâche avec texte trimé et completed false', () => {
      useTodoStore.getState().addTodo('  Nouvelle tâche  ');
      const { todos } = useTodoStore.getState();
      expect(todos).toHaveLength(1);
      expect(todos[0].text).toBe('Nouvelle tâche');
      expect(todos[0].completed).toBe(false);
      expect(typeof todos[0].id).toBe('string');
      expect(todos[0].id.length).toBeGreaterThan(0);
    });

    it('conserve les tâches existantes', () => {
      const { addTodo } = useTodoStore.getState();
      addTodo('Première');
      addTodo('Deuxième');
      addTodo('Troisième');
      expect(useTodoStore.getState().todos).toHaveLength(3);
    });
  });

  describe('toggleTodo', () => {
    it('passe une tâche de false à true', () => {
      const { addTodo, toggleTodo } = useTodoStore.getState();
      addTodo('Tâche A');
      const id = useTodoStore.getState().todos[0].id;
      toggleTodo(id);
      expect(useTodoStore.getState().todos[0].completed).toBe(true);
    });

    it('passe une tâche de true à false', () => {
      const { addTodo, toggleTodo } = useTodoStore.getState();
      addTodo('Tâche');
      const id = useTodoStore.getState().todos[0].id;
      toggleTodo(id);
      toggleTodo(id);
      expect(useTodoStore.getState().todos[0].completed).toBe(false);
    });

    it('ne modifie pas la liste si id inconnu', () => {
      const { addTodo, toggleTodo } = useTodoStore.getState();
      addTodo('Tâche');
      const before = useTodoStore.getState().todos;
      toggleTodo('id-inconnu');
      expect(useTodoStore.getState().todos).toEqual(before);
    });
  });

  describe('updateTodo', () => {
    it('met à jour le texte et trim', () => {
      const { addTodo, updateTodo } = useTodoStore.getState();
      addTodo('Ancien texte');
      const id = useTodoStore.getState().todos[0].id;
      updateTodo(id, '  Texte modifié  ');
      expect(useTodoStore.getState().todos[0].text).toBe('Texte modifié');
    });

    it('ne modifie pas la liste si id inconnu', () => {
      const { addTodo, updateTodo } = useTodoStore.getState();
      addTodo('Tâche');
      const before = useTodoStore.getState().todos;
      updateTodo('id-inconnu', 'X');
      expect(useTodoStore.getState().todos).toEqual(before);
    });
  });

  describe('deleteTodo', () => {
    it('supprime la tâche par id', () => {
      const { addTodo, deleteTodo } = useTodoStore.getState();
      addTodo('Seule tâche');
      const id = useTodoStore.getState().todos[0].id;
      deleteTodo(id);
      expect(useTodoStore.getState().todos).toHaveLength(0);
    });

    it('retourne la même liste si id inconnu', () => {
      const { addTodo, deleteTodo } = useTodoStore.getState();
      addTodo('Tâche');
      const before = useTodoStore.getState().todos;
      deleteTodo('id-inconnu');
      expect(useTodoStore.getState().todos).toEqual(before);
    });
  });

  describe('getTodoById', () => {
    it('retourne la tâche si elle existe', () => {
      const { addTodo, getTodoById } = useTodoStore.getState();
      addTodo('Ma tâche');
      const id = useTodoStore.getState().todos[0].id;
      const todo = getTodoById(id);
      expect(todo).toBeDefined();
      expect(todo?.text).toBe('Ma tâche');
    });

    it('retourne undefined si id inconnu', () => {
      const { getTodoById } = useTodoStore.getState();
      expect(getTodoById('id-inconnu')).toBeUndefined();
    });
  });
});
