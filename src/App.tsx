import React from 'react';
import { Canvas } from '@react-three/fiber';
import { useGameLogic } from './hooks/useGameLogic';
import GameScene from './components/GameScene';
import UI from './components/UI';

function App() {
  const {
    snake,
    food,
    gameState,
    score,
    highScore,
    resetGame,
    tick,
  } = useGameLogic();

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', backgroundColor: '#111' }}>
      <Canvas shadows>
        <GameScene 
          snake={snake} 
          food={food} 
          tick={tick} 
          gameState={gameState} 
        />
      </Canvas>
      <UI 
        gameState={gameState} 
        score={score} 
        highScore={highScore} 
        onStart={resetGame}
        onRestart={resetGame}
      />
    </div>
  );
}

export default App;
