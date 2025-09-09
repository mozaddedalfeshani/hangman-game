'use client'

import { useState, useEffect, useCallback } from 'react'
import '../../../styles/games/snake-game/game.css'

interface Position {
  x: number
  y: number
}

type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT'

const BOARD_SIZE = 20
const INITIAL_SNAKE = [{ x: 10, y: 10 }]
const INITIAL_FOOD = { x: 5, y: 5 }

export default function SnakeGame() {
  const [snake, setSnake] = useState<Position[]>(INITIAL_SNAKE)
  const [food, setFood] = useState<Position>(INITIAL_FOOD)
  const [direction, setDirection] = useState<Direction>('RIGHT')
  const [gameStatus, setGameStatus] = useState<'playing' | 'paused' | 'gameOver'>('paused')
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(0)

  // Generate random food position
  const generateFood = useCallback((snakeBody: Position[]): Position => {
    let newFood: Position
    do {
      newFood = {
        x: Math.floor(Math.random() * BOARD_SIZE),
        y: Math.floor(Math.random() * BOARD_SIZE)
      }
    } while (snakeBody.some(segment => segment.x === newFood.x && segment.y === newFood.y))
    return newFood
  }, [])

  // Move snake
  const moveSnake = useCallback(() => {
    setSnake(currentSnake => {
      const newSnake = [...currentSnake]
      const head = { ...newSnake[0] }

      // Move head based on direction
      switch (direction) {
        case 'UP':
          head.y -= 1
          break
        case 'DOWN':
          head.y += 1
          break
        case 'LEFT':
          head.x -= 1
          break
        case 'RIGHT':
          head.x += 1
          break
      }

      // Check wall collision
      if (head.x < 0 || head.x >= BOARD_SIZE || head.y < 0 || head.y >= BOARD_SIZE) {
        setGameStatus('gameOver')
        return currentSnake
      }

      // Check self collision
      if (newSnake.some(segment => segment.x === head.x && segment.y === head.y)) {
        setGameStatus('gameOver')
        return currentSnake
      }

      newSnake.unshift(head)

      // Check food collision
      if (head.x === food.x && head.y === food.y) {
        setScore(prev => prev + 10)
        setFood(generateFood(newSnake))
      } else {
        newSnake.pop()
      }

      return newSnake
    })
  }, [direction, food, generateFood])

  // Game loop
  useEffect(() => {
    if (gameStatus === 'playing') {
      const gameInterval = setInterval(moveSnake, 150)
      return () => clearInterval(gameInterval)
    }
  }, [gameStatus, moveSnake])

  // Handle keyboard input
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (gameStatus !== 'playing') return

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          e.preventDefault()
          setDirection(current => current !== 'DOWN' ? 'UP' : current)
          break
        case 'ArrowDown':
        case 's':
        case 'S':
          e.preventDefault()
          setDirection(current => current !== 'UP' ? 'DOWN' : current)
          break
        case 'ArrowLeft':
        case 'a':
        case 'A':
          e.preventDefault()
          setDirection(current => current !== 'RIGHT' ? 'LEFT' : current)
          break
        case 'ArrowRight':
        case 'd':
        case 'D':
          e.preventDefault()
          setDirection(current => current !== 'LEFT' ? 'RIGHT' : current)
          break
        case ' ':
          e.preventDefault()
          setGameStatus('paused')
          break
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [gameStatus])

  // Update high score
  useEffect(() => {
    if (gameStatus === 'gameOver' && score > highScore) {
      setHighScore(score)
    }
  }, [gameStatus, score, highScore])

  const startGame = () => {
    setSnake(INITIAL_SNAKE)
    setFood(INITIAL_FOOD)
    setDirection('RIGHT')
    setScore(0)
    setGameStatus('playing')
  }

  const pauseGame = () => {
    setGameStatus(gameStatus === 'playing' ? 'paused' : 'playing')
  }

  const resetGame = () => {
    setSnake(INITIAL_SNAKE)
    setFood(INITIAL_FOOD)
    setDirection('RIGHT')
    setScore(0)
    setGameStatus('paused')
  }

  return (
    <div className="snake-game-container">
      <div className="game-header">
        <h2 className="game-title">🐍 Snake Game</h2>
        <div className="game-stats">
          <div className="stat">
            <span className="stat-label">Score:</span>
            <span className="stat-value">{score}</span>
          </div>
          <div className="stat">
            <span className="stat-label">High Score:</span>
            <span className="stat-value">{highScore}</span>
          </div>
        </div>
      </div>

      <div className="game-board">
        {Array.from({ length: BOARD_SIZE }, (_, row) =>
          Array.from({ length: BOARD_SIZE }, (_, col) => {
            const isSnake = snake.some(segment => segment.x === col && segment.y === row)
            const isSnakeHead = snake[0]?.x === col && snake[0]?.y === row
            const isFood = food.x === col && food.y === row

            return (
              <div
                key={`${row}-${col}`}
                className={`cell ${isSnake ? 'snake' : ''} ${isSnakeHead ? 'snake-head' : ''} ${isFood ? 'food' : ''}`}
              />
            )
          })
        )}
      </div>

      <div className="game-controls">
        {gameStatus === 'paused' && (
          <button className="control-button start" onClick={startGame}>
            {score === 0 ? 'Start Game' : 'Resume'}
          </button>
        )}
        
        {gameStatus === 'playing' && (
          <button className="control-button pause" onClick={pauseGame}>
            Pause
          </button>
        )}
        
        {gameStatus === 'gameOver' && (
          <div className="game-over">
            <h3>🎮 Game Over!</h3>
            <p>Final Score: {score}</p>
            <button className="control-button restart" onClick={startGame}>
              Play Again
            </button>
          </div>
        )}

        <button className="control-button reset" onClick={resetGame}>
          Reset
        </button>
      </div>

      <div className="instructions">
        <p><strong>Controls:</strong> Arrow keys or WASD to move, Space to pause</p>
        <p>Eat the red food to grow and increase your score!</p>
      </div>
    </div>
  )
}
