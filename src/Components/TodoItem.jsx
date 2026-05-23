import { useState } from 'react';

export default function TodoItem({ todo, onDelete, onUpdate }) {
  // Düzenleme modunda olup olmadığımızı ve yeni metni tutan state'ler
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(todo.text);

  const handleSave = () => {
    if (editValue.trim() === '') return;
    onUpdate(todo.id, editValue); // Üst bileşene güncellenmiş metni gönder
    setIsEditing(false); // Düzenleme modundan çık
  };

  const handleCancel = () => {
    setEditValue(todo.text); // Değişiklikleri iptal edip eski metne dön
    setIsEditing(false);
  };

  // Eğer düzenleme modundaysak bir input ve Kaydet/İptal butonları göster
  if (isEditing) {
    return (
      <div className="flex gap-2 bg-slate-50 p-3 rounded mb-2 border border-slate-200">
        <input
          type="text"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          className="flex-1 border border-slate-300 rounded px-2 py-1 text-slate-800 outline-none focus:border-blue-500"
          autoFocus
        />
        <button onClick={handleSave} className="bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600 transition-colors">
          Save
        </button>
        <button onClick={handleCancel} className="bg-slate-400 text-white px-3 py-1 rounded text-sm hover:bg-slate-500 transition-colors">
          Cancel
        </button>
      </div>
    );
  }

  // Normal görünümde metin ve Düzenle/Sil butonları göster
  return (
    <div className="flex justify-between items-center bg-slate-50 p-3 rounded mb-2 border border-slate-200">
      <span className="text-slate-800">{todo.text}</span>
      
      <div className="flex gap-2">
        <button onClick={() => setIsEditing(true)} className="bg-yellow-500 text-white px-3 py-1 rounded text-sm hover:bg-yellow-600 transition-colors">
          Edit
        </button>
        <button onClick={() => onDelete(todo.id)} className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600 transition-colors">
          Delete
        </button>
      </div>
    </div>
  );
}