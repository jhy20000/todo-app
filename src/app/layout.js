import './globals.css'
import { AuthProvider } from '@/context/AuthContext'
import Navbar from '@/components/Navbar'

export const metadata = { title: '我的待办', description: 'Todo App with Supabase' }

export default function RootLayout({ children }) {
  return (
    <html lang="zh">
      <body className="antialiased bg-[#1a1a2e] text-gray-200 min-h-screen">
        <AuthProvider>
          <Navbar />
          {children}
        </AuthProvider>
      </body>
    </html>
  )
}
