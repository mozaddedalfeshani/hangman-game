import Link from 'next/link'
import HangmanGame from '@/components/games/HangmanGame'

export default function HangmanPage() {
  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
        <div className="flex items-center justify-between mb-6">
          <Link 
            href="/"
            className="text-blue-500 hover:text-blue-700 font-semibold"
          >
            ← Back to Games
          </Link>
        </div>
        
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Hangman Game
        </h1>
        
        <HangmanGame />
      </div>
    </main>
  )
}
