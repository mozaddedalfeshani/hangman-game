import Link from 'next/link'
import NumberGuessing from '@/components/games/NumberGuessing'

export default function NumberGuessingPage() {
  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-lg w-full">
        <div className="flex items-center justify-between mb-6">
          <Link 
            href="/"
            className="text-blue-500 hover:text-blue-700 font-semibold"
          >
            ← Back to Games
          </Link>
        </div>
        
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Number Guessing
        </h1>
        
        <NumberGuessing />
      </div>
    </main>
  )
}
