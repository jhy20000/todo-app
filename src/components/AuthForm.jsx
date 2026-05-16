'use client'

import { useState } from 'react'
import { useAuth } from '@/context/AuthContext'

export default function AuthForm() {
  const { signIn, signUp } = useAuth()
  const [isSignUp, setIsSignUp] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)

    try {
      if (isSignUp) {
        await signUp(email, password)
        setError('注册成功！请检查邮箱确认（如已关闭确认，可直接登录）')
      } else {
        await signIn(email, password)
      }
    } catch (err) {
      setError(err.message || '操作失败，请重试')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="max-w-sm mx-auto mt-20 px-4">
      <h1 className="text-2xl font-bold text-white text-center mb-2">
        我的待办
      </h1>
      <p className="text-gray-500 text-center text-sm mb-8">登录或注册以开始使用</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm text-gray-400 mb-1">邮箱</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-gray-200 placeholder-gray-500 outline-none focus:border-purple-500 transition-colors"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-400 mb-1">密码</label>
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="至少 6 位"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-gray-200 placeholder-gray-500 outline-none focus:border-purple-500 transition-colors"
          />
        </div>

        {error && (
          <div className={`text-sm rounded-lg px-3 py-2 ${error.startsWith('注册成功') ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-purple-600 hover:bg-purple-500 disabled:opacity-50 disabled:cursor-not-allowed text-white py-2.5 rounded-xl font-medium transition-colors"
        >
          {submitting ? '处理中...' : isSignUp ? '注册' : '登录'}
        </button>
      </form>

      <p className="text-center text-sm text-gray-500 mt-6">
        {isSignUp ? '已有账号？' : '没有账号？'}
        <button
          onClick={() => { setIsSignUp(!isSignUp); setError('') }}
          className="text-purple-400 hover:text-purple-300 ml-1 transition-colors"
        >
          {isSignUp ? '去登录' : '去注册'}
        </button>
      </p>
    </div>
  )
}
