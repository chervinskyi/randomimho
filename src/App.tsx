import { useState } from 'react'
import { HomePage } from './components/HomePage'
import { RandomNumber } from './components/RandomNumber'
import { RandomMovie } from './components/RandomMovie'
import { RandomColor } from './components/RandomColor'
import { RandomQuote } from './components/RandomQuote'
import { RandomMeme } from './components/RandomMeme'
import { RandomMemeImage } from './components/RandomMemeImage'
import { Sidebar } from './components/Sidebar'
import { AuthForm } from './components/AuthForm'

type Page = 'home' | 'number' | 'movie' | 'color' | 'quote' | 'meme' | 'memeimage'

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home')
  const [username, setUsername] = useState<string | null>(null)
  const [showAuth, setShowAuth] = useState(false)

  const handleLogin = (name: string) => {
    setUsername(name)
  }

  const handleLogout = () => {
    setUsername(null)
    setCurrentPage('home')
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={setCurrentPage} />
      case 'number':
        return <RandomNumber onBack={() => setCurrentPage('home')} />
      case 'movie':
        return <RandomMovie onBack={() => setCurrentPage('home')} />
      case 'color':
        return <RandomColor onBack={() => setCurrentPage('home')} />
      case 'quote':
        return <RandomQuote onBack={() => setCurrentPage('home')} />
      case 'meme':
        return <RandomMeme onBack={() => setCurrentPage('home')} />
      case 'memeimage':
        return <RandomMemeImage onBack={() => setCurrentPage('home')} />
      default:
        return <HomePage onNavigate={setCurrentPage} />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-orange-950">
      <Sidebar 
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        username={username}
        onLogout={handleLogout}
        onOpenAuth={() => setShowAuth(true)}
      />
      
      <div className="ml-64">
        {renderPage()}
      </div>

      {showAuth && (
        <AuthForm 
          onClose={() => setShowAuth(false)}
          onLogin={handleLogin}
        />
      )}
    </div>
  )
}
