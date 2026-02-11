// Interface pour définir la structure d'une tâche
export interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

export type RootStackParamList = {
  Home: undefined;
  TodoDetail: { todoId: string };
};