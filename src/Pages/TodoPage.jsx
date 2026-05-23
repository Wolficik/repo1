import { useState, useEffect } from 'react';
import TodoForm from '../Components/TodoForm';
import TodoItem from '../Components/TodoItem';

export default function TodoPage() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos');
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  // Ekleme İşlemi
  const handleAddTodo = (text) => {
    const newTodo = {
      id: Date.now(), // Benzersiz bir ID oluşturuyoruz
      text: text,
      isCompleted: false
    };
    setTodos([...todos, newTodo]);
  };

  // Silme İşlemi
  const handleDeleteTodo = (id) => {
    const filteredTodos = todos.filter(todo => todo.id !== id);
    setTodos(filteredTodos);
  };

  const handleUpdateTodo = (id, newText) => {
    const updatedTodos = todos.map(todo => 
      todo.id === id ? { ...todo, text: newText } : todo
    );
    setTodos(updatedTodos);
  };

  return (
    <div className="w-full max-w-md bg-white shadow-xl rounded-xl p-6">
      <h1 className="text-2xl font-bold text-center text-slate-800 mb-6">
        Todo List
      </h1>
      
      <div className="mb-6 border-b pb-4">
        <TodoForm onAdd={handleAddTodo} />
      </div>

      <div>
        {todos.length === 0 ? (
          <p className="text-center text-slate-500 text-sm">No tasks yet. Add one above!</p>
        ) : (
            todos.map(todo => (
            <TodoItem 
              key={todo.id} 
              todo={todo} 
              onDelete={handleDeleteTodo}
              onUpdate={handleUpdateTodo} 
            />
          ))
        )}
      </div>
    </div>
  );
}