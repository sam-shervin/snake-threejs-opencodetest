import React from 'react';
import { GameState } from '../types/game';

interface UIProps {
  gameState: GameState;
  score: number;
  highScore: number;
  onRestart: () => void;
  onStart: () => void;
}

const UI: React.FC<UIProps> = ({ gameState, score, highScore, onRestart, onStart }) => {
  return (
    <div style={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      color: 'white',
      textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
    }}>
      <div style={{ width: '100%', padding: '20px', display: 'flex', justifyContent: 'space-between', boxSizing: 'border-box' }}>
        <div>Score: {score}</div>
        <div>High Score: {highScore}</div>
      </div>

      {gameState === 'START' && (
        <div style={{
          marginTop: '20%',
          pointerEvents: 'auto',
          textAlign: 'center',
          background: 'rgba(0,0,0,0.7)',
          padding: '40px',
          borderRadius: '20px'
        }}>
          <h1>3D SNAKE</h1>
          <button 
            onClick={onStart}
            style={{
              padding: '10px 20px',
              fontSize: '1.5rem',
              cursor: 'pointer',
              backgroundColor: '#4ade80',
              border: 'none',
              borderRadius: '5px',
              color: 'black',
              fontWeight: 'bold'
            }}
          >
            START GAME
          </button>
          <p style={{ marginTop: '20px' }}>Use WASD or Arrow Keys to move</p>
        </div>
      )}

      {gameState === 'GAME_OVER' && (
        <div style={{
          marginTop: '20%',
          pointerEvents: 'auto',
          textAlign: 'center',
          background: 'rgba(239, 68, 68, 0.8)',
          padding: '40px',
          borderRadius: '20px'
        }}>
          <h1>GAME OVER</h1>
          <p style={{ fontSize: '1.5rem' }}>Final Score: {score}</p>
          <button 
            onClick={onRestart}
            style={{
              padding: '10px 20px',
              fontSize: '1.5rem',
              cursor: 'pointer',
              backgroundColor: 'white',
              border: 'none',
              borderRadius: '5px',
              color: 'black',
              fontWeight: 'bold'
            }}
          >
            RESTART
          </button>
        </div>
      )}
    </div>
  );
};

export default UI;
