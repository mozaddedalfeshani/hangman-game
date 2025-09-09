import Link from 'next/link'
import HangmanGame from '@/components/games/HangmanGame'

export default function HangmanPage() {
  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <div className="border-2 p-8 max-w-md w-full">
        <div className="flex items-center justify-between mb-6">
          <Link 
            href="/"
            className="font-semibold"
          >
            ← Back to Learning Center
          </Link>
        </div>
        
        <h1 className="text-3xl font-bold text-center mb-8">
          Hangman Game
        </h1>
        
        <HangmanGame />
      </div>
    </main>
  )
}
