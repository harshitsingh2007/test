import { create } from 'zustand';

const useTodoStore = create((set) => ({
  todos: [],
  addTodo: (todo) => set((state) => ({ todos: [...state.todos, todo] })),
  deleteTodo: (id) => set((state) => ({ todos: state.todos.filter(todo => todo.id !== id) })),
  toggleComplete: (id) => set((state) => ({
    todos: state.todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    )
  })),
  updateTodo: (id, updatedTodo) => set((state) => ({
    todos: state.todos.map(todo => 
      todo.id === id ? { ...todo, ...updatedTodo } : todo
    )
  })),
}));

export default useTodoStore;