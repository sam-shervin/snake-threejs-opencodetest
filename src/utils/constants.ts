import { Direction } from '../types/game';

export const GRID_SIZE = 20;
export const INITIAL_SPEED = 150; // ms
export const SPEED_INCREMENT = 2; // ms reduction per food
export const MIN_SPEED = 50;

export const DIRECTIONS: Record<string, Direction> = {
  UP: 'UP',
  DOWN: 'DOWN',
  LEFT: 'LEFT',
  RIGHT: 'RIGHT',
};
