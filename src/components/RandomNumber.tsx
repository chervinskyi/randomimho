import { useState } from 'react'
import { ArrowLeft, RefreshCw } from 'lucide-react'

interface RandomNumberProps {
  onBack: () => void
}

export function RandomNumber({ onBack }: RandomNumberProps) {
  const [number, setNumber] = useState<number | null>(null)
  const [min, setMin] = useState(1)
  const [max, setMax] = useState(100)
  const [isAnimating, setIsAnimating] = useState(false)

  const generateNumber = () => {
    setIsAnimating(true)
    const newNumber = Math.floor(Math.random() * (max - min + 1)) + min
    
    setTimeout(() => {
      setNumber(newNumber)
      setIsAnimating(false)
    }, 500)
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
          Генератор випадкових чисел
        </h1>

        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 w-full shadow-2xl">
          <div className="mb-8">
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <label className="text-white/90 mb-2 block">
                  Мінімум
                </label>
                <input
                  type="number"
                  value={min}
                  onChange={(e) => setMin(Number(e.target.value))}
                  className="w-full px-4 py-3 rounded-xl bg-zinc-800/50 text-white border border-orange-500/30 focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>
              <div>
                <label className="text-white/90 mb-2 block">
                  Максимум
                </label>
                <input
                  type="number"
                  value={max}
                  onChange={(e) => setMax(Number(e.target.value))}
                  className="w-full px-4 py-3 rounded-xl bg-zinc-800/50 text-white border border-orange-500/30 focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>
            </div>

            {number !== null && (
              <div className={`bg-zinc-900 border-2 border-orange-500 rounded-2xl p-12 text-center mb-6 transition-all duration-500 ${isAnimating ? 'scale-95 opacity-50' : 'scale-100 opacity-100'}`}>
                <div className="text-8xl bg-gradient-to-br from-orange-500 to-amber-400 bg-clip-text text-transparent">
                  {number}
                </div>
              </div>
            )}

            <button
              onClick={generateNumber}
              className="w-full bg-orange-500 text-black px-8 py-4 rounded-xl hover:bg-orange-600 transition-colors flex items-center justify-center gap-2"
            >
              <RefreshCw className={`w-5 h-5 ${isAnimating ? 'animate-spin' : ''}`} />
              Згенерувати число
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
