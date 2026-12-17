import React from 'react';
import { Grid } from '@react-three/drei';
import { GRID_SIZE } from '../utils/constants';

const Board = () => {
  return (
    <group>
      <Grid
        infiniteGrid
        cellSize={1}
        sectionSize={5}
        fadeDistance={50}
        sectionColor="#333"
        cellColor="#222"
      />
      {/* A floor to see the grid better */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[GRID_SIZE / 2 - 0.5, -0.5, GRID_SIZE / 2 - 0.5]} receiveShadow>
        <planeGeometry args={[GRID_SIZE, GRID_SIZE]} />
        <meshStandardMaterial color="#111" />
      </mesh>
    </group>
  );
};

export default Board;
