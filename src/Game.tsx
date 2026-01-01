import React, { useState, useEffect } from 'react'
import { useGameContext } from './GameContext'

type CellValue = 'X' | 'O' | null

function Game() {
  const { 
    gameState, 
    setGameState, 
    player1, 
    player2, 
    gameBoard, 
    setGameBoard,
    setPlayer1,
    setPlayer2
  } = useGameContext()

  const [winningLine, setWinningLine] = useState<number[] | null>(null)

  const checkWinner = (board: CellValue[]): {winner: 'X' | 'O' |'draw' | null, line: number[]} => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
      [0, 4, 8], [2, 4, 6] // diagonals
    ]

    for (const line of lines) {
      const [a, b, c] = line
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return { winner: board[a], line }
      }
    }

    // Check for draw
    if (!board.includes(null)) {
      return { winner: 'draw', line: [] }
    }

    return { winner: null, line: [] }
  }

  const handleCellClick = (index: number) => {
    if (gameState.currentView !== 'playing') return
    if (gameBoard.cells[index]) return
    if (winningLine) return

    const currentSymbol = gameState.currentPlayerTurn === 'player1' ? 'X' : 'O'
    const newCells = [...gameBoard.cells]
    newCells[index] = currentSymbol

    setGameBoard({ ...gameBoard, cells: newCells })

    const { winner, line } = checkWinner(newCells)

    if (winner) {
      setWinningLine(line)
      if (winner === 'X' || winner === 'O') {
        const winnerPlayer = winner === 'X' ? player1 : player2
        const loserPlayer = winner === 'X' ? player2 : player1
        
        setPlayer1(prev => winner === 'X' ? {...prev, wins: prev.wins + 1} : {...prev, losses: prev.losses + 1})
        setPlayer2(prev => winner === 'O' ? {...prev, wins: prev.wins + 1} : {...prev, losses: prev.losses + 1})
        
        setTimeout(() => {
          alert(`${winnerPlayer.name} wins! 🎉`)
          setGameState({
            ...gameState,
            currentView: 'finished'
          })
        }, 300)
      } else if (winner === 'draw') {
        setPlayer1(prev => ({...prev, draws: prev.draws + 1}))
        setPlayer2(prev => ({...prev, draws: prev.draws + 1}))
        
        setTimeout(() => {
          alert("It's a draw! 🤝")
          setGameState({
            ...gameState,
            currentView: 'finished'
          })
        }, 300)
      }
    } else {
      // Switch turn
      const nextPlayer = gameState.currentPlayerTurn === 'player1' ? 'player2' : 'player1'
      setGameState({
        ...gameState,
        currentPlayerTurn: nextPlayer
      })
    }
  }

  const resetGame = () => {
    setGameBoard({ cells: Array(9).fill(null) })
    setWinningLine(null)
    setGameState({
      currentView: 'playing',
      currentPlayerTurn: 'player1'
    })
  }

  const resetToSetup = () => {
    setGameBoard({ cells: Array(9).fill(null) })
    setWinningLine(null)
    setGameState({
      currentView: 'setup',
      currentPlayerTurn: 'player1'
    })
  }

  const getCellStyle = (index: number) => {
    const baseStyle = {
      width: '80px',
      height: '80px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '36px',
      fontWeight: 'bold',
      border: '2px solid #333',
      cursor: gameBoard.cells[index] || winningLine ? 'default' : 'pointer',
      transition: 'all 0.2s'
    }

    if (winningLine?.includes(index)) {
      return {
        ...baseStyle,
        backgroundColor: gameBoard.cells[index] === 'X' ? player1.color + '80' : player2.color + '80',
        transform: 'scale(1.05)',
        borderColor: '#ff0000',
        borderWidth: '3px'
      }
    }

    return {
      ...baseStyle,
      backgroundColor: gameBoard.cells[index] ? 
        (gameBoard.cells[index] === 'X' ? player1.color + '30' : player2.color + '30') : 
        '#f0f0f0',
      ':hover': gameBoard.cells[index] || winningLine ? {} : {
        backgroundColor: '#e0e0e0'
      }
    }
  }

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '30px',
      maxWidth: '600px',
      margin: '0 auto'
    }}>
      <div style={{ 
        marginBottom: '20px',
        padding: '15px 30px',
        backgroundColor: '#f8f9fa',
        borderRadius: '15px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        textAlign: 'center'
      }}>
        <h2 style={{ margin: '0 0 10px 0', color: '#333' }}>
          {gameState.currentView === 'finished' ? 'Game Over' : 'XO Game'}
        </h2>
        
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
          <div style={{ 
            padding: '10px 20px',
            backgroundColor: player1.color + '30',
            borderRadius: '10px',
            fontWeight: 'bold',
            border: gameState.currentPlayerTurn === 'player1' ? `3px solid ${player1.color}` : 'none'
          }}>
            {player1.name}'s Turn (X)
          </div>
          
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>vs</div>
          
          <div style={{ 
            padding: '10px 20px',
            backgroundColor: player2.color + '30',
            borderRadius: '10px',
            fontWeight: 'bold',
            border: gameState.currentPlayerTurn === 'player2' ? `3px solid ${player2.color}` : 'none'
          }}>
            {player2.name}'s Turn (O)
          </div>
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '10px',
        marginBottom: '30px',
        backgroundColor: '#fff',
        padding: '20px',
        borderRadius: '15px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
      }}>
        {gameBoard.cells.map((cell, index) => (
          <div
            key={index}
            onClick={() => handleCellClick(index)}
            style={getCellStyle(index) as any}
          >
            {cell === 'X' && (
              <span style={{ color: player1.color }}>X</span>
            )}
            {cell === 'O' && (
              <span style={{ color: player2.color }}>O</span>
            )}
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '15px' }}>
        <button
          onClick={resetGame}
          style={{
            padding: '12px 24px',
            backgroundColor: '#4CAF50',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: 'bold',
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)'
            e.currentTarget.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = 'none'
          }}
        >
          🔄 New Game
        </button>
        
        <button
          onClick={resetToSetup}
          style={{
            padding: '12px 24px',
            backgroundColor: '#2196F3',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: 'bold',
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)'
            e.currentTarget.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = 'none'
          }}
        >
          👥 Change Players
        </button>
      </div>
    </div>
  )
}

export default Game