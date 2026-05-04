import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { Lock } from 'lucide-react'
import useAppStore from '../store/useAppStore'

export default function AdminLogin() {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [authed, setAuthed] = useState(sessionStorage.getItem('prolotus_admin') === 'true')
  const { adminLogin } = useAppStore()

  if (authed) return <Navigate to="/admin/dashboard" replace />

  const handleSubmit = (e) => {
    e.preventDefault()
    const correct = import.meta.env.VITE_ADMIN_PASSWORD || 'prolotus123'
    if (password === correct) {
      adminLogin()
      setAuthed(true)
    } else {
      setError('Incorrect password. Please try again.')
      setPassword('')
    }
  }

  return (
    <div className="min-h-screen bg-primary-DEFAULT flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <span className="font-serif text-3xl font-semibold text-white">Prolotus</span>
          <p className="text-white/40 font-sans text-sm mt-2">Admin Panel</p>
        </div>
        <div className="bg-[#1E1E1E] rounded-2xl p-8 border border-[#2A2A2A]">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center">
              <Lock size={18} className="text-gold" />
            </div>
            <div>
              <h1 className="font-serif text-xl text-white">Access Required</h1>
              <p className="text-xs font-sans text-white/40 mt-0.5">Enter admin password to continue</p>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <input
                id="admin-password"
                type="password"
                value={password}
                onChange={e => { setPassword(e.target.value); setError('') }}
                placeholder="Password"
                className="w-full bg-[#121212] border border-[#2A2A2A] focus:border-gold text-white font-sans text-sm px-4 py-3 rounded-xl outline-none transition-colors placeholder:text-white/20"
                autoFocus
              />
              {error && <p className="text-red-400 text-xs font-sans mt-2">{error}</p>}
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gold text-primary-DEFAULT font-sans font-semibold text-sm tracking-wide hover:bg-gold-light transition-colors"
            >
              Enter Admin Panel
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
