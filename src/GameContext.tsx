import React from 'react'

export interface GameState{
  currentView: 'setup' | 'playing' | 'finished';  // ✅
  currentPlayerTurn: 'player1' | 'player2';  // ✅
}

export interface Player {  
  name: string;
  color: string;
  wins: number;
  draws: number;
  losses: number;
}

export interface GameBoard {
  cells: Array<'X' | 'O' | null>
}

export interface GameContextProps {
  gameState: GameState
  player1: Player
  player2: Player
  gameBoard: GameBoard
  setGameState: React.Dispatch<React.SetStateAction<GameState>>
  setPlayer1: React.Dispatch<React.SetStateAction<Player>>
  setPlayer2: React.Dispatch<React.SetStateAction<Player>>
  setGameBoard: React.Dispatch<React.SetStateAction<GameBoard>>
}



export const defaultGameState: GameState = {
  currentView: 'setup',
  currentPlayerTurn: 'player1',
}

export const defaultPlayer1: Player = {
  name: 'chaa',
  color: 'red',
  wins: 0,
  draws: 0,
  losses: 0,
}

export const defaultPlayer2: Player= {
  name: 'maram',
  color: 'blue',
  wins: 0,
  draws: 0,
  losses: 0,
}


export const defaultGameBoard: GameBoard = {
  cells: Array(9).fill(null),
}

export const GameContext = React.createContext<GameContextProps>({
  gameState: defaultGameState,
  player1: defaultPlayer1,
  player2: defaultPlayer2,
  gameBoard: defaultGameBoard,
  setGameState: () => {},
  setPlayer1: () => {},
  setPlayer2: () => {},
  setGameBoard: () => {},
})  

export const useGameContext = () => {
  const context = React.useContext(GameContext)
  if (!context) {
    throw new Error('useGameContext must be used within a GameProvider')
  }
  return context
}