import React from 'react'
import { useGameContext } from './GameContext'

export default function TestContext() {
  const { gameState, player1, player2 } = useGameContext()
  
  return (
    <div style={{
      border: '3px solid green',
      padding: '20px',
      margin: '20px',
      background: '#f0f0f0'
    }}>
      <h3>🎮 Context Test - Working! 🎮</h3>
      <p><strong>Game State:</strong> {gameState.currentView}</p>
      <p><strong>Player 1:</strong> {player1.name || 'No name'} ({player1.color})</p>
      <p><strong>Player 2:</strong> {player2.name || 'No name'} ({player2.color})</p>
      
      <button onClick={() => console.log('Context:', { gameState, player1, player2 })}>
        Log Context to Console
      </button>
    </div>
  )
}