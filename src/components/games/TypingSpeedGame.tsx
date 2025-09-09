'use client'

import { useState, useEffect, useRef } from 'react'

interface TypingStats {
  wpm: number
  accuracy: number
  totalWords: number
  correctWords: number
  incorrectWords: number
  totalCharacters: number
  correctCharacters: number
  timeElapsed: number
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert'
}

const textSamples = {
  beginner: [
    "The quick brown fox jumps over the lazy dog. This is a simple sentence to practice typing.",
    "I love to eat apples and oranges. They are very sweet and healthy fruits for everyone.",
    "The sun is shining bright today. Birds are singing in the trees outside my window.",
    "Learning to type fast is a very useful skill in our modern digital world.",
    "Practice makes perfect. Keep typing every day to improve your speed and accuracy."
  ],
  intermediate: [
    "Technology has revolutionized the way we communicate and work in the twenty-first century. Social media platforms connect people across the globe instantly.",
    "Climate change is one of the most pressing issues facing humanity today. We must take immediate action to protect our planet for future generations.",
    "Artificial intelligence and machine learning are transforming industries and creating new opportunities for innovation and economic growth worldwide.",
    "Education is the foundation of personal growth and societal development. It empowers individuals to think critically and solve complex problems effectively.",
    "The importance of maintaining a healthy work-life balance cannot be overstated in our increasingly connected and fast-paced modern society."
  ],
  advanced: [
    "Quantum computing represents a paradigm shift in computational capabilities, potentially solving problems that are intractable for classical computers through quantum superposition and entanglement phenomena.",
    "The philosophical implications of consciousness and artificial intelligence continue to perplex researchers, raising fundamental questions about the nature of mind, cognition, and what it truly means to be sentient.",
    "Cryptocurrency and blockchain technology have disrupted traditional financial systems, introducing decentralized mechanisms for value transfer while simultaneously challenging regulatory frameworks worldwide.",
    "Biotechnology advances in genetic engineering, particularly CRISPR-Cas9 gene editing, offer unprecedented opportunities for treating hereditary diseases while raising complex ethical considerations about human enhancement.",
    "The intersection of neuroscience and technology through brain-computer interfaces promises revolutionary applications in medicine, communication, and human augmentation, though significant technical hurdles remain."
  ],
  expert: [
    "Epistemological considerations regarding the acquisition of knowledge through empirical observation versus rational deduction have fundamentally influenced the development of scientific methodology and philosophical discourse throughout intellectual history.",
    "The thermodynamic irreversibility of complex systems, as described by the second law of thermodynamics, establishes entropy as a fundamental arrow of time while simultaneously constraining the efficiency of energy conversion processes in both natural and artificial systems.",
    "Phenomenological approaches to understanding consciousness, as articulated by philosophers like Edmund Husserl and Maurice Merleau-Ponty, emphasize the primacy of lived experience and intentionality in constituting meaningful relationships between subjects and objects.",
    "The mathematical formalism of quantum field theory, incorporating principles of special relativity and quantum mechanics, provides the theoretical framework for understanding fundamental particle interactions through gauge symmetries and spontaneous symmetry breaking mechanisms.",
    "Postmodern literary criticism challenges traditional notions of authorial intent and textual meaning, embracing plurality of interpretation while deconstructing hierarchical power structures embedded within canonical literary works and cultural narratives."
  ]
}

export default function TypingSpeedGame() {
  const [currentText, setCurrentText] = useState('')
  const [userInput, setUserInput] = useState('')
  const [isGameActive, setIsGameActive] = useState(false)
  const [gameStarted, setGameStarted] = useState(false)
  const [startTime, setStartTime] = useState<number | null>(null)
  const [endTime, setEndTime] = useState<number | null>(null)
  const [stats, setStats] = useState<TypingStats>({
    wpm: 0,
    accuracy: 0,
    totalWords: 0,
    correctWords: 0,
    incorrectWords: 0,
    totalCharacters: 0,
    correctCharacters: 0,
    timeElapsed: 0,
    level: 'beginner'
  })
  const [currentLevel, setCurrentLevel] = useState<'beginner' | 'intermediate' | 'advanced' | 'expert'>('beginner')
  const [timeLeft, setTimeLeft] = useState(60)
  const [gameMode, setGameMode] = useState<'timed' | 'text'>('timed')
  const inputRef = useRef<HTMLTextAreaElement>(null)

  // Get random text for current level
  const getRandomText = (level: 'beginner' | 'intermediate' | 'advanced' | 'expert') => {
    const texts = textSamples[level]
    return texts[Math.floor(Math.random() * texts.length)]
  }

  // Start new game
  const startGame = () => {
    const newText = getRandomText(currentLevel)
    setCurrentText(newText)
    setUserInput('')
    setIsGameActive(true)
    setGameStarted(true)
    setStartTime(Date.now())
    setEndTime(null)
    setTimeLeft(60)
    
    // Focus on input
    setTimeout(() => {
      if (inputRef.current) {
        inputRef.current.focus()
      }
    }, 100)
  }

  // End game
  const endGame = () => {
    setIsGameActive(false)
    setEndTime(Date.now())
    calculateStats()
  }

  // Calculate typing statistics
  const calculateStats = () => {
    if (!startTime) return

    const timeElapsed = endTime ? (endTime - startTime) / 1000 : (Date.now() - startTime) / 1000
    const words = userInput.trim().split(/\s+/).filter(word => word.length > 0)
    const totalCharacters = userInput.length
    
    // Calculate correct characters
    let correctCharacters = 0
    for (let i = 0; i < Math.min(userInput.length, currentText.length); i++) {
      if (userInput[i] === currentText[i]) {
        correctCharacters++
      }
    }

    // Calculate WPM (Words Per Minute)
    const wpm = Math.round((correctCharacters / 5) / (timeElapsed / 60))
    
    // Calculate accuracy
    const accuracy = totalCharacters > 0 ? Math.round((correctCharacters / totalCharacters) * 100) : 0

    // Determine level based on WPM
    let level: 'beginner' | 'intermediate' | 'advanced' | 'expert' = 'beginner'
    if (wpm >= 80) level = 'expert'
    else if (wpm >= 60) level = 'advanced'
    else if (wpm >= 40) level = 'intermediate'

    const newStats: TypingStats = {
      wpm,
      accuracy,
      totalWords: words.length,
      correctWords: words.filter((word, index) => {
        const textWords = currentText.split(/\s+/)
        return textWords[index] === word
      }).length,
      incorrectWords: 0,
      totalCharacters,
      correctCharacters,
      timeElapsed: Math.round(timeElapsed),
      level
    }

    setStats(newStats)
  }

  // Handle input change
  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (!isGameActive) return

    const value = e.target.value
    setUserInput(value)

    // Check if text is completed
    if (gameMode === 'text' && value.length >= currentText.length) {
      endGame()
    }
  }

  // Timer logic for timed mode
  useEffect(() => {
    let timer: NodeJS.Timeout
    if (isGameActive && gameMode === 'timed' && timeLeft > 0) {
      timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1)
      }, 1000)
    } else if (timeLeft === 0 && isGameActive) {
      endGame()
    }
    return () => clearTimeout(timer)
  }, [isGameActive, timeLeft, gameMode, endGame])

  // Real-time stats calculation
  useEffect(() => {
    if (isGameActive && startTime) {
      const interval = setInterval(calculateStats, 1000)
      return () => clearInterval(interval)
    }
  }, [isGameActive, startTime, userInput, currentText, calculateStats])

  // Get character status for display
  const getCharacterStatus = (index: number) => {
    if (index >= userInput.length) return 'pending'
    return userInput[index] === currentText[index] ? 'correct' : 'incorrect'
  }

  // Reset game
  const resetGame = () => {
    setCurrentText('')
    setUserInput('')
    setIsGameActive(false)
    setGameStarted(false)
    setStartTime(null)
    setEndTime(null)
    setTimeLeft(60)
    setStats({
      wpm: 0,
      accuracy: 0,
      totalWords: 0,
      correctWords: 0,
      incorrectWords: 0,
      totalCharacters: 0,
      correctCharacters: 0,
      timeElapsed: 0,
      level: 'beginner'
    })
  }

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'beginner': return 'text-green-600 bg-green-100'
      case 'intermediate': return 'text-yellow-600 bg-yellow-100'
      case 'advanced': return 'text-orange-600 bg-orange-100'
      case 'expert': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getLevelName = (level: string) => {
    switch (level) {
      case 'beginner': return 'শুরুর'
      case 'intermediate': return 'মাধ্যম'
      case 'advanced': return 'উন্নত'
      case 'expert': return 'দক্ষ'
      default: return 'শুরুর'
    }
  }

  return (
    <div className="typing-speed-container max-w-4xl mx-auto">
      {/* Game Header */}
      <div className="game-header mb-6">
        <h2 className="text-3xl font-bold text-center mb-4 text-gray-800">
          ⌨️ Typing Speed Master
        </h2>
        
        {/* Game Controls */}
        {!gameStarted && (
          <div className="controls mb-6">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-center mb-4">
              <div className="flex gap-2">
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="timed"
                    checked={gameMode === 'timed'}
                    onChange={(e) => setGameMode(e.target.value as 'timed')}
                    className="mr-2"
                  />
                  60 Second Test
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="text"
                    checked={gameMode === 'text'}
                    onChange={(e) => setGameMode(e.target.value as 'text')}
                    className="mr-2"
                  />
                  Complete Text
                </label>
              </div>
              
              <select
                value={currentLevel}
                onChange={(e) => setCurrentLevel(e.target.value as 'beginner' | 'intermediate' | 'advanced' | 'expert')}
                className="px-3 py-2 border rounded-lg"
              >
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
                <option value="expert">Expert</option>
              </select>
            </div>
            
            <div className="learning-info bg-purple-50 p-4 rounded-lg mb-4">
              <h4 className="font-semibold mb-2">🎯 শেখার লক্ষ্য:</h4>
              <ul className="text-left space-y-1 text-sm">
                <li>• টাইপিং স্পিড বৃদ্ধি (WPM)</li>
                <li>• নির্ভুলতা উন্নয়ন</li>
                <li>• কীবোর্ড দক্ষতা</li>
                <li>• পেশাগত দক্ষতা বিকাশ</li>
              </ul>
            </div>
            
            <button onClick={startGame} className="start-button">
              🚀 টাইপিং শুরু করুন
            </button>
          </div>
        )}

        {/* Live Stats */}
        {gameStarted && (
          <div className="stats-grid grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
            <div className="stat-card">
              <div className="stat-label">WPM</div>
              <div className="stat-value text-blue-600">{stats.wpm}</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Accuracy</div>
              <div className="stat-value text-green-600">{stats.accuracy}%</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Time</div>
              <div className={`stat-value ${timeLeft <= 10 ? 'text-red-600' : 'text-gray-700'}`}>
                {gameMode === 'timed' ? `${timeLeft}s` : `${stats.timeElapsed}s`}
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Characters</div>
              <div className="stat-value text-purple-600">{stats.correctCharacters}/{stats.totalCharacters}</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Level</div>
              <div className={`stat-value px-2 py-1 rounded ${getLevelColor(stats.level)}`}>
                {getLevelName(stats.level)}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Text Display */}
      {gameStarted && (
        <div className="text-display mb-6 p-6 bg-white rounded-xl shadow-lg border-2 border-gray-200">
          <div className="text-lg leading-relaxed font-mono">
            {currentText.split('').map((char, index) => (
              <span
                key={index}
                className={`
                  ${getCharacterStatus(index) === 'correct' ? 'bg-green-200 text-green-800' : ''}
                  ${getCharacterStatus(index) === 'incorrect' ? 'bg-red-200 text-red-800' : ''}
                  ${getCharacterStatus(index) === 'pending' ? 'text-gray-600' : ''}
                  ${index === userInput.length ? 'border-l-2 border-blue-500 animate-pulse' : ''}
                `}
              >
                {char}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Input Area */}
      {isGameActive && (
        <div className="input-area mb-6">
          <textarea
            ref={inputRef}
            value={userInput}
            onChange={handleInputChange}
            className="w-full p-4 border-2 border-gray-300 rounded-lg font-mono text-lg resize-none focus:border-blue-500 focus:outline-none"
            rows={4}
            placeholder="এখানে টাইপ করুন..."
            disabled={!isGameActive}
          />
          
          <div className="flex justify-center gap-4 mt-4">
            <button onClick={endGame} className="skip-button">
              ⏹️ Stop
            </button>
            <button onClick={resetGame} className="reset-button">
              🔄 Reset
            </button>
          </div>
        </div>
      )}

      {/* Results */}
      {!isGameActive && gameStarted && (
        <div className="results bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-xl shadow-lg">
          <h3 className="text-2xl font-bold text-center mb-4 text-gray-800">
            🎉 টাইপিং টেস্ট সম্পূর্ণ!
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="result-card">
              <h4 className="font-semibold mb-3 text-blue-800">📊 পারফরমেন্স</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Words Per Minute:</span>
                  <span className="font-bold text-blue-600">{stats.wpm} WPM</span>
                </div>
                <div className="flex justify-between">
                  <span>Accuracy:</span>
                  <span className="font-bold text-green-600">{stats.accuracy}%</span>
                </div>
                <div className="flex justify-between">
                  <span>Time Taken:</span>
                  <span className="font-bold">{stats.timeElapsed}s</span>
                </div>
                <div className="flex justify-between">
                  <span>Level Achieved:</span>
                  <span className={`font-bold px-2 py-1 rounded ${getLevelColor(stats.level)}`}>
                    {getLevelName(stats.level)}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="result-card">
              <h4 className="font-semibold mb-3 text-purple-800">🎯 উন্নতির পরামর্শ</h4>
              <div className="space-y-2 text-sm">
                {stats.wpm < 20 && (
                  <p>• নিয়মিত অনুশীলন করুন। প্রথমে নির্ভুলতার উপর ফোকাস করুন।</p>
                )}
                {stats.wpm >= 20 && stats.wpm < 40 && (
                  <p>• ভাল অগ্রগতি! এখন স্পিড বাড়ানোর দিকে মনোযোগ দিন।</p>
                )}
                {stats.wpm >= 40 && stats.wpm < 60 && (
                  <p>• চমৎকার! আরো কঠিন টেক্সট দিয়ে অনুশীলন করুন।</p>
                )}
                {stats.wpm >= 60 && (
                  <p>• অসাধারণ দক্ষতা! পেশাগত মানের টাইপিং স্পিড।</p>
                )}
                {stats.accuracy < 90 && (
                  <p>• নির্ভুলতা বাড়ানোর জন্য ধীরে ধীরে টাইপ করুন।</p>
                )}
              </div>
            </div>
          </div>
          
          <div className="flex justify-center gap-4">
            <button onClick={startGame} className="start-button">
              🔄 আবার চেষ্টা করুন
            </button>
            <button onClick={resetGame} className="reset-button">
              🏠 Menu
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
