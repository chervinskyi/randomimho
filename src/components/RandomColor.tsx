import { useState } from 'react'
import { ArrowLeft, RefreshCw, Copy, Check } from 'lucide-react'

interface RandomColorProps {
  onBack: () => void
}

export function RandomColor({ onBack }: RandomColorProps) {
  const [color, setColor] = useState<string | null>(null)
  const [isAnimating, setIsAnimating] = useState(false)
  const [copied, setCopied] = useState(false)

  const generateColor = () => {
    setIsAnimating(true)
    const randomColor = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0')
    
    setTimeout(() => {
      setColor(randomColor)
      setIsAnimating(false)
    }, 300)
  }

  const copyToClipboard = () => {
    if (color) {
      navigator.clipboard.writeText(color)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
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
          Генератор випадкових кольорів
        </h1>

        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 w-full shadow-2xl">
          {color && (
            <div className={`transition-all duration-300 mb-6 ${isAnimating ? 'scale-95 opacity-50' : 'scale-100 opacity-100'}`}>
              <div 
                className="w-full h-64 rounded-2xl shadow-lg mb-4"
                style={{ backgroundColor: color }}
              />
              <div className="bg-zinc-900 border border-orange-500 rounded-xl p-4 flex items-center justify-between">
                <span className="text-2xl text-orange-500 tracking-wider">
                  {color.toUpperCase()}
                </span>
                <button
                  onClick={copyToClipboard}
                  className="px-4 py-2 bg-orange-500 text-black rounded-lg hover:bg-orange-600 transition-colors flex items-center gap-2"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      Скопійовано
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Копіювати
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          <button
            onClick={generateColor}
            className="w-full bg-orange-500 text-black px-8 py-4 rounded-xl hover:bg-orange-600 transition-colors flex items-center justify-center gap-2"
          >
            <RefreshCw className={`w-5 h-5 ${isAnimating ? 'animate-spin' : ''}`} />
            {color ? 'Інший колір' : 'Згенерувати колір'}
          </button>
        </div>
      </div>
    </div>
  )
}
