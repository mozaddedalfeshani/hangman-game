'use client'

import { useState, useEffect } from 'react'

interface Word {
  word: string
  hint: string
  category: string
  difficulty: 'easy' | 'medium' | 'hard'
}

interface GameStats {
  totalWords: number
  correctWords: number
  streak: number
  bestStreak: number
  level: 'easy' | 'medium' | 'hard'
}

const wordDatabase: Word[] = [
  // Easy words
  { word: 'APPLE', hint: 'A red or green fruit', category: 'Fruits', difficulty: 'easy' },
  { word: 'HOUSE', hint: 'A place where people live', category: 'Places', difficulty: 'easy' },
  { word: 'WATER', hint: 'Clear liquid we drink', category: 'Nature', difficulty: 'easy' },
  { word: 'HAPPY', hint: 'Feeling of joy', category: 'Emotions', difficulty: 'easy' },
  { word: 'BOOK', hint: 'Something you read', category: 'Objects', difficulty: 'easy' },
  { word: 'CAR', hint: 'Vehicle with four wheels', category: 'Transport', difficulty: 'easy' },
  { word: 'SUN', hint: 'Bright star in the sky', category: 'Nature', difficulty: 'easy' },
  { word: 'DOG', hint: 'Man\'s best friend', category: 'Animals', difficulty: 'easy' },
  
  // Medium words
  { word: 'COMPUTER', hint: 'Electronic device for processing data', category: 'Technology', difficulty: 'medium' },
  { word: 'ELEPHANT', hint: 'Large grey animal with trunk', category: 'Animals', difficulty: 'medium' },
  { word: 'BEAUTIFUL', hint: 'Very attractive or pleasing', category: 'Adjectives', difficulty: 'medium' },
  { word: 'MOUNTAIN', hint: 'Very high hill', category: 'Geography', difficulty: 'medium' },
  { word: 'KEYBOARD', hint: 'Input device with letters and numbers', category: 'Technology', difficulty: 'medium' },
  { word: 'RAINBOW', hint: 'Colorful arc in the sky after rain', category: 'Nature', difficulty: 'medium' },
  { word: 'HOSPITAL', hint: 'Place where sick people are treated', category: 'Places', difficulty: 'medium' },
  { word: 'BUTTERFLY', hint: 'Colorful flying insect', category: 'Animals', difficulty: 'medium' },
  
  // Hard words
  { word: 'PROGRAMMING', hint: 'Writing instructions for computers', category: 'Technology', difficulty: 'hard' },
  { word: 'ARCHITECTURE', hint: 'Art and science of building design', category: 'Profession', difficulty: 'hard' },
  { word: 'ENCYCLOPEDIA', hint: 'Reference book with information on many subjects', category: 'Education', difficulty: 'hard' },
  { word: 'PHOTOSYNTHESIS', hint: 'Process plants use to make food from sunlight', category: 'Science', difficulty: 'hard' },
  { word: 'SOPHISTICATED', hint: 'Complex and refined', category: 'Adjectives', difficulty: 'hard' },
  { word: 'CHAMPIONSHIP', hint: 'Competition to find the best', category: 'Sports', difficulty: 'hard' },
  { word: 'EXTRAORDINARY', hint: 'Very unusual or remarkable', category: 'Adjectives', difficulty: 'hard' },
  { word: 'INVESTIGATION', hint: 'Detailed examination to discover facts', category: 'Action', difficulty: 'hard' }
]

export default function WordBuilderGame() {
  const [currentWord, setCurrentWord] = useState<Word | null>(null)
  const [guessedLetters, setGuessedLetters] = useState<string[]>([])
  const [currentGuess, setCurrentGuess] = useState('')
  const [gameStats, setGameStats] = useState<GameStats>({
    totalWords: 0,
    correctWords: 0,
    streak: 0,
    bestStreak: 0,
    level: 'easy'
  })
  const [gameStatus, setGameStatus] = useState<'playing' | 'won' | 'lost' | 'menu'>('menu')
  const [showHint, setShowHint] = useState(false)
  const [feedback, setFeedback] = useState('')
  const [timeLeft, setTimeLeft] = useState(60)
  const [isGameActive, setIsGameActive] = useState(false)

  // Get words by difficulty
  const getWordsByDifficulty = (difficulty: 'easy' | 'medium' | 'hard') => {
    return wordDatabase.filter(word => word.difficulty === difficulty)
  }

  // Start new game
  const startGame = () => {
    const availableWords = getWordsByDifficulty(gameStats.level)
    const randomWord = availableWords[Math.floor(Math.random() * availableWords.length)]
    
    setCurrentWord(randomWord)
    setGuessedLetters([])
    setCurrentGuess('')
    setGameStatus('playing')
    setShowHint(false)
    setFeedback('')
    setTimeLeft(60)
    setIsGameActive(true)
  }

  // Submit letter guess
  const submitGuess = () => {
    if (!currentWord || currentGuess.length !== 1) return

    const letter = currentGuess.toUpperCase()
    if (guessedLetters.includes(letter)) {
      setFeedback('এই অক্ষর আগেই ব্যবহার করেছেন!')
      setCurrentGuess('')
      return
    }

    const newGuessedLetters = [...guessedLetters, letter]
    setGuessedLetters(newGuessedLetters)
    setCurrentGuess('')

    if (currentWord.word.includes(letter)) {
      setFeedback('🎉 সঠিক অক্ষর!')
      
      // Check if word is complete
      const isWordComplete = currentWord.word.split('').every(char => 
        newGuessedLetters.includes(char) || char === ' '
      )
      
      if (isWordComplete) {
        setGameStatus('won')
        setIsGameActive(false)
        const newStats = { ...gameStats }
        newStats.totalWords++
        newStats.correctWords++
        newStats.streak++
        if (newStats.streak > newStats.bestStreak) {
          newStats.bestStreak = newStats.streak
        }
        
        // Level up logic
        if (newStats.streak >= 3 && newStats.level === 'easy') {
          newStats.level = 'medium'
          setFeedback('🎊 Level Up! এখন Medium পর্যায়ে!')
        } else if (newStats.streak >= 5 && newStats.level === 'medium') {
          newStats.level = 'hard'
          setFeedback('🎊 Level Up! এখন Hard পর্যায়ে!')
        } else {
          setFeedback('🎉 অভিনন্দন! শব্দটি সম্পূর্ণ!')
        }
        
        setGameStats(newStats)
      }
    } else {
      setFeedback('❌ ভুল অক্ষর!')
    }

    setTimeout(() => setFeedback(''), 2000)
  }

  // Skip word
  const skipWord = () => {
    if (!currentWord) return
    
    setGameStatus('lost')
    setIsGameActive(false)
    const newStats = { ...gameStats }
    newStats.totalWords++
    newStats.streak = 0
    setGameStats(newStats)
    setFeedback(`সঠিক শব্দ: ${currentWord.word}`)
  }

  // Timer logic
  useEffect(() => {
    let timer: NodeJS.Timeout
    if (isGameActive && timeLeft > 0) {
      timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
    } else if (timeLeft === 0 && isGameActive) {
      skipWord()
    }
    return () => clearTimeout(timer)
  }, [isGameActive, timeLeft, skipWord])

  // Handle Enter key
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      submitGuess()
    }
  }

  // Display word with guessed letters
  const displayWord = () => {
    if (!currentWord) return ''
    return currentWord.word.split('').map(char => 
      guessedLetters.includes(char) ? char : '_'
    ).join(' ')
  }

  // Get accuracy
  const getAccuracy = () => {
    if (gameStats.totalWords === 0) return 0
    return Math.round((gameStats.correctWords / gameStats.totalWords) * 100)
  }

  const getLevelColor = (level: 'easy' | 'medium' | 'hard') => {
    switch (level) {
      case 'easy': return 'text-green-600 bg-green-100'
      case 'medium': return 'text-yellow-600 bg-yellow-100'
      case 'hard': return 'text-red-600 bg-red-100'
    }
  }

  const getLevelName = (level: 'easy' | 'medium' | 'hard') => {
    switch (level) {
      case 'easy': return 'সহজ'
      case 'medium': return 'মাধ্যম'
      case 'hard': return 'কঠিন'
    }
  }

  return (
    <div className="word-builder-container max-w-2xl mx-auto">
      {/* Game Header */}
      <div className="game-header mb-6">
        <h2 className="text-3xl font-bold text-center mb-4 text-gray-800">
          📝 Word Builder Game
        </h2>
        
        <div className="stats-grid grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
          <div className="stat-card">
            <div className="stat-label">Level</div>
            <div className={`stat-value px-3 py-1 rounded-full ${getLevelColor(gameStats.level)}`}>
              {getLevelName(gameStats.level)}
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Score</div>
            <div className="stat-value">{gameStats.correctWords}/{gameStats.totalWords}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Accuracy</div>
            <div className="stat-value">{getAccuracy()}%</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Streak</div>
            <div className="stat-value">{gameStats.streak} 🔥</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Time</div>
            <div className={`stat-value ${timeLeft <= 10 ? 'text-red-600' : ''}`}>
              {timeLeft}s
            </div>
          </div>
        </div>
      </div>

      {/* Game Content */}
      {gameStatus === 'menu' && (
        <div className="text-center">
          <div className="mb-6">
            <h3 className="text-xl font-semibold mb-4">ভোকাবুলারি বৃদ্ধি করুন!</h3>
            <div className="learning-info border-2 p-4 mb-4">
              <h4 className="font-semibold mb-2">🎯 শেখার লক্ষ্য:</h4>
              <ul className="text-left space-y-1">
                <li>• ইংরেজি শব্দভাণ্ডার বৃদ্ধি</li>
                <li>• বানান শুদ্ধতা উন্নয়ন</li>
                <li>• বিভিন্ন বিষয়ের শব্দ শেখা</li>
                <li>• দ্রুত চিন্তাভাবনার দক্ষতা</li>
              </ul>
            </div>
            
            {/* Sample Q&A Preview */}
            <div className="border-2 p-4 mb-4">
              <h4 className="font-semibold mb-3">📝 প্রশ্ন ও উত্তরের নমুনা:</h4>
              <div className="space-y-3 text-left">
                <div className="border p-3">
                  <div className="font-semibold">প্রশ্ন: Hint - "A red or green fruit"</div>
                  <div>শব্দ: A _ _ L E</div>
                  <div>উত্তর: APPLE</div>
                </div>
                <div className="border p-3">
                  <div className="font-semibold">প্রশ্ন: Hint - "A place where people live"</div>
                  <div>শব্দ: H _ _ S E</div>
                  <div>উত্তর: HOUSE</div>
                </div>
                <div className="border p-3">
                  <div className="font-semibold">প্রশ্ন: Hint - "Man's best friend"</div>
                  <div>শব্দ: D _ G</div>
                  <div>উত্তর: DOG</div>
                </div>
              </div>
            </div>
          </div>
          <button onClick={startGame} className="start-button">
            🚀 খেলা শুরু করুন
          </button>
        </div>
      )}

      {gameStatus === 'playing' && currentWord && (
        <div className="game-area">
          <div className="word-display mb-6 p-6 border-2">
            <div className="text-center mb-4">
              <div className="text-sm mb-4">
                Category: {currentWord.category} | Difficulty: {getLevelName(currentWord.difficulty)}
              </div>
              
              {/* Question Format */}
              <div className="mb-4 border-b-2 pb-4">
                <div className="text-lg font-semibold mb-2">📝 প্রশ্ন:</div>
                {showHint && (
                  <div className="border p-3 mb-3">
                    💡 Hint: {currentWord.hint}
                  </div>
                )}
                <div className="text-4xl font-mono font-bold tracking-wider">
                  {displayWord()}
                </div>
              </div>
              
              {/* Answer Section */}
              <div className="mb-4">
                <div className="text-lg font-semibold mb-2">✍️ আপনার উত্তর:</div>
                <div className="flex justify-center gap-4 mb-4">
                  <input
                    type="text"
                    value={currentGuess}
                    onChange={(e) => setCurrentGuess(e.target.value)}
                    onKeyPress={handleKeyPress}
                    maxLength={1}
                    className="answer-input"
                    placeholder="অক্ষর লিখুন..."
                    autoFocus
                  />
                  <button onClick={submitGuess} className="submit-button" disabled={!currentGuess}>
                    Guess
                  </button>
                </div>
                
                <div className="flex justify-center gap-2 mb-4">
                  <button 
                    onClick={() => setShowHint(!showHint)} 
                    className="hint-button"
                  >
                    {showHint ? 'Hide Hint' : '💡 Show Hint'}
                  </button>
                  <button onClick={skipWord} className="skip-button">
                    ⏭️ Skip
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Guessed Letters */}
          {guessedLetters.length > 0 && (
            <div className="guessed-letters mb-4 p-4 bg-gray-50 rounded-lg">
              <div className="text-sm text-gray-600 mb-2">ব্যবহৃত অক্ষর:</div>
              <div className="flex flex-wrap gap-2">
                {guessedLetters.map((letter, index) => (
                  <span 
                    key={index} 
                    className={`px-2 py-1 rounded text-sm font-bold ${
                      currentWord.word.includes(letter) 
                        ? 'bg-green-200 text-green-800' 
                        : 'bg-red-200 text-red-800'
                    }`}
                  >
                    {letter}
                  </span>
                ))}
              </div>
            </div>
          )}

          {feedback && (
            <div className={`feedback-message ${feedback.includes('সঠিক') || feedback.includes('অভিনন্দন') ? 'success' : 'error'}`}>
              {feedback}
            </div>
          )}
        </div>
      )}

      {(gameStatus === 'won' || gameStatus === 'lost') && (
        <div className="game-result text-center">
          <div className={`result-message ${gameStatus === 'won' ? 'success' : 'error'}`}>
            {gameStatus === 'won' ? '🎉 শব্দটি সম্পূর্ণ!' : '😔 সময় শেষ!'}
          </div>
          
          {currentWord && (
            <div className="word-info mb-4 p-4 bg-gray-50 rounded-lg">
              <div className="text-xl font-bold mb-2">{currentWord.word}</div>
              <div className="text-gray-600 mb-1">Category: {currentWord.category}</div>
              <div className="text-gray-600">Meaning: {currentWord.hint}</div>
            </div>
          )}
          
          <div className="flex justify-center gap-4">
            <button onClick={startGame} className="start-button">
              পরবর্তী শব্দ
            </button>
            <button onClick={() => setGameStatus('menu')} className="reset-button">
              Menu
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
