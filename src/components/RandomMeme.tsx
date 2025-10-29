import { useState } from 'react'
import { ArrowLeft, RefreshCw, Laugh } from 'lucide-react'
import { generateMemeJoke } from '../services/ai'

interface RandomMemeProps {
  onBack: () => void
}

interface Meme {
  setup: string
  punchline: string
}

// Local fallback for offline/demo; primary path uses AI.
const fallbackMemes: Meme[] = [
  { setup: '404', punchline: 'Жарт не знайдено 😅' }
]

export function RandomMeme({ onBack }: RandomMemeProps) {
  const [meme, setMeme] = useState<Meme | null>(null)
  const [isAnimating, setIsAnimating] = useState(false)
  const [usedMemes, setUsedMemes] = useState<Set<number>>(new Set())
  const [error, setError] = useState<string | null>(null)

  const generateMeme = async () => {
    setIsAnimating(true)
    setError(null)
    try {
      const joke = await generateMemeJoke()
      setMeme(joke)
    } catch (e: any) {
      const message = e?.message || 'Помилка генерації'
      setError(message)
      // fallback to local
      const randomIndex = Math.floor(Math.random() * fallbackMemes.length)
      setMeme(fallbackMemes[randomIndex])
    } finally {
      setTimeout(() => setIsAnimating(false), 400)
    }
  }

  return (
    <div className="min-h-screen flex flex-col p-8">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-white hover:text-white/80 transition-colors mb-8"
      >
        <ArrowLeft className="w-5 h-5" />
        Назад
      </button>

      <div className="flex-1 flex flex-col items-center justify-center max-w-2xl mx-auto w-full">
        <h1 className="text-white text-center mb-8">
          Генератор рандомних мемів
        </h1>

        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 w-full shadow-2xl">
          {error && (
            <div className="text-red-300 text-sm mb-3">{error}</div>
          )}
          {meme && (
            <div className={`bg-zinc-900 border-2 border-orange-500 rounded-2xl p-8 mb-6 transition-all duration-500 ${isAnimating ? 'scale-95 opacity-50' : 'scale-100 opacity-100'}`}>
              <div className="flex justify-center mb-6">
                <Laugh className="w-16 h-16 text-orange-500" />
              </div>
              <p className="text-orange-400 text-xl mb-4 text-center">
                {meme.setup}
              </p>
              <div className="border-t-2 border-orange-500/30 my-4"></div>
              <p className="text-gray-200 text-lg text-center whitespace-pre-line">
                {meme.punchline}
              </p>
            </div>
          )}

          <button
            onClick={generateMeme}
            className="w-full bg-orange-500 text-black px-8 py-4 rounded-xl hover:bg-orange-600 transition-colors flex items-center justify-center gap-2"
          >
            <RefreshCw className={`w-5 h-5 ${isAnimating ? 'animate-spin' : ''}`} />
            {meme ? 'Інший мем' : 'Показати мем'}
          </button>
        </div>
      </div>
    </div>
  )
}
