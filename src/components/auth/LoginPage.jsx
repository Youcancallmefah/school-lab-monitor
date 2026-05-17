import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { Monitor, Lock, User, Eye, EyeOff, Wifi } from 'lucide-react'

export function LoginPage() {
  const { login, error } = useAuth()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    await new Promise((r) => setTimeout(r, 600))
    login(username, password)
    setLoading(false)
  }

  const hints = [
    { label: 'Admin',    user: 'admin',    pw: 'admin123'   },
    { label: 'Teacher',  user: 'teacher',  pw: 'teacher123' },
    { label: 'IT Staff', user: 'itstaff',  pw: 'itstaff123' },
  ]

  return (
    <div className="min-h-screen bg-[#0B0F1A] flex flex-col items-center justify-center p-4">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sky-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-sky-500/10 border border-sky-500/20 mb-4">
            <Monitor size={28} className="text-sky-400" />
          </div>
          <h1 className="text-xl font-bold text-gray-100">Smart IT</h1>
          <p className="text-sm text-gray-400 mt-1">ระบบบริหารจัดการห้องแล็บคอมพิวเตอร์</p>
          <div className="flex items-center justify-center gap-1.5 mt-2">
            <Wifi size={12} className="text-emerald-400" />
            <span className="text-xs text-emerald-400">ระบบออนไลน์</span>
          </div>
        </div>

        {/* Card */}
        <div className="card p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-gray-400 mb-1.5">
                ชื่อผู้ใช้
              </label>
              <div className="relative">
                <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="input-field w-full pl-9"
                  placeholder="username"
                  required
                  autoComplete="username"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-400 mb-1.5">
                รหัสผ่าน
              </label>
              <div className="relative">
                <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field w-full pl-9 pr-10"
                  placeholder="••••••••"
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
                >
                  {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 px-3 py-2 rounded-lg">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2 py-2.5 mt-1"
            >
              {loading ? (
                <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : null}
              {loading ? 'กำลังเข้าสู่ระบบ...' : 'เข้าสู่ระบบ'}
            </button>
          </form>

          {/* Demo hints */}
          <div className="mt-5 pt-4 border-t border-[#243048]">
            <p className="text-xs text-gray-500 mb-2 text-center">Demo Accounts</p>
            <div className="grid grid-cols-3 gap-2">
              {hints.map((h) => (
                <button
                  key={h.label}
                  onClick={() => { setUsername(h.user); setPassword(h.pw) }}
                  className="text-center p-2 rounded-lg bg-[#111827] hover:bg-[#1A2235] border border-[#243048] transition-colors"
                >
                  <p className="text-xs font-medium text-sky-400">{h.label}</p>
                  <p className="text-[10px] text-gray-500 font-mono mt-0.5">{h.user}</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-gray-600 mt-6">
          โรงเรียนสาธิต • Smart IT System v1.0
        </p>
      </div>
    </div>
  )
}
