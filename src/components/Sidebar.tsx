import { Dices, Film, Palette, Quote, Laugh, Image, Home, User, LogOut } from 'lucide-react'

type Page = 'home' | 'number' | 'movie' | 'color' | 'quote' | 'meme' | 'memeimage'

interface SidebarProps {
  currentPage: Page
  onNavigate: (page: Page) => void
  username: string | null
  onLogout: () => void
  onOpenAuth: () => void
}

export function Sidebar({ currentPage, onNavigate, username, onLogout, onOpenAuth }: SidebarProps) {
  const menuItems = [
    { id: 'home' as Page, title: 'Головна', icon: Home },
    { id: 'number' as Page, title: 'Числа', icon: Dices },
    { id: 'movie' as Page, title: 'Фільми', icon: Film },
    { id: 'color' as Page, title: 'Кольори', icon: Palette },
    { id: 'quote' as Page, title: 'Цитати', icon: Quote },
    { id: 'meme' as Page, title: 'Меми', icon: Laugh },
    { id: 'memeimage' as Page, title: 'Мем-фото', icon: Image },
  ]

  return (
    <div className="fixed left-0 top-0 h-full w-64 bg-zinc-900/95 backdrop-blur-lg border-r-2 border-orange-500/30 p-6 flex flex-col z-40">
      <div className="mb-8">
        <h2 className="text-orange-500 mb-2">
          Random Generator
        </h2>
        {username ? (
          <div className="flex items-center gap-2 text-white/80">
            <User className="w-4 h-4" />
            <span className="truncate">{username}</span>
          </div>
        ) : (
          <button
            onClick={onOpenAuth}
            className="text-orange-400 hover:text-orange-300 transition-colors flex items-center gap-2"
          >
            <User className="w-4 h-4" />
            Увійти
          </button>
        )}
      </div>

      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = currentPage === item.id
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                isActive
                  ? 'bg-orange-500 text-black'
                  : 'text-white/80 hover:bg-orange-500/20 hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.title}</span>
            </button>
          )
        })}
      </nav>

      {username && (
        <button
          onClick={onLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/80 hover:bg-red-500/20 hover:text-red-400 transition-all mt-4"
        >
          <LogOut className="w-5 h-5" />
          <span>Вийти</span>
        </button>
      )}
    </div>
  )
}
