'use client'

import { useState, useEffect } from 'react'

const TARGET_WORD = 'bangladesh'
const MAX_WRONG_GUESSES = 6

export default function HangmanGame() {
  const [guessedLetters, setGuessedLetters] = useState<string[]>([])
  const [currentGuess, setCurrentGuess] = useState('')
  const [wrongGuesses, setWrongGuesses] = useState(0)
  const [gameStatus, setGameStatus] = useState<'playing' | 'won' | 'lost'>('playing')

  // Check if the game is won or lost
  useEffect(() => {
    const wordLetters = TARGET_WORD.split('')
    const isWordComplete = wordLetters.every(letter => guessedLetters.includes(letter))
    
    if (isWordComplete) {
      setGameStatus('won')
    } else if (wrongGuesses >= MAX_WRONG_GUESSES) {
      setGameStatus('lost')
    }
  }, [guessedLetters, wrongGuesses])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (currentGuess.length !== 1 || gameStatus !== 'playing') {
      return
    }

    const letter = currentGuess.toLowerCase()
    
    if (guessedLetters.includes(letter)) {
      setCurrentGuess('')
      return
    }

    setGuessedLetters([...guessedLetters, letter])

    if (TARGET_WORD.includes(letter)) {
      // Correct guess - no hangman part added
    } else {
      // Wrong guess - add hangman part
      setWrongGuesses(wrongGuesses + 1)
    }

    setCurrentGuess('')
  }

  const resetGame = () => {
    setGuessedLetters([])
    setCurrentGuess('')
    setWrongGuesses(0)
    setGameStatus('playing')
  }

  const displayWord = () => {
    return TARGET_WORD
      .split('')
      .map(letter => (guessedLetters.includes(letter) ? letter : '_'))
      .join(' ')
  }

  return (
    <div className="text-center">
      {/* Hangman Drawing */}
      <div className="mb-8">
        <HangmanDrawing wrongGuesses={wrongGuesses} />
      </div>

      {/* Word Display */}
      <div className="mb-6">
        <p className="text-2xl font-mono font-bold tracking-wider text-gray-800">
          {displayWord()}
        </p>
      </div>

      {/* Input Form */}
      {gameStatus === 'playing' && (
        <form onSubmit={handleSubmit} className="mb-6">
          <div className="flex gap-2 justify-center">
            <input
              type="text"
              value={currentGuess}
              onChange={(e) => setCurrentGuess(e.target.value)}
              maxLength={1}
              className="w-12 h-12 text-center text-xl font-bold border-2 border-gray-300 rounded focus:border-blue-500 focus:outline-none"
              placeholder="?"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Guess
            </button>
          </div>
        </form>
      )}

      {/* Game Status */}
      {gameStatus === 'won' && (
        <div className="mb-6">
          <p className="text-2xl font-bold text-green-600 mb-4">
            🎉 আপনি জিতেছেন! 🎉
          </p>
          <button
            onClick={resetGame}
            className="px-6 py-2 bg-green-500 text-white rounded hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            আবার খেলুন
          </button>
        </div>
      )}

      {gameStatus === 'lost' && (
        <div className="mb-6">
          <p className="text-2xl font-bold text-red-600 mb-2">
            😵 গেম শেষ! 😵
          </p>
          <p className="text-lg text-gray-700 mb-4">
            সঠিক শব্দ: <span className="font-bold">{TARGET_WORD}</span>
          </p>
          <button
            onClick={resetGame}
            className="px-6 py-2 bg-red-500 text-white rounded hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500"
          >
            আবার খেলুন
          </button>
        </div>
      )}

      {/* Guessed Letters */}
      {guessedLetters.length > 0 && (
        <div className="mt-6">
          <p className="text-sm text-gray-600 mb-2">ব্যবহৃত অক্ষর:</p>
          <p className="text-lg font-mono">
            {guessedLetters.join(', ')}
          </p>
        </div>
      )}
    </div>
  )
}

// Hangman Drawing Component
function HangmanDrawing({ wrongGuesses }: { wrongGuesses: number }) {
  return (
    <div className="relative w-64 h-80 mx-auto bg-sky-100 rounded-lg p-4 border-2 border-gray-300">
      {/* Gallows Base */}
      <div className="absolute bottom-4 left-8 w-32 h-3 bg-amber-800 rounded-sm shadow-md"></div>
      
      {/* Vertical Pole */}
      <div className="absolute bottom-7 left-12 w-3 h-56 bg-amber-800 rounded-sm shadow-md"></div>
      
      {/* Top Horizontal Beam */}
      <div className="absolute top-4 left-12 w-24 h-3 bg-amber-800 rounded-sm shadow-md"></div>
      
      {/* Noose Support */}
      <div className="absolute top-7 left-32 w-2 h-10 bg-amber-700 rounded-sm"></div>

      {/* Head */}
      {wrongGuesses >= 1 && (
        <div className="absolute top-16 left-28 w-10 h-10 border-4 border-gray-900 rounded-full bg-pink-100 shadow-lg">
          {/* Face */}
          <div className="absolute top-2 left-2 w-1 h-1 bg-gray-900 rounded-full"></div>
          <div className="absolute top-2 right-2 w-1 h-1 bg-gray-900 rounded-full"></div>
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-2 h-1 border-b-2 border-gray-900 rounded-full"></div>
        </div>
      )}

      {/* Body */}
      {wrongGuesses >= 2 && (
        <div className="absolute top-24 left-32 w-2 h-20 bg-gray-900 rounded-sm shadow-md"></div>
      )}

      {/* Left Arm */}
      {wrongGuesses >= 3 && (
        <div className="absolute top-28 left-24 w-10 h-2 bg-gray-900 rounded-sm shadow-md transform -rotate-12 origin-right"></div>
      )}

      {/* Right Arm */}
      {wrongGuesses >= 4 && (
        <div className="absolute top-28 left-34 w-10 h-2 bg-gray-900 rounded-sm shadow-md transform rotate-12 origin-left"></div>
      )}

      {/* Left Leg */}
      {wrongGuesses >= 5 && (
        <div className="absolute top-40 left-24 w-10 h-2 bg-gray-900 rounded-sm shadow-md transform rotate-12 origin-right"></div>
      )}

      {/* Right Leg - Game Over */}
      {wrongGuesses >= 6 && (
        <div className="absolute top-40 left-34 w-10 h-2 bg-gray-900 rounded-sm shadow-md transform -rotate-12 origin-left"></div>
      )}

      {/* Death X Eyes when game over */}
      {wrongGuesses >= 6 && (
        <>
          <div className="absolute top-18 left-29 w-2 h-2 text-red-600 font-bold text-lg">×</div>
          <div className="absolute top-18 left-35 w-2 h-2 text-red-600 font-bold text-lg">×</div>
        </>
      )}

      {/* Gallows Support Beam */}
      <div className="absolute top-16 left-12 w-2 h-8 bg-amber-700 rounded-sm transform rotate-45 origin-bottom"></div>
    </div>
  )
}
