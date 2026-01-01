import React from 'react'

interface PlayerFormProps {
  playerNumber: 1 | 2
  currentName: string
  currentColor: string
  onNameChange: (name: string) => void
  onColorChange: (color: string) => void
}

function PlayerForm({ 
  playerNumber, 
  currentName, 
  currentColor, 
  onNameChange, 
  onColorChange 
}: PlayerFormProps) {
  return (
    <div style={{
      border: '2px solid #ccc',
      padding: '20px',
      margin: '10px',
      borderRadius: '10px',
      width: '300px'
    }}>
      <h3>Player {playerNumber}</h3>
      
      <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', marginBottom: '5px' }}>
          Name:
        </label>
        <input 
          type="text"
          value={currentName}
          onChange={(e) => onNameChange(e.target.value)}
          placeholder={`Player ${playerNumber} name`}
          style={{
            padding: '8px',
            width: '100%',
            boxSizing: 'border-box'
          }}
        />
      </div>
      
      <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', marginBottom: '5px' }}>
          Color:
        </label>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <input 
            type="color"
            value={currentColor}
            onChange={(e) => onColorChange(e.target.value)}
            style={{ width: '50px', height: '40px' }}
          />
          <span 
            style={{
              backgroundColor: currentColor,
              padding: '10px',
              borderRadius: '5px',
              color: getContrastColor(currentColor),
              fontWeight: 'bold'
            }}
          >
            {currentColor}
          </span>
        </div>
      </div>
      
      <div style={{ 
        padding: '10px',
        backgroundColor: currentColor + '20', // 20 = 12% opacity
        borderRadius: '5px',
        marginTop: '10px'
      }}>
        <strong>Preview:</strong> {currentName || `Player ${playerNumber}`}
      </div>
    </div>
  )
}

// Helper function for text contrast
function getContrastColor(hexColor: string): string {
  // Simple contrast calculation
  const r = parseInt(hexColor.slice(1, 3), 16)
  const g = parseInt(hexColor.slice(3, 5), 16)
  const b = parseInt(hexColor.slice(5, 7), 16)
  const brightness = (r * 299 + g * 587 + b * 114) / 1000
  return brightness > 128 ? '#000000' : '#FFFFFF'
}

export default PlayerForm