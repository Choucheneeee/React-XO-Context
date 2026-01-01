import React from 'react'
import { useGameContext } from './GameContext'

function GameStat() {
  const { player1, player2, gameState } = useGameContext()

  const getGameStatus = () => {
    switch (gameState.currentView) {
      case 'setup': return '⚙️ Setup Phase'
      case 'playing': return '🎮 Game in Progress'
      case 'finished': return '🏁 Game Finished'
      default: return '❓ Unknown'
    }
  }

  const totalGames = player1.wins + player1.draws + player1.losses

  return (
    <div style={{
      position: 'fixed',
      bottom: '20px',
      left: '50%',
      transform: 'translateX(-50%)',
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      padding: '15px 25px',
      borderRadius: '50px',
      boxShadow: '0 5px 25px rgba(0,0,0,0.15)',
      display: 'flex',
      alignItems: 'center',
      gap: '30px',
      zIndex: 1000,
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.3)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{
          width: '12px',
          height: '12px',
          backgroundColor: player1.color,
          borderRadius: '50%'
        }} />
        <span style={{ fontWeight: 'bold' }}>{player1.name || 'Player 1'}</span>
        <span style={{ 
          fontSize: '12px', 
          backgroundColor: '#f0f0f0',
          padding: '2px 8px',
          borderRadius: '10px'
        }}>
          {player1.wins} W
        </span>
      </div>

      <div style={{ 
        fontSize: '14px',
        color: '#666',
        fontWeight: 'bold'
      }}>
        {getGameStatus()}
        {gameState.currentView === 'playing' && (
          <div style={{ 
            fontSize: '12px',
            color: '#999',
            textAlign: 'center',
            marginTop: '2px'
          }}>
            {gameState.currentPlayerTurn === 'player1' ? `${player1.name}'s turn` : `${player2.name}'s turn`}
          </div>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <span style={{ 
          fontSize: '12px', 
          backgroundColor: '#f0f0f0',
          padding: '2px 8px',
          borderRadius: '10px'
        }}>
          {player2.wins} W
        </span>
        <span style={{ fontWeight: 'bold' }}>{player2.name || 'Player 2'}</span>
        <div style={{
          width: '12px',
          height: '12px',
          backgroundColor: player2.color,
          borderRadius: '50%'
        }} />
      </div>

      {totalGames > 0 && (
        <div style={{
          fontSize: '12px',
          color: '#999',
          backgroundColor: '#f8f9fa',
          padding: '5px 10px',
          borderRadius: '15px',
          border: '1px solid #e9ecef'
        }}>
          {totalGames} game{totalGames !== 1 ? 's' : ''} played
        </div>
      )}
    </div>
  )
}

export default GameStat