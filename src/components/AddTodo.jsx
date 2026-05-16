'use client'

import { useState } from 'react'

export default function AddTodo({ onAdd }) {
  const [text, setText] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed || submitting) return

    setSubmitting(true)
    await onAdd(trimmed)
    setText('')
    setSubmitting(false)
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 px-4 py-3">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="添加新的待办..."
        disabled={submitting}
        className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-gray-200 placeholder-gray-500 outline-none focus:border-purple-500 transition-colors disabled:opacity-50"
      />
      <button
        type="submit"
        disabled={submitting || !text.trim()}
        className="bg-purple-600 hover:bg-purple-500 disabled:opacity-40 disabled:cursor-not-allowed text-white px-6 py-2.5 rounded-xl font-medium transition-colors"
      >
        {submitting ? '添加中...' : '添加'}
      </button>
    </form>
  )
}
