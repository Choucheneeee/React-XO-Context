import React from 'react';
import './App.css';
import GameProvider from './GameProvider';
import GameApp from './GameApp';
import GameStat from './GameStat';

function App() {
  return (
    <div className="App">
      <GameProvider>
        <GameApp />
        <GameStat />
      </GameProvider>
    </div>
  )
}

export default App