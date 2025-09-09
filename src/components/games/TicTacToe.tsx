'use client'

import { useState } from 'react'
import '../../../styles/games/tic-tac-toe/game.css'

type Player = 'X' | 'O' | null
type Board = Player[]

export default function TicTacToe() {
  const [board, setBoard] = useState<Board>(Array(9).fill(null))
  const [currentPlayer, setCurrentPlayer] = useState<'X' | 'O'>('X')
  const [winner, setWinner] = useState<Player | 'draw'>(null)

  const winningCombinations = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6] // diagonals
  ]

  const checkWinner = (newBoard: Board): Player | 'draw' => {
    for (const combo of winningCombinations) {
      const [a, b, c] = combo
      if (newBoard[a] && newBoard[a] === newBoard[b] && newBoard[a] === newBoard[c]) {
        return newBoard[a]
      }
    }
    
    if (newBoard.every(cell => cell !== null)) {
      return 'draw'
    }
    
    return null
  }

  const handleClick = (index: number) => {
    if (board[index] || winner) return

    const newBoard = [...board]
    newBoard[index] = currentPlayer
    setBoard(newBoard)

    const gameWinner = checkWinner(newBoard)
    if (gameWinner) {
      setWinner(gameWinner)
    } else {
      setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X')
    }
  }

  const resetGame = () => {
    setBoard(Array(9).fill(null))
    setCurrentPlayer('X')
    setWinner(null)
  }

  const renderCell = (index: number) => {
    return (
      <button
        key={index}
        className={`tic-tac-toe-cell ${board[index] ? 'filled' : ''}`}
        onClick={() => handleClick(index)}
        disabled={!!board[index] || !!winner}
      >
        {board[index]}
      </button>
    )
  }

  return (
    <div className="tic-tac-toe-container">
      <div className="game-status">
        {winner ? (
          winner === 'draw' ? (
            <h2 className="draw-message">🤝 ড্র! 🤝</h2>
          ) : (
            <h2 className="winner-message">🎉 {winner} জিতেছে! 🎉</h2>
          )
        ) : (
          <h2 className="current-player">
            খেলোয়াড়: <span className={`player-${currentPlayer.toLowerCase()}`}>{currentPlayer}</span>
          </h2>
        )}
      </div>

      <div className="tic-tac-toe-board">
        {board.map((_, index) => renderCell(index))}
      </div>

      {winner && (
        <button className="reset-button" onClick={resetGame}>
          আবার খেলুন
        </button>
      )}
    </div>
  )
}
