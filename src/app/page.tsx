import HangmanGame from '@/components/HangmanGame'

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Hangman Game
        </h1>
        <HangmanGame />
      </div>
    </main>
  )
}