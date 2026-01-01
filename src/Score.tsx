import React from 'react'
import { useGameContext } from './GameContext'

function Score() {
  const { player1, player2 } = useGameContext()

  const totalGames = player1.wins + player1.draws + player1.losses

  return (
    <div style={{
      padding: '20px',
      backgroundColor: 'white',
      borderRadius: '15px',
      boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
      margin: '20px auto',
      maxWidth: '800px'
    }}>
      <h2 style={{ 
        textAlign: 'center', 
        marginBottom: '25px',
        color: '#333',
        borderBottom: '2px solid #f0f0f0',
        paddingBottom: '10px'
      }}>
        📊 Game Statistics
      </h2>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '25px'
      }}>
        {/* Player 1 Stats */}
        <div style={{
          padding: '20px',
          borderRadius: '12px',
          backgroundColor: player1.color + '15',
          borderLeft: `5px solid ${player1.color}`
        }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
            <div style={{
              width: '50px',
              height: '50px',
              backgroundColor: player1.color,
              borderRadius: '50%',
              marginRight: '15px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontWeight: 'bold',
              fontSize: '20px'
            }}>
              {player1.name.charAt(0) || 'P1'}
            </div>
            <div>
              <h3 style={{ margin: '0', color: player1.color }}>{player1.name || 'Player 1'}</h3>
              <p style={{ margin: '5px 0 0 0', color: '#666', fontSize: '14px' }}>
                Color: <span style={{ color: player1.color, fontWeight: 'bold' }}>{player1.color}</span>
              </p>
            </div>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
            <div style={{ textAlign: 'center', padding: '15px', backgroundColor: 'white', borderRadius: '8px' }}>
              <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#4CAF50' }}>{player1.wins}</div>
              <div style={{ fontSize: '12px', color: '#666' }}>WINS</div>
            </div>
            <div style={{ textAlign: 'center', padding: '15px', backgroundColor: 'white', borderRadius: '8px' }}>
              <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#FFC107' }}>{player1.draws}</div>
              <div style={{ fontSize: '12px', color: '#666' }}>DRAWS</div>
            </div>
            <div style={{ textAlign: 'center', padding: '15px', backgroundColor: 'white', borderRadius: '8px' }}>
              <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#F44336' }}>{player1.losses}</div>
              <div style={{ fontSize: '12px', color: '#666' }}>LOSSES</div>
            </div>
          </div>
          
          {totalGames > 0 && (
            <div style={{ marginTop: '15px', padding: '10px', backgroundColor: 'white', borderRadius: '8px' }}>
              <div style={{ fontSize: '14px', color: '#666', marginBottom: '5px' }}>
                Win Rate: <strong>{((player1.wins / totalGames) * 100).toFixed(1)}%</strong>
              </div>
              <div style={{
                height: '8px',
                backgroundColor: '#e0e0e0',
                borderRadius: '4px',
                overflow: 'hidden'
              }}>
                <div style={{
                  width: `${(player1.wins / totalGames) * 100}%`,
                  height: '100%',
                  backgroundColor: player1.color,
                  transition: 'width 0.5s'
                }} />
              </div>
            </div>
          )}
        </div>

        {/* Player 2 Stats */}
        <div style={{
          padding: '20px',
          borderRadius: '12px',
          backgroundColor: player2.color + '15',
          borderLeft: `5px solid ${player2.color}`
        }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
            <div style={{
              width: '50px',
              height: '50px',
              backgroundColor: player2.color,
              borderRadius: '50%',
              marginRight: '15px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontWeight: 'bold',
              fontSize: '20px'
            }}>
              {player2.name.charAt(0) || 'P2'}
            </div>
            <div>
              <h3 style={{ margin: '0', color: player2.color }}>{player2.name || 'Player 2'}</h3>
              <p style={{ margin: '5px 0 0 0', color: '#666', fontSize: '14px' }}>
                Color: <span style={{ color: player2.color, fontWeight: 'bold' }}>{player2.color}</span>
              </p>
            </div>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
            <div style={{ textAlign: 'center', padding: '15px', backgroundColor: 'white', borderRadius: '8px' }}>
              <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#4CAF50' }}>{player2.wins}</div>
              <div style={{ fontSize: '12px', color: '#666' }}>WINS</div>
            </div>
            <div style={{ textAlign: 'center', padding: '15px', backgroundColor: 'white', borderRadius: '8px' }}>
              <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#FFC107' }}>{player2.draws}</div>
              <div style={{ fontSize: '12px', color: '#666' }}>DRAWS</div>
            </div>
            <div style={{ textAlign: 'center', padding: '15px', backgroundColor: 'white', borderRadius: '8px' }}>
              <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#F44336' }}>{player2.losses}</div>
              <div style={{ fontSize: '12px', color: '#666' }}>LOSSES</div>
            </div>
          </div>
          
          {totalGames > 0 && (
            <div style={{ marginTop: '15px', padding: '10px', backgroundColor: 'white', borderRadius: '8px' }}>
              <div style={{ fontSize: '14px', color: '#666', marginBottom: '5px' }}>
                Win Rate: <strong>{((player2.wins / totalGames) * 100).toFixed(1)}%</strong>
              </div>
              <div style={{
                height: '8px',
                backgroundColor: '#e0e0e0',
                borderRadius: '4px',
                overflow: 'hidden'
              }}>
                <div style={{
                  width: `${(player2.wins / totalGames) * 100}%`,
                  height: '100%',
                  backgroundColor: player2.color,
                  transition: 'width 0.5s'
                }} />
              </div>
            </div>
          )}
        </div>
      </div>
      
      {totalGames > 0 && (
        <div style={{
          marginTop: '25px',
          padding: '15px',
          backgroundColor: '#f8f9fa',
          borderRadius: '10px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#333' }}>
            🏆 Overall Champion: {player1.wins > player2.wins ? player1.name : player2.wins > player1.wins ? player2.name : 'Tie!'}
          </div>
          <div style={{ fontSize: '14px', color: '#666', marginTop: '5px' }}>
            Total Games Played: <strong>{totalGames}</strong>
          </div>
        </div>
      )}
    </div>
  )
}

export default Score