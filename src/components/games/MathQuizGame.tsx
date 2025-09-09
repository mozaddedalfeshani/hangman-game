'use client'

import { useState, useEffect } from 'react'

type Difficulty = 'easy' | 'medium' | 'hard'
type Operation = '+' | '-' | '*' | '/'

interface Question {
  num1: number
  num2: number
  operation: Operation
  answer: number
  userAnswer?: number
  isCorrect?: boolean
}

interface GameStats {
  totalQuestions: number
  correctAnswers: number
  streak: number
  bestStreak: number
  level: Difficulty
}

export default function MathQuizGame() {
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null)
  const [userAnswer, setUserAnswer] = useState('')
  const [gameStats, setGameStats] = useState<GameStats>({
    totalQuestions: 0,
    correctAnswers: 0,
    streak: 0,
    bestStreak: 0,
    level: 'easy'
  })
  const [feedback, setFeedback] = useState('')
  const [isGameActive, setIsGameActive] = useState(false)
  const [questionHistory, setQuestionHistory] = useState<Question[]>([])
  const [timeLeft, setTimeLeft] = useState(30)
  const [showLevelUp, setShowLevelUp] = useState(false)

  // Generate question based on difficulty
  const generateQuestion = (difficulty: Difficulty): Question => {
    let num1: number, num2: number, operation: Operation, answer: number

    switch (difficulty) {
      case 'easy':
        num1 = Math.floor(Math.random() * 10) + 1
        num2 = Math.floor(Math.random() * 10) + 1
        operation = Math.random() > 0.5 ? '+' : '-'
        if (operation === '-' && num1 < num2) [num1, num2] = [num2, num1]
        break
      
      case 'medium':
        num1 = Math.floor(Math.random() * 50) + 1
        num2 = Math.floor(Math.random() * 20) + 1
        const operations: Operation[] = ['+', '-', '*']
        operation = operations[Math.floor(Math.random() * operations.length)]
        if (operation === '-' && num1 < num2) [num1, num2] = [num2, num1]
        if (operation === '*') {
          num1 = Math.floor(Math.random() * 12) + 1
          num2 = Math.floor(Math.random() * 12) + 1
        }
        break
      
      case 'hard':
        num1 = Math.floor(Math.random() * 100) + 1
        num2 = Math.floor(Math.random() * 50) + 1
        const allOperations: Operation[] = ['+', '-', '*', '/']
        operation = allOperations[Math.floor(Math.random() * allOperations.length)]
        if (operation === '-' && num1 < num2) [num1, num2] = [num2, num1]
        if (operation === '*') {
          num1 = Math.floor(Math.random() * 20) + 1
          num2 = Math.floor(Math.random() * 15) + 1
        }
        if (operation === '/') {
          num2 = Math.floor(Math.random() * 10) + 1
          num1 = num2 * (Math.floor(Math.random() * 20) + 1)
        }
        break
    }

    switch (operation) {
      case '+':
        answer = num1 + num2
        break
      case '-':
        answer = num1 - num2
        break
      case '*':
        answer = num1 * num2
        break
      case '/':
        answer = num1 / num2
        break
    }

    return { num1, num2, operation, answer }
  }

  // Start new game
  const startGame = () => {
    setIsGameActive(true)
    setTimeLeft(30)
    setCurrentQuestion(generateQuestion(gameStats.level))
    setUserAnswer('')
    setFeedback('')
  }

  // Submit answer
  const submitAnswer = () => {
    if (!currentQuestion || userAnswer === '') return

    const numAnswer = parseFloat(userAnswer)
    const isCorrect = Math.abs(numAnswer - currentQuestion.answer) < 0.01

    const updatedQuestion = {
      ...currentQuestion,
      userAnswer: numAnswer,
      isCorrect
    }

    setQuestionHistory(prev => [...prev, updatedQuestion])

    const newStats = { ...gameStats }
    newStats.totalQuestions++

    if (isCorrect) {
      newStats.correctAnswers++
      newStats.streak++
      if (newStats.streak > newStats.bestStreak) {
        newStats.bestStreak = newStats.streak
      }
      setFeedback('🎉 সঠিক! চমৎকার!')

      // Level up logic
      if (newStats.streak >= 5 && newStats.level === 'easy') {
        newStats.level = 'medium'
        setShowLevelUp(true)
        setTimeout(() => setShowLevelUp(false), 3000)
      } else if (newStats.streak >= 8 && newStats.level === 'medium') {
        newStats.level = 'hard'
        setShowLevelUp(true)
        setTimeout(() => setShowLevelUp(false), 3000)
      }
    } else {
      newStats.streak = 0
      setFeedback(`❌ ভুল! সঠিক উত্তর: ${currentQuestion.answer}`)
    }

    setGameStats(newStats)
    setUserAnswer('')
    
    // Generate next question after a short delay
    setTimeout(() => {
      setCurrentQuestion(generateQuestion(newStats.level))
      setFeedback('')
    }, 2000)
  }

  // Timer logic
  useEffect(() => {
    let timer: NodeJS.Timeout
    if (isGameActive && timeLeft > 0) {
      timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
    } else if (timeLeft === 0) {
      setIsGameActive(false)
      setFeedback('⏰ সময় শেষ!')
    }
    return () => clearTimeout(timer)
  }, [isGameActive, timeLeft])

  // Handle Enter key
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      submitAnswer()
    }
  }

  const resetGame = () => {
    setGameStats({
      totalQuestions: 0,
      correctAnswers: 0,
      streak: 0,
      bestStreak: gameStats.bestStreak,
      level: 'easy'
    })
    setQuestionHistory([])
    setIsGameActive(false)
    setCurrentQuestion(null)
    setUserAnswer('')
    setFeedback('')
    setTimeLeft(30)
  }

  const getAccuracy = () => {
    if (gameStats.totalQuestions === 0) return 0
    return Math.round((gameStats.correctAnswers / gameStats.totalQuestions) * 100)
  }

  const getLevelColor = (level: Difficulty) => {
    switch (level) {
      case 'easy': return 'text-green-600 bg-green-100'
      case 'medium': return 'text-yellow-600 bg-yellow-100'
      case 'hard': return 'text-red-600 bg-red-100'
    }
  }

  const getLevelName = (level: Difficulty) => {
    switch (level) {
      case 'easy': return 'সহজ'
      case 'medium': return 'মাধ্যম'
      case 'hard': return 'কঠিন'
    }
  }

  return (
    <div className="math-quiz-container max-w-2xl mx-auto">
      {/* Level Up Notification */}
      {showLevelUp && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-bounce">
          🎊 Level Up! এখন {getLevelName(gameStats.level)} পর্যায়ে! 🎊
        </div>
      )}

      {/* Game Header */}
      <div className="game-header mb-6">
        <h2 className="text-3xl font-bold text-center mb-4 text-gray-800">
          🔢 Math Quiz Game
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
            <div className="stat-value">{gameStats.correctAnswers}/{gameStats.totalQuestions}</div>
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
      {!isGameActive && !currentQuestion ? (
        <div className="text-center">
          <div className="mb-6">
            <h3 className="text-xl font-semibold mb-4">গণিত শিখুন মজার সাথে!</h3>
            <div className="learning-info border-2 p-4 mb-4">
              <h4 className="font-semibold mb-2">🎯 শেখার লক্ষ্য:</h4>
              <ul className="text-left space-y-1">
                <li>• সহজ থেকে কঠিন গণিত সমাধান</li>
                <li>• দ্রুত গণনার দক্ষতা বৃদ্ধি</li>
                <li>• ধারাবাহিক অনুশীলনের মাধ্যমে উন্নতি</li>
                <li>• বিভিন্ন level unlock করুন</li>
              </ul>
            </div>
            
            {/* Sample Q&A Preview */}
            <div className="border-2 p-4 mb-4">
              <h4 className="font-semibold mb-3">📝 প্রশ্ন ও উত্তরের নমুনা:</h4>
              <div className="space-y-3 text-left">
                <div className="border p-3">
                  <div className="font-semibold">প্রশ্ন: ৫ + ৩ = ?</div>
                  <div>উত্তর: ৮</div>
                </div>
                <div className="border p-3">
                  <div className="font-semibold">প্রশ্ন: ১২ × ৪ = ?</div>
                  <div>উত্তর: ৪৮</div>
                </div>
                <div className="border p-3">
                  <div className="font-semibold">প্রশ্ন: ১০০ ÷ ৫ = ?</div>
                  <div>উত্তর: ২০</div>
                </div>
              </div>
            </div>
          </div>
          <button onClick={startGame} className="start-button">
            🚀 গেম শুরু করুন
          </button>
          {gameStats.totalQuestions > 0 && (
            <button onClick={resetGame} className="reset-button ml-4">
              🔄 Reset
            </button>
          )}
        </div>
      ) : currentQuestion && isGameActive ? (
        <div className="question-section text-center">
          <div className="question-display mb-6 p-6 border-2">
            {/* Question Format */}
            <div className="mb-4">
              <div className="text-lg font-semibold mb-2">📝 প্রশ্ন:</div>
              <div className="text-4xl font-bold mb-4">
                {currentQuestion.num1} {currentQuestion.operation} {currentQuestion.num2} = ?
              </div>
            </div>
            
            {/* Answer Section */}
            <div className="mb-4">
              <div className="text-lg font-semibold mb-2">✍️ আপনার উত্তর:</div>
              <input
                type="number"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                onKeyPress={handleKeyPress}
                className="answer-input"
                placeholder="উত্তর লিখুন..."
                autoFocus
                disabled={!!feedback}
              />
              
              <button 
                onClick={submitAnswer} 
                className="submit-button ml-4"
                disabled={!userAnswer || !!feedback}
              >
                Submit
              </button>
            </div>

            {/* Show correct answer when feedback is given */}
            {feedback && (
              <div className="border-t-2 pt-4 mt-4">
                <div className="text-lg font-semibold mb-2">✅ সঠিক উত্তর:</div>
                <div className="text-3xl font-bold">
                  {currentQuestion.num1} {currentQuestion.operation} {currentQuestion.num2} = {currentQuestion.answer}
                </div>
              </div>
            )}
          </div>

          {feedback && (
            <div className={`feedback-message ${feedback.includes('সঠিক') ? 'success' : 'error'}`}>
              {feedback}
            </div>
          )}
        </div>
      ) : (
        <div className="game-over text-center">
          <h3 className="text-2xl font-bold mb-4">⏰ সময় শেষ!</h3>
          <div className="results bg-gray-50 p-6 rounded-lg mb-4">
            <p className="text-lg mb-2">আপনার পারফরমেন্স:</p>
            <p>সঠিক উত্তর: {gameStats.correctAnswers}/{gameStats.totalQuestions}</p>
            <p>সর্বোচ্চ streak: {gameStats.bestStreak}</p>
            <p>Accuracy: {getAccuracy()}%</p>
          </div>
          <button onClick={startGame} className="start-button mr-4">
            আবার খেলুন
          </button>
          <button onClick={resetGame} className="reset-button">
            Reset
          </button>
        </div>
      )}

      {/* Recent Questions */}
      {questionHistory.length > 0 && (
        <div className="history-section mt-8">
          <h3 className="text-lg font-semibold mb-4">সাম্প্রতিক প্রশ্নসমূহ:</h3>
          <div className="history-grid grid gap-2 max-h-40 overflow-y-auto">
            {questionHistory.slice(-5).reverse().map((q, index) => (
              <div key={index} className={`history-item ${q.isCorrect ? 'correct' : 'incorrect'}`}>
                <span>{q.num1} {q.operation} {q.num2} = {q.answer}</span>
                <span className="user-answer">
                  আপনার উত্তর: {q.userAnswer} {q.isCorrect ? '✓' : '✗'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
