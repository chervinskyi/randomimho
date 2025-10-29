import { useState } from 'react'
import { ArrowLeft, RefreshCw, Star } from 'lucide-react'

interface RandomMovieProps {
  onBack: () => void
}

interface Movie {
  title: string
  year: number
  genre: string
  rating: number
  description: string
}

const movies: Movie[] = [
  {
    title: "Інтерстеллар",
    year: 2014,
    genre: "Наукова фантастика",
    rating: 8.6,
    description: "Епічна подорож у космос задля порятунку людства"
  },
  {
    title: "Темний лицар",
    year: 2008,
    genre: "Бойовик",
    rating: 9.0,
    description: "Бетмен протистоїть Джокеру в боротьбі за Готем"
  },
  {
    title: "Початок",
    year: 2010,
    genre: "Трилер",
    rating: 8.8,
    description: "Злодій, що краде секрети через сни людей"
  },
  {
    title: "Форест Гамп",
    year: 1994,
    genre: "Драма",
    rating: 8.8,
    description: "Життєва історія простої людини з великим серцем"
  },
  {
    title: "Матриця",
    year: 1999,
    genre: "Наукова фантастика",
    rating: 8.7,
    description: "Програміст відкриває справжню природу реальності"
  },
  {
    title: "Зелена миля",
    year: 1999,
    genre: "Драма",
    rating: 8.6,
    description: "Надприродна історія у в'язниці смертників"
  },
  {
    title: "Криміналь чтиво",
    year: 1994,
    genre: "Кримінал",
    rating: 8.9,
    description: "Переплетені історії кримінального світу Лос-Анджелеса"
  },
  {
    title: "Список Шиндлера",
    year: 1993,
    genre: "Історична драма",
    rating: 8.9,
    description: "Історія порятунку євреїв під час Голокосту"
  }
]

export function RandomMovie({ onBack }: RandomMovieProps) {
  const [movie, setMovie] = useState<Movie | null>(null)
  const [isAnimating, setIsAnimating] = useState(false)

  const generateMovie = () => {
    setIsAnimating(true)
    const randomMovie = movies[Math.floor(Math.random() * movies.length)]
    
    setTimeout(() => {
      setMovie(randomMovie)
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
          Генератор випадкових фільмів
        </h1>

        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 w-full shadow-2xl">
          {movie && (
            <div className={`bg-zinc-900 border-2 border-orange-500 rounded-2xl p-8 mb-6 transition-all duration-500 ${isAnimating ? 'scale-95 opacity-50' : 'scale-100 opacity-100'}`}>
              <h2 className="text-orange-500 mb-4">
                {movie.title}
              </h2>
              <div className="flex items-center gap-4 mb-4 text-orange-300">
                <span>{movie.year}</span>
                <span>•</span>
                <span>{movie.genre}</span>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-orange-400 text-orange-400" />
                  <span>{movie.rating}</span>
                </div>
              </div>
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
