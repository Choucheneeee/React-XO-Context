import React from 'react'
import PlayerForm from './PlayerForm'
import { useGameContext } from './GameContext'

function PlayerSetup() { 
  const { player1, setPlayer1, player2, setPlayer2, gameState, setGameState } = useGameContext()
  
  const handleStartGame = () => {
    if (player1.name.trim() && player2.name.trim()) {
      setGameState({
        ...gameState,
        currentView: 'playing'
      })
    }
  }

  const canStartGame = player1.name.trim() !== '' && player2.name.trim() !== ''

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      padding: '20px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '40px',
        borderRadius: '20px',
        boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
        textAlign: 'center'
      }}>
        <h1 style={{ marginBottom: '30px', color: '#333' }}>🎮 XO Game Setup</h1>
        <p style={{ marginBottom: '30px', color: '#666' }}>
          Enter names and choose colors for both players
        </p>
        
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '30px',
          marginBottom: '30px'
        }}>
          <PlayerForm 
            playerNumber={1}
            currentName={player1.name}
            currentColor={player1.color}
            onNameChange={(name) => setPlayer1({...player1, name})}
            onColorChange={(color) => setPlayer1({...player1, color})}
          />
          
          <PlayerForm 
            playerNumber={2}
            currentName={player2.name}
            currentColor={player2.color}
            onNameChange={(name) => setPlayer2({...player2, name})}
            onColorChange={(color) => setPlayer2({...player2, color})}
          />
        </div>
        
        <button 
          onClick={handleStartGame}
          disabled={!canStartGame}
          style={{
            padding: '15px 40px',
            fontSize: '18px',
            backgroundColor: canStartGame ? '#4CAF50' : '#cccccc',
            color: 'white',
            border: 'none',
            borderRadius: '50px',
            cursor: canStartGame ? 'pointer' : 'not-allowed',
            transition: 'all 0.3s',
            fontWeight: 'bold',
            boxShadow: canStartGame ? '0 5px 15px rgba(76, 175, 80, 0.4)' : 'none'
          }}
          onMouseEnter={(e) => {
            if (canStartGame) {
              e.currentTarget.style.transform = 'translateY(-2px)'
              e.currentTarget.style.boxShadow = '0 8px 20px rgba(76, 175, 80, 0.6)'
            }
          }}
          onMouseLeave={(e) => {
            if (canStartGame) {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 5px 15px rgba(76, 175, 80, 0.4)'
            }
          }}
        >
          {canStartGame ? '🎯 START GAME!' : 'Enter both player names'}
        </button>
        
        {canStartGame && (
          <p style={{ marginTop: '15px', color: '#4CAF50', fontSize: '14px' }}>
            Ready to play! Player 1 ({player1.name}) will be X, Player 2 ({player2.name}) will be O
          </p>
        )}
      </div>
    </div>
  )
}

export default PlayerSetup