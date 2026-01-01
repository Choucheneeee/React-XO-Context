import React from 'react'
import { useGameContext } from './GameContext'
import PlayerSetup from './PlayerSetup'
import LeftSidebar from './LeftSidebar'
import RightSidebar from './RightSidebar'
import Game from './Game'
import Score from './Score'

function GameApp() {
  const { gameState } = useGameContext()
  
  if (gameState.currentView === 'setup') {
    return <PlayerSetup />
  }
  
  return (
    <>
      <LeftSidebar />
      <div style={{ 
        marginLeft: '250px', 
        marginRight: '250px',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column'
      }}>
        <main>
          <Game />
          <Score />
        </main>
      </div>
      <RightSidebar />
    </>
  )
}

export default GameApp