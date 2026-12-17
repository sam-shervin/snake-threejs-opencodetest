import React from 'react';
import { Food as FoodType } from '../types/game';

const Food = ({ position }: { position: FoodType['position'] }) => {
  return (
    <mesh position={[position.x, 0, position.z]} castShadow>
      <sphereGeometry args={[0.4, 32, 32]} />
      <meshStandardMaterial color="#ef4444" />
    </mesh>
  );
};

export default Food;
