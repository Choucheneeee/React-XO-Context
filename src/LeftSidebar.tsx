import React from 'react'
import { useGameContext } from './GameContext'

function LeftSidebar() {
  const { player1 } = useGameContext()
  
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
      left: '0',
      top: '0',
      bottom: '0',
      width: '250px',
      backgroundColor: player1.color,
      color: getContrastColor(player1.color),
      padding: '25px',
      boxShadow: '5px 0 15px rgba(0,0,0,0.2)',
      display: 'flex',
      flexDirection: 'column',
      overflowY: 'auto',
      transition: 'background-color 0.3s'
    }}>
      <div style={{ marginBottom: '30px' }}>
        <div style={{
          width: '80px',
          height: '80px',
          backgroundColor: getContrastColor(player1.color),
          color: player1.color,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '32px',
          fontWeight: 'bold',
          margin: '0 auto 15px auto'
        }}>
          {player1.name.charAt(0) || 'P1'}
        </div>
        <h2 style={{ 
          textAlign: 'center', 
          margin: '0',
          fontSize: '24px'
        }}>
          {player1.name || 'Player 1'}
        </h2>
        <p style={{ 
          textAlign: 'center', 
          opacity: 0.8,
          fontSize: '14px',
          marginTop: '5px'
        }}>
          {getRank(player1.wins)}
        </p>
      </div>

      <div style={{ 
        backgroundColor: getContrastColor(player1.color) + '20',
        borderRadius: '12px',
        padding: '20px',
        marginBottom: '20px',
        flexGrow: 1
      }}>
        <h3 style={{ 
          marginTop: '0', 
          marginBottom: '20px',
          fontSize: '18px',
          borderBottom: `2px solid ${getContrastColor(player1.color) + '40'}`,
          paddingBottom: '10px'
        }}>
          📈 Performance
        </h3>
        
        <div style={{ marginBottom: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span>Wins:</span>
            <span style={{ fontWeight: 'bold' }}>{player1.wins}</span>
          </div>
          <div style={{ 
            height: '10px', 
            backgroundColor: getContrastColor(player1.color) + '30',
            borderRadius: '5px',
            overflow: 'hidden'
          }}>
            <div style={{
              width: `${Math.min(100, (player1.wins / Math.max(player1.wins + player1.losses, 1)) * 100)}%`,
              height: '100%',
              backgroundColor: getContrastColor(player1.color),
              transition: 'width 0.5s'
            }} />
          </div>
        </div>
        
        <div style={{ marginBottom: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span>Draws:</span>
            <span style={{ fontWeight: 'bold' }}>{player1.draws}</span>
          </div>
          <div style={{ 
            height: '10px', 
            backgroundColor: getContrastColor(player1.color) + '30',
            borderRadius: '5px',
            overflow: 'hidden'
          }}>
            <div style={{
              width: `${Math.min(100, (player1.draws / Math.max(player1.wins + player1.draws + player1.losses, 1)) * 100)}%`,
              height: '100%',
              backgroundColor: getContrastColor(player1.color),
              transition: 'width 0.5s'
            }} />
          </div>
        </div>
        
        <div style={{ marginBottom: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span>Losses:</span>
            <span style={{ fontWeight: 'bold' }}>{player1.losses}</span>
          </div>
          <div style={{ 
            height: '10px', 
            backgroundColor: getContrastColor(player1.color) + '30',
            borderRadius: '5px',
            overflow: 'hidden'
          }}>
            <div style={{
              width: `${Math.min(100, (player1.losses / Math.max(player1.wins + player1.losses, 1)) * 100)}%`,
              height: '100%',
              backgroundColor: getContrastColor(player1.color),
              transition: 'width 0.5s'
            }} />
          </div>
        </div>
      </div>

      <div style={{ 
        backgroundColor: getContrastColor(player1.color) + '20',
        borderRadius: '12px',
        padding: '15px',
        fontSize: '13px',
        opacity: 0.9
      }}>
        <p style={{ margin: '0' }}>
          <strong>Playing as:</strong> X
        </p>
        <p style={{ margin: '5px 0 0 0' }}>
          <strong>Color:</strong> {player1.color}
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

export default LeftSidebar