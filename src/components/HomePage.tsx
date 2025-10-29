import { Dices, Film, Palette, Quote, Laugh, Image, TrendingUp } from 'lucide-react'

type Page = 'home' | 'number' | 'movie' | 'color' | 'quote' | 'meme' | 'memeimage'

interface HomePageProps {
  onNavigate: (page: Page) => void
}

const topMemes = [
  {
    setup: "Програміст заходить в бар",
    punchline: "Замовляє 1 пиво, 0 пив, 999999 пив, -1 пиво..."
  },
  {
    setup: "Коли код працює, а ти не знаєш чому:",
    punchline: "Не чіпай, не виправляй, просто закоміть! 🙏"
  },
  {
    setup: "Є 10 типів людей у світі:",
    punchline: "Ті, хто розуміє бінарну систему, і ті, хто не розуміє"
  }
]

const topMovies = [
  {
    title: "Темний лицар",
    year: 2008,
    rating: 9.0
  },
  {
    title: "Початок",
    year: 2010,
    rating: 8.8
  },
  {
    title: "Інтерстеллар",
    year: 2014,
    rating: 8.6
  }
]

const topMemeImages = [
  {
    url: "https://images.unsplash.com/photo-1543852786-1cf6624b9987?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    caption: "Я в понеділок вранці 🐱"
  },
  {
    url: "https://images.unsplash.com/photo-1587813368604-e793305db704?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    caption: "Коли код запрацював з першого разу 🤯"
  },
  {
    url: "https://images.unsplash.com/photo-1651777518402-c83815a9ed86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    caption: "Коли забув зберегти файл 🐶"
  }
]

export function HomePage({ onNavigate }: HomePageProps) {
  const categories = [
    {
      id: 'number' as Page,
      title: 'Рандомне число',
      description: 'Генеруйте випадкові числа',
      icon: Dices,
      color: 'from-orange-600 to-orange-500'
    },
    {
      id: 'movie' as Page,
      title: 'Рандомний фільм',
      description: 'Отримайте випадковий фільм',
      icon: Film,
      color: 'from-zinc-800 to-orange-700'
    },
    {
      id: 'color' as Page,
      title: 'Рандомний колір',
      description: 'Генеруйте випадкові кольори',
      icon: Palette,
      color: 'from-orange-500 to-amber-500'
    },
    {
      id: 'quote' as Page,
      title: 'Рандомна цитата',
      description: 'Отримайте мотивуючу цитату',
      icon: Quote,
      color: 'from-zinc-900 to-orange-600'
    },
    {
      id: 'meme' as Page,
      title: 'Рандомний мем',
      description: 'Отримайте веселий мем',
      icon: Laugh,
      color: 'from-orange-600 to-amber-600'
    },
    {
      id: 'memeimage' as Page,
      title: 'Мем-картинка',
      description: 'Випадкова картинка-мем',
      icon: Image,
      color: 'from-zinc-800 to-orange-800'
    }
  ]

  return (
    <div className="min-h-screen p-8 overflow-y-auto">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-white text-center mb-4">
          Генератор випадкових даних
        </h1>
        <p className="text-white/90 text-center mb-12 max-w-2xl mx-auto">
          Виберіть категорію для генерації випадкових даних
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <button
                key={category.id}
                onClick={() => onNavigate(category.id)}
                className={`bg-gradient-to-br ${category.color} p-8 rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-300 text-left group`}
              >
                <div className="flex items-start gap-4">
                  <div className="bg-white/20 p-4 rounded-xl group-hover:bg-white/30 transition-colors">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-white mb-2">
                      {category.title}
                    </h2>
                    <p className="text-white/80">
                      {category.description}
                    </p>
                  </div>
                </div>
              </button>
            )
          })}
        </div>

        {/* Популярний контент */}
        <div className="space-y-12">
          {/* Топ Меми */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp className="w-6 h-6 text-orange-500" />
              <h2 className="text-white">
                Популярні меми
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {topMemes.map((meme, index) => (
                <div
                  key={index}
                  className="bg-zinc-900 border-2 border-orange-500/30 hover:border-orange-500 rounded-2xl p-6 transition-all hover:scale-105 cursor-pointer"
                  onClick={() => onNavigate('meme')}
                >
                  <div className="flex justify-center mb-4">
                    <Laugh className="w-12 h-12 text-orange-500" />
                  </div>
                  <p className="text-orange-400 mb-3 text-center">
                    {meme.setup}
                  </p>
                  <div className="border-t border-orange-500/30 my-3"></div>
                  <p className="text-gray-300 text-center text-sm">
                    {meme.punchline}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Топ Фільми */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp className="w-6 h-6 text-orange-500" />
              <h2 className="text-white">
                Найкращі фільми
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {topMovies.map((movie, index) => (
                <div
                  key={index}
                  className="bg-zinc-900 border-2 border-orange-500/30 hover:border-orange-500 rounded-2xl p-6 transition-all hover:scale-105 cursor-pointer"
                  onClick={() => onNavigate('movie')}
                >
                  <div className="flex items-start justify-between mb-4">
                    <Film className="w-10 h-10 text-orange-500" />
                    <div className="bg-orange-500 text-black px-3 py-1 rounded-lg">
                      ⭐ {movie.rating}
                    </div>
                  </div>
                  <h3 className="text-orange-400 mb-2">
                    {movie.title}
                  </h3>
                  <p className="text-gray-400">
                    {movie.year}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Топ Мем-картинки */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp className="w-6 h-6 text-orange-500" />
              <h2 className="text-white">
                Популярні мем-картинки
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {topMemeImages.map((memeImg, index) => (
                <div
                  key={index}
                  className="bg-zinc-900 border-2 border-orange-500/30 hover:border-orange-500 rounded-2xl overflow-hidden transition-all hover:scale-105 cursor-pointer"
                  onClick={() => onNavigate('memeimage')}
                >
                  <img
                    src={memeImg.url}
                    alt={memeImg.caption}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <p className="text-orange-400 text-center">
                      {memeImg.caption}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
