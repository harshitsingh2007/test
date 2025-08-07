import { useState } from 'react';
import useTodoStore from './Store/store'

const priorityColors = {
  high: 'bg-red-100 border-red-400',
  medium: 'bg-yellow-100 border-yellow-400',
  low: 'bg-green-100 border-green-400',
};

const TodoList = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editPriority, setEditPriority] = useState('medium');
  
  const { todos, addTodo, deleteTodo, toggleComplete, updateTodo } = useTodoStore();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    
    const newTodo = {
      id: Date.now(),
      title,
      description,
      priority,
      completed: false,
    };
    
    addTodo(newTodo);
    setTitle('');
    setDescription('');
    setPriority('medium');
  };

  const startEditing = (todo) => {
    setEditingId(todo.id);
    setEditTitle(todo.title);
    setEditDescription(todo.description);
    setEditPriority(todo.priority);
  };

  const handleUpdate = () => {
    updateTodo(editingId, {
      title: editTitle,
      description: editDescription,
      priority: editPriority,
    });
    setEditingId(null);
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">To-Do List</h1>
      
      {/* Add Todo Form */}
      <form onSubmit={handleSubmit} className="mb-8 p-4 bg-white rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4">Add New Task</h2>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Title*</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows="3"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Priority</label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
        >
          Add Task
        </button>
      </form>

      {/* Todo List */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold mb-4">Your Tasks</h2>
        {todos.length === 0 ? (
          <p className="text-gray-500">No tasks yet. Add one above!</p>
        ) : (
          todos.map((todo) => (
            <div 
              key={todo.id} 
              className={`p-4 border rounded-lg ${priorityColors[todo.priority]} ${todo.completed ? 'opacity-70' : ''}`}
            >
              {editingId === todo.id ? (
                <div className="space-y-3">
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <textarea
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows="2"
                  />
                  <select
                    value={editPriority}
                    onChange={(e) => setEditPriority(e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                  <div className="flex space-x-2">
                    <button
                      onClick={handleUpdate}
                      className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 transition"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      className="bg-gray-500 text-white px-3 py-1 rounded hover:bg-gray-600 transition"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 
                        className={`font-semibold ${todo.completed ? 'line-through' : ''}`}
                      >
                        {todo.title}
                      </h3>
                      {todo.description && (
                        <p className={`text-gray-600 mt-1 ${todo.completed ? 'line-through' : ''}`}>
                          {todo.description}
                        </p>
                      )}
                    </div>
                    <span className="px-2 py-1 text-xs font-semibold rounded-full">
                      {todo.priority.charAt(0).toUpperCase() + todo.priority.slice(1)}
                    </span>
                  </div>
                  <div className="flex space-x-2 mt-3">
                    <button
                      onClick={() => toggleComplete(todo.id)}
                      className={`text-sm px-3 py-1 rounded ${todo.completed ? 'bg-gray-200 text-gray-700' : 'bg-blue-100 text-blue-700'} hover:bg-opacity-80 transition`}
                    >
                      {todo.completed ? 'Undo' : 'Complete'}
                    </button>
                    <button
                      onClick={() => startEditing(todo)}
                      className="text-sm px-3 py-1 bg-yellow-100 text-yellow-700 rounded hover:bg-opacity-80 transition"
                      disabled={todo.completed}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteTodo(todo.id)}
                      className="text-sm px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-opacity-80 transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TodoList;