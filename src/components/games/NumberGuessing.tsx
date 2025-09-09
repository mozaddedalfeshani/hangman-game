'use client'

import { useState, useEffect } from 'react'
import '../../../styles/games/number-guessing/game.css'

export default function NumberGuessing() {
  const [targetNumber, setTargetNumber] = useState<number>(0)
  const [guess, setGuess] = useState<string>('')
  const [attempts, setAttempts] = useState<number>(0)
  const [gameStatus, setGameStatus] = useState<'playing' | 'won' | 'lost'>('playing')
  const [feedback, setFeedback] = useState<string>('')
  const [guessHistory, setGuessHistory] = useState<Array<{guess: number, feedback: string}>>([])
  const maxAttempts = 7

  // Initialize game
  const initializeGame = () => {
    setTargetNumber(Math.floor(Math.random() * 100) + 1)
    setGuess('')
    setAttempts(0)
    setGameStatus('playing')
    setFeedback('1 থেকে 100 এর মধ্যে একটি সংখ্যা অনুমান করুন!')
    setGuessHistory([])
  }

  useEffect(() => {
    initializeGame()
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const guessNumber = parseInt(guess)
    if (isNaN(guessNumber) || guessNumber < 1 || guessNumber > 100) {
      setFeedback('অনুগ্রহ করে 1 থেকে 100 এর মধ্যে একটি সংখ্যা লিখুন!')
      return
    }

    const newAttempts = attempts + 1
    setAttempts(newAttempts)

    let newFeedback = ''
    if (guessNumber === targetNumber) {
      setGameStatus('won')
      newFeedback = `🎉 অভিনন্দন! আপনি ${newAttempts} চেষ্টায় সঠিক উত্তর দিয়েছেন!`
    } else if (newAttempts >= maxAttempts) {
      setGameStatus('lost')
      newFeedback = `😞 গেম শেষ! সঠিক সংখ্যা ছিল ${targetNumber}`
    } else {
      const difference = Math.abs(guessNumber - targetNumber)
      if (difference <= 5) {
        newFeedback = guessNumber > targetNumber ? '🔥 খুব কাছে! আরো ছোট সংখ্যা চেষ্টা করুন' : '🔥 খুব কাছে! আরো বড় সংখ্যা চেষ্টা করুন'
      } else if (difference <= 15) {
        newFeedback = guessNumber > targetNumber ? '🎯 কাছে! আরো ছোট সংখ্যা চেষ্টা করুন' : '🎯 কাছে! আরো বড় সংখ্যা চেষ্টা করুন'
      } else {
        newFeedback = guessNumber > targetNumber ? '❄️ অনেক বড়! আরো ছোট সংখ্যা চেষ্টা করুন' : '❄️ অনেক ছোট! আরো বড় সংখ্যা চেষ্টা করুন'
      }
    }

    setFeedback(newFeedback)
    setGuessHistory(prev => [...prev, { guess: guessNumber, feedback: newFeedback }])
    setGuess('')
  }

  const getRemainingAttempts = () => maxAttempts - attempts

  return (
    <div className="number-guessing-container">
      <div className="game-header">
        <h2 className="game-title">🔢 সংখ্যা অনুমান গেম</h2>
        <p className="game-description">
          আমি 1 থেকে 100 এর মধ্যে একটি সংখ্যা ভাবছি। আপনি কি অনুমান করতে পারবেন?
        </p>
      </div>

      <div className="game-stats">
        <div className="stat-item">
          <span className="stat-label">চেষ্টা:</span>
          <span className="stat-value">{attempts}/{maxAttempts}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">বাকি:</span>
          <span className={`stat-value ${getRemainingAttempts() <= 2 ? 'danger' : ''}`}>
            {getRemainingAttempts()}
          </span>
        </div>
      </div>

      <div className={`feedback-message ${gameStatus}`}>
        {feedback}
      </div>

      {gameStatus === 'playing' && (
        <form onSubmit={handleSubmit} className="guess-form">
          <input
            type="number"
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            min="1"
            max="100"
            placeholder="আপনার অনুমান..."
            className="guess-input"
            autoFocus
          />
          <button type="submit" className="guess-button">
            অনুমান করুন
          </button>
        </form>
      )}

      {gameStatus !== 'playing' && (
        <button className="new-game-button" onClick={initializeGame}>
          নতুন গেম শুরু করুন
        </button>
      )}

      {guessHistory.length > 0 && (
        <div className="guess-history">
          <h3>আপনার চেষ্টার ইতিহাস:</h3>
          <div className="history-list">
            {guessHistory.map((entry, index) => (
              <div key={index} className="history-item">
                <span className="history-guess">{entry.guess}</span>
                <span className="history-feedback">{entry.feedback}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
