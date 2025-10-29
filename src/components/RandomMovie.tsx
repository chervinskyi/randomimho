import React, { useState } from 'react'
import { ArrowLeft, RefreshCw, Star } from 'lucide-react'
import { getRandomMovie } from '../services/tmdb'

interface RandomMovieProps {
  onBack: () => void
}

interface Movie {
  title: string
  year: number | null
  rating: number | null
  description: string
  posterUrl: string | null
  backdropUrl: string | null
}

// локальний fallback якщо немає API ключа
const movies: Movie[] = [
  { title: 'Дані TMDB недоступні', year: null, rating: null, description: 'Додайте VITE_TMDB_API_KEY у .env', posterUrl: null, backdropUrl: null },
]

export function RandomMovie({ onBack }: RandomMovieProps) {
  const [movie, setMovie] = useState<Movie | null>(null)
  const [isAnimating, setIsAnimating] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const generateMovie = async () => {
    setIsAnimating(true)
    setError(null)
    try {
      const m = await getRandomMovie()
      setMovie({
        title: m.title,
        year: m.releaseDate ? Number(m.releaseDate.split('-')[0]) : null,
        rating: m.voteAverage,
        description: m.overview,
        posterUrl: m.posterUrl,
        backdropUrl: m.backdropUrl,
      })
    } catch (e: any) {
      setError(e?.message || 'Помилка TMDB')
      const fallback = movies[0]
      setMovie(fallback)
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
          Генератор випадкових фільмів
        </h1>

        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 w-full shadow-2xl">
          {error && (
            <div className="text-red-300 text-sm mb-3">{error}</div>
          )}
          {movie && (
            <div className={`bg-zinc-900 border-2 border-orange-500 rounded-2xl p-8 mb-6 transition-all duration-500 ${isAnimating ? 'scale-95 opacity-50' : 'scale-100 opacity-100'}`}>
              <h2 className="text-orange-500 mb-4">
                {movie.title}
              </h2>
              <div className="flex items-center gap-4 mb-4 text-orange-300">
                {movie.year && <span>{movie.year}</span>}
                {movie.year && <span>•</span>}
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-orange-400 text-orange-400" />
                  <span>{movie.rating ?? '—'}</span>
                </div>
              </div>
              {movie.backdropUrl && (
                <img src={movie.backdropUrl} alt={movie.title} className="w-full rounded-xl mb-4" />
              )}
              <p className="text-gray-300">
                {movie.description}
              </p>
            </div>
          )}

          <button
            onClick={generateMovie}
            className="w-full bg-orange-500 text-black px-8 py-4 rounded-xl hover:bg-orange-600 transition-colors flex items-center justify-center gap-2"
          >
            <RefreshCw className={`w-5 h-5 ${isAnimating ? 'animate-spin' : ''}`} />
            {movie ? 'Інший фільм' : 'Показати фільм'}
          </button>
        </div>
      </div>
    </div>
  )
}
