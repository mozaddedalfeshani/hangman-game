import Link from 'next/link'

const games = [
  {
    id: 'hangman',
    title: 'Hangman Game',
    description: 'Guess the word "bangladesh" letter by letter',
    emoji: '🎯',
    path: '/games/hangman'
  },
  {
    id: 'tic-tac-toe',
    title: 'Tic Tac Toe',
    description: 'Classic X and O game for two players',
    emoji: '⭕',
    path: '/games/tic-tac-toe'
  },
  {
    id: 'memory-game',
    title: 'Memory Game',
    description: 'Match pairs of cards to win',
    emoji: '🧠',
    path: '/games/memory-game'
  },
  {
    id: 'snake-game',
    title: 'Snake Game',
    description: 'Control the snake to eat food and grow',
    emoji: '🐍',
    path: '/games/snake-game'
  },
  {
    id: 'number-guessing',
    title: 'Number Guessing',
    description: 'Guess the secret number between 1-100',
    emoji: '🔢',
    path: '/games/number-guessing'
  }
]

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            🎮 Game Center
          </h1>
          <p className="text-xl text-gray-600">
            বিভিন্ন মজার গেম খেলুন এবং আনন্দ নিন!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {games.map((game) => (
            <Link 
              key={game.id}
              href={game.path}
              className="group"
            >
              <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transform hover:scale-105 transition-all duration-300 border-2 border-transparent hover:border-blue-200">
                <div className="text-center">
                  <div className="text-6xl mb-4 group-hover:animate-bounce">
                    {game.emoji}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">
                    {game.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {game.description}
                  </p>
                </div>
                
                <div className="mt-6">
                  <div className="bg-blue-500 text-white text-center py-2 px-4 rounded-lg font-semibold group-hover:bg-blue-600 transition-colors">
                    খেলুন →
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-500 text-sm">
            Made with ❤️ by Murad
          </p>
        </div>
      </div>
    </main>
  )
}