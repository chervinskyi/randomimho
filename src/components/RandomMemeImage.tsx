import { useState } from 'react'
import { ArrowLeft, RefreshCw } from 'lucide-react'
import { generateImageUrl, generateMemeImagePrompt } from '../services/ai'
import { getRandomBackdrop } from '../services/tmdb'

interface RandomMemeImageProps {
  onBack: () => void
}

interface MemeImage {
  url: string
  caption: string
}

const fallbackImages: MemeImage[] = [
  { url: 'https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?w=800', caption: 'Кіт дебажить продакшн 🐱' }
]

export function RandomMemeImage({ onBack }: RandomMemeImageProps) {
  const [memeImage, setMemeImage] = useState<MemeImage | null>(null)
  const [isAnimating, setIsAnimating] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const generateMemeImage = async () => {
    setIsAnimating(true)
    setError(null)
    try {
      // Prefer TMDB image when API key exists
      try {
        const img = await getRandomBackdrop()
        setMemeImage({ url: img.url, caption: img.caption })
      } catch (_) {
        const prompt = await generateMemeImagePrompt()
        const url = await generateImageUrl(prompt)
        setMemeImage({ url, caption: prompt })
      }
    } catch (e: any) {
      const message = e?.message || 'Помилка генерації зображення'
      setError(message)
      // fallback image
      const i = Math.floor(Math.random() * fallbackImages.length)
      setMemeImage(fallbackImages[i])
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

      <div className="flex-1 flex flex-col items-center justify-center max-w-3xl mx-auto w-full">
        <h1 className="text-white text-center mb-8">
          Генератор мем-картинок
        </h1>

        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 w-full shadow-2xl">
          {error && (
            <div className="text-red-300 text-sm mb-3">{error}</div>
          )}
          {memeImage && (
            <div className={`mb-6 transition-all duration-500 ${isAnimating ? 'scale-95 opacity-50' : 'scale-100 opacity-100'}`}>
              <div className="bg-zinc-900 border-2 border-orange-500 rounded-2xl overflow-hidden">
                <img
                  src={memeImage.url}
                  alt="Random meme"
                  className="w-full h-96 object-cover"
                />
                <div className="p-6">
                  <p className="text-orange-400 text-center text-xl">
                    {memeImage.caption}
                  </p>
                </div>
              </div>
            </div>
          )}

          <button
            onClick={generateMemeImage}
            className="w-full bg-orange-500 text-black px-8 py-4 rounded-xl hover:bg-orange-600 transition-colors flex items-center justify-center gap-2"
          >
            <RefreshCw className={`w-5 h-5 ${isAnimating ? 'animate-spin' : ''}`} />
            {memeImage ? 'Інша картинка' : 'Показати мем'}
          </button>
        </div>
      </div>
    </div>
  )
}
