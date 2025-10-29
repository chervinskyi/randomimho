import { useState } from 'react'
import { X } from 'lucide-react'

interface AuthFormProps {
  onClose: () => void
  onLogin: (username: string) => void
}

export function AuthForm({ onClose, onLogin }: AuthFormProps) {
  const [isLogin, setIsLogin] = useState(true)
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (username.trim()) {
      onLogin(username)
      onClose()
    }
  }

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-zinc-900 border-2 border-orange-500 rounded-2xl max-w-md w-full p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <h2 className="text-white text-center mb-6">
          {isLogin ? 'Вхід' : 'Реєстрація'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-white/90 mb-2 block">
              Ім'я користувача
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-zinc-800/50 text-white border border-orange-500/30 focus:outline-none focus:border-orange-500 transition-colors"
              required
            />
          </div>

          {!isLogin && (
            <div>
              <label className="text-white/90 mb-2 block">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-zinc-800/50 text-white border border-orange-500/30 focus:outline-none focus:border-orange-500 transition-colors"
                required
              />
            </div>
          )}

          <div>
            <label className="text-white/90 mb-2 block">
              Пароль
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-zinc-800/50 text-white border border-orange-500/30 focus:outline-none focus:border-orange-500 transition-colors"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-orange-500 text-black px-8 py-4 rounded-xl hover:bg-orange-600 transition-colors"
          >
            {isLogin ? 'Увійти' : 'Зареєструватися'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-orange-400 hover:text-orange-300 transition-colors"
          >
            {isLogin ? 'Немає акаунту? Зареєструватися' : 'Вже є акаунт? Увійти'}
          </button>
        </div>
      </div>
    </div>
  )
}
