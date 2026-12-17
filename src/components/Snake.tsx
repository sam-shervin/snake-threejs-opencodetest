import React from 'react';
import { Snake as SnakeType } from '../types/game';

const Snake = ({ body }: { body: SnakeType['body'] }) => {
  return (
    <group>
      {body.map((segment, index) => (
        <mesh key={index} position={[segment.x, 0, segment.z]} castShadow>
          <boxGeometry args={[0.9, 0.9, 0.9]} />
          <meshStandardMaterial 
            color={index === 0 ? '#4ade80' : '#22c55e'} 
          />
        </mesh>
      ))}
    </group>
  );
};

export default Snake;
