'use client'

import { useAuth } from '@/context/AuthContext'

export default function Navbar() {
  const { user, signOut } = useAuth()

  if (!user) return null

  return (
    <header className="flex items-center justify-between px-4 py-3 border-b border-white/5">
      <div>
        <h1 className="text-lg font-bold text-white">我的待办</h1>
        <p className="text-xs text-gray-500">{user.email}</p>
      </div>
      <button
        onClick={signOut}
        className="text-sm text-gray-400 hover:text-white transition-colors px-3 py-1 rounded-lg hover:bg-white/10"
      >
        退出
      </button>
    </header>
  )
}
