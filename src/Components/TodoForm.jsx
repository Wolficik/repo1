import { useState } from 'react';

export default function TodoForm({ onAdd }) {
  const [task, setTask] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (task.trim() === '') return;
    
    // Yeni görevi üst bileşene gönderiyoruz
    onAdd(task);
    setTask(''); // Input'u temizle
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Add a new task..."
        className="flex-1 border border-slate-300 rounded px-3 py-2 text-slate-800 outline-none focus:border-blue-500"
      />
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded font-medium hover:bg-blue-700 transition-colors"
      >
        Add
      </button>
    </form>
  );
}