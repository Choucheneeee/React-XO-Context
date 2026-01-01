import React, { useState } from 'react'
import { 
  GameContext, 
  GameState, 
  Player, 
  GameBoard,
  defaultGameState,
  defaultPlayer1,
  defaultPlayer2,
  defaultGameBoard
} from './GameContext'  // Import from the separate file

interface GameProviderProps {
  children: React.ReactNode
}

export default function GameProvider({ children }: GameProviderProps) {
  const [gameState, setGameState] = useState<GameState>(defaultGameState)
  const [player1, setPlayer1] = useState<Player>(defaultPlayer1)
  const [player2, setPlayer2] = useState<Player>(defaultPlayer2)
  const [gameBoard, setGameBoard] = useState<GameBoard>(defaultGameBoard)

  const contextValue = {
    gameState, setGameState,
    player1, setPlayer1,
    player2, setPlayer2,
    gameBoard, setGameBoard
  }

  return (
    <GameContext.Provider value={contextValue}>
      {children}
    </GameContext.Provider>
  )
}