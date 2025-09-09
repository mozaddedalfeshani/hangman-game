'use client'

import { useState, useEffect } from 'react'
import '../../../styles/games/memory-game/game.css'

interface Card {
  id: number
  emoji: string
  isFlipped: boolean
  isMatched: boolean
}

const emojis = ['🐱', '🐶', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼']

export default function MemoryGame() {
  const [cards, setCards] = useState<Card[]>([])
  const [flippedCards, setFlippedCards] = useState<number[]>([])
  const [moves, setMoves] = useState(0)
  const [gameWon, setGameWon] = useState(false)
  const [startTime, setStartTime] = useState<number | null>(null)
  const [endTime, setEndTime] = useState<number | null>(null)

  // Initialize game
  const initializeGame = () => {
    const gameEmojis = [...emojis, ...emojis] // Create pairs
    const shuffledEmojis = gameEmojis.sort(() => Math.random() - 0.5)
    
    const newCards: Card[] = shuffledEmojis.map((emoji, index) => ({
      id: index,
      emoji,
      isFlipped: false,
      isMatched: false
    }))

    setCards(newCards)
    setFlippedCards([])
    setMoves(0)
    setGameWon(false)
    setStartTime(Date.now())
    setEndTime(null)
  }

  // Initialize game on component mount
  useEffect(() => {
    initializeGame()
  }, [])

  // Handle card flip logic
  useEffect(() => {
    if (flippedCards.length === 2) {
      const [first, second] = flippedCards
      const firstCard = cards.find(card => card.id === first)
      const secondCard = cards.find(card => card.id === second)

      if (firstCard?.emoji === secondCard?.emoji) {
        // Match found
        setTimeout(() => {
          setCards(prevCards =>
            prevCards.map(card =>
              card.id === first || card.id === second
                ? { ...card, isMatched: true, isFlipped: false }
                : card
            )
          )
          setFlippedCards([])
        }, 1000)
      } else {
        // No match
        setTimeout(() => {
          setCards(prevCards =>
            prevCards.map(card =>
              card.id === first || card.id === second
                ? { ...card, isFlipped: false }
                : card
            )
          )
          setFlippedCards([])
        }, 1000)
      }
      setMoves(prev => prev + 1)
    }
  }, [flippedCards, cards])

  // Check for game win
  useEffect(() => {
    if (cards.length > 0 && cards.every(card => card.isMatched)) {
      setGameWon(true)
      setEndTime(Date.now())
    }
  }, [cards])

  const handleCardClick = (cardId: number) => {
    if (flippedCards.length === 2) return
    if (cards.find(card => card.id === cardId)?.isFlipped) return
    if (cards.find(card => card.id === cardId)?.isMatched) return

    setCards(prevCards =>
      prevCards.map(card =>
        card.id === cardId ? { ...card, isFlipped: true } : card
      )
    )

    setFlippedCards(prev => [...prev, cardId])
  }

  const getGameTime = () => {
    if (!startTime || !endTime) return 0
    return Math.floor((endTime - startTime) / 1000)
  }

  return (
    <div className="memory-game-container">
      <div className="game-header">
        <div className="game-stats">
          <div className="stat">
            <span className="stat-label">চাল:</span>
            <span className="stat-value">{moves}</span>
          </div>
          {gameWon && (
            <div className="stat">
              <span className="stat-label">সময়:</span>
              <span className="stat-value">{getGameTime()}s</span>
            </div>
          )}
        </div>

        {gameWon && (
          <div className="win-message">
            <h2>🎉 অভিনন্দন! আপনি জিতেছেন! 🎉</h2>
            <p>{moves} চালে {getGameTime()} সেকেন্ডে সম্পন্ন!</p>
          </div>
        )}
      </div>

      <div className="memory-cards-grid">
        {cards.map((card) => (
          <div
            key={card.id}
            className={`memory-card ${card.isFlipped || card.isMatched ? 'flipped' : ''} ${card.isMatched ? 'matched' : ''}`}
            onClick={() => handleCardClick(card.id)}
          >
            <div className="card-front">?</div>
            <div className="card-back">{card.emoji}</div>
          </div>
        ))}
      </div>

      <button className="new-game-button" onClick={initializeGame}>
        নতুন গেম
      </button>
    </div>
  )
}
