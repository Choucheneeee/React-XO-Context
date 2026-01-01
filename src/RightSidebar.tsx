import React from 'react'
import { useGameContext } from './GameContext'

function RightSidebar() {
  const { player2 } = useGameContext()
  
  const getRank = (wins: number) => {
    if (wins >= 10) return '🏆 Legend'
    if (wins >= 5) return '⭐ Veteran'
    if (wins >= 3) return '⚔️ Warrior'
    if (wins >= 1) return '🎮 Player'
    return '🌱 Beginner'
  }

  return (
    <div style={{
      position: 'fixed',
      right: '0',
      top: '0',
      bottom: '0',
      width: '250px',
      backgroundColor: player2.color,
      color: getContrastColor(player2.color),
      padding: '25px',
      boxShadow: '-5px 0 15px rgba(0,0,0,0.2)',
      display: 'flex',
      flexDirection: 'column',
      overflowY: 'auto',
      transition: 'background-color 0.3s'
    }}>
      <div style={{ marginBottom: '30px' }}>
        <div style={{
          width: '80px',
          height: '80px',
          backgroundColor: getContrastColor(player2.color),
          color: player2.color,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '32px',
          fontWeight: 'bold',
          margin: '0 auto 15px auto'
        }}>
          {player2.name.charAt(0) || 'P2'}
        </div>
        <h2 style={{ 
          textAlign: 'center', 
          margin: '0',
          fontSize: '24px'
        }}>
          {player2.name || 'Player 2'}
        </h2>
        <p style={{ 
          textAlign: 'center', 
          opacity: 0.8,
          fontSize: '14px',
          marginTop: '5px'
        }}>
          {getRank(player2.wins)}
        </p>
      </div>

      <div style={{ 
        backgroundColor: getContrastColor(player2.color) + '20',
        borderRadius: '12px',
        padding: '20px',
        marginBottom: '20px',
        flexGrow: 1
      }}>
        <h3 style={{ 
          marginTop: '0', 
          marginBottom: '20px',
          fontSize: '18px',
          borderBottom: `2px solid ${getContrastColor(player2.color) + '40'}`,
          paddingBottom: '10px'
        }}>
          📊 Statistics
        </h3>
        
        <div style={{ marginBottom: '25px' }}>
          <div style={{ 
            fontSize: '36px', 
            fontWeight: 'bold', 
            textAlign: 'center',
            marginBottom: '10px'
          }}>
            {player2.wins}
          </div>
          <div style={{ 
            textAlign: 'center', 
            fontSize: '14px',
            opacity: 0.9
          }}>
            TOTAL WINS
          </div>
        </div>
        
        <div style={{ marginBottom: '25px' }}>
          <div style={{ 
            fontSize: '36px', 
            fontWeight: 'bold', 
            textAlign: 'center',
            marginBottom: '10px'
          }}>
            {player2.draws}
          </div>
          <div style={{ 
            textAlign: 'center', 
            fontSize: '14px',
            opacity: 0.9
          }}>
            TOTAL DRAWS
          </div>
        </div>
        
        <div style={{ marginBottom: '25px' }}>
          <div style={{ 
            fontSize: '36px', 
            fontWeight: 'bold', 
            textAlign: 'center',
            marginBottom: '10px'
          }}>
            {player2.losses}
          </div>
          <div style={{ 
            textAlign: 'center', 
            fontSize: '14px',
            opacity: 0.9
          }}>
            TOTAL LOSSES
          </div>
        </div>
        
        {player2.wins + player2.losses > 0 && (
          <div style={{ 
            textAlign: 'center',
            padding: '15px',
            backgroundColor: getContrastColor(player2.color) + '30',
            borderRadius: '8px'
          }}>
            <div style={{ fontSize: '14px', marginBottom: '5px' }}>
              Win Rate
            </div>
            <div style={{ 
              fontSize: '24px', 
              fontWeight: 'bold'
            }}>
              {((player2.wins / (player2.wins + player2.losses)) * 100).toFixed(1)}%
            </div>
          </div>
        )}
      </div>

      <div style={{ 
        backgroundColor: getContrastColor(player2.color) + '20',
        borderRadius: '12px',
        padding: '15px',
        fontSize: '13px',
        opacity: 0.9
      }}>
        <p style={{ margin: '0' }}>
          <strong>Playing as:</strong> O
        </p>
        <p style={{ margin: '5px 0 0 0' }}>
          <strong>Color:</strong> {player2.color}
        </p>
        <p style={{ margin: '5px 0 0 0' }}>
          <strong>Total Games:</strong> {player2.wins + player2.draws + player2.losses}
        </p>
      </div>
    </div>
  )
}

function getContrastColor(hexColor: string): string {
  const r = parseInt(hexColor.slice(1, 3), 16)
  const g = parseInt(hexColor.slice(3, 5), 16)
  const b = parseInt(hexColor.slice(5, 7), 16)
  const brightness = (r * 299 + g * 587 + b * 114) / 1000
  return brightness > 128 ? '#000000' : '#FFFFFF'
}

export default RightSidebar