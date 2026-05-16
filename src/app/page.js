'use client'

import { useEffect, useState, useCallback } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { useAuth } from '@/context/AuthContext'
import AuthForm from '@/components/AuthForm'
import TodoItem from '@/components/TodoItem'
import AddTodo from '@/components/AddTodo'

export default function Home() {
  const { user, loading: authLoading } = useAuth()
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchTodos = useCallback(async () => {
    if (!user) return
    setLoading(true)
    setError('')

    const { data, error: fetchError } = await supabase
      .from('todos')
      .select('*')
      .order('created_at', { ascending: true })

    if (fetchError) {
      setError(fetchError.message)
    } else {
      setTodos(data)
    }
    setLoading(false)
  }, [user])

  useEffect(() => {
    fetchTodos()
  }, [fetchTodos])

  const addTodo = async (text) => {
    const { error: insertError } = await supabase
      .from('todos')
      .insert([{ text, user_id: user.id }])

    if (insertError) {
      setError(insertError.message)
    }
    fetchTodos()
  }

  const toggleTodo = async (id, currentStatus) => {
    const { error: updateError } = await supabase
      .from('todos')
      .update({ is_completed: !currentStatus })
      .eq('id', id)

    if (updateError) {
      setError(updateError.message)
    } else {
      setTodos(todos.map(t => t.id === id ? { ...t, is_completed: !t.is_completed } : t))
    }
  }

  const deleteTodo = async (id) => {
    const { error: deleteError } = await supabase
      .from('todos')
      .delete()
      .eq('id', id)

    if (deleteError) {
      setError(deleteError.message)
    } else {
      setTodos(todos.filter(t => t.id !== id))
    }
  }

  // 认证加载中
  if (authLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-gray-500">加载中...</div>
      </div>
    )
  }

  // 未登录
  if (!user) return <AuthForm />

  // 已登录
  return (
    <div className="max-w-lg mx-auto min-h-[calc(100vh-57px)] flex flex-col">
      <main className="flex-1 px-4 pt-6 pb-4 space-y-2">
        {error && (
          <div className="bg-red-500/10 text-red-400 text-sm border border-red-500/20 rounded-xl px-4 py-3 mb-2">
            {error}
            <button onClick={() => setError('')} className="ml-2 underline">关闭</button>
          </div>
        )}

        {loading ? (
          <div className="text-center text-gray-500 py-12">加载待办事项...</div>
        ) : todos.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg mb-1">暂无待办</p>
            <p className="text-gray-600 text-sm">用下方输入框添加第一个任务</p>
          </div>
        ) : (
          todos.map(t => (
            <TodoItem
              key={t.id}
              todo={t}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
          ))
        )}
      </main>

      <footer className="sticky bottom-0 bg-[#1a1a2e]/80 backdrop-blur border-t border-white/5">
        <AddTodo onAdd={addTodo} />
      </footer>
    </div>
  )
}
