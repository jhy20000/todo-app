'use client'

import { useState } from 'react'

export default function TodoItem({ todo, onToggle, onDelete }) {
  const [deleting, setDeleting] = useState(false)

  const handleDelete = async () => {
    setDeleting(true)
    await onDelete(todo.id)
  }

  return (
    <div className="flex items-center gap-3 px-4 py-3 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors group">
      <button
        onClick={() => onToggle(todo.id, todo.is_completed)}
        className={`w-5 h-5 rounded-full border-2 flex-shrink-0 transition-colors ${
          todo.is_completed
            ? 'bg-purple-500 border-purple-500'
            : 'border-gray-500 hover:border-purple-400'
        }`}
      >
        {todo.is_completed && (
          <svg viewBox="0 0 24 24" className="w-full h-full text-white p-0.5">
            <path fill="currentColor" d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
          </svg>
        )}
      </button>

      <span className={`flex-1 transition-colors ${todo.is_completed ? 'text-gray-500 line-through' : 'text-gray-200'}`}>
        {todo.text}
      </span>

      <button
        onClick={handleDelete}
        disabled={deleting}
        className="text-gray-500 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100 disabled:opacity-50 text-lg"
      >
        {deleting ? '...' : '×'}
      </button>
    </div>
  )
}
