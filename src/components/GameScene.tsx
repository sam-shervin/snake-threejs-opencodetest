import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, ContactShadows } from '@react-three/drei';
import { useGameLogic } from '../hooks/useGameLogic';
import Snake from './Snake';
import Food from './Food';
import Board from './Board';
import { GRID_SIZE } from '../utils/constants';

const GameLoop = ({ onTick }: { onTick: (time: number) => void }) => {
  useFrame((state, delta) => {
    onTick(state.clock.elapsedTime * 1000);
  });
  return null;
};

const GameScene = ({ 
  snake, 
  food, 
  tick, 
  gameState 
}: { 
  snake: any, 
  food: any, 
  tick: (time: number) => void,
  gameState: any
}) => {
  return (
    <>
      <PerspectiveCamera makeDefault position={[GRID_SIZE / 2, GRID_SIZE, GRID_SIZE]} />
      <OrbitControls target={[GRID_SIZE / 2, 0, GRID_SIZE / 2]} />
      
      <ambientLight intensity={0.5} />
      <pointLight position={[GRID_SIZE, GRID_SIZE, GRID_SIZE]} intensity={1} castShadow />
      <directionalLight 
        position={[10, 20, 10]} 
        intensity={1} 
        castShadow 
        shadow-mapSize={[1024, 1024]}
      />

      <GameLoop onTick={tick} />

      <Board />
      <Snake body={snake.body} />
      <Food position={food.position} />

      <ContactShadows opacity={0.4} scale={GRID_SIZE} blur={2} far={10} />
    </>
  );
};

export default GameScene;
