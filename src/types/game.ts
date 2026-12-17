export type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

export interface Point {
  x: number;
  z: number;
}

export type GameState = 'START' | 'PLAYING' | 'GAME_OVER';

export interface Snake {
  body: Point[];
}

export interface Food {
  position: Point;
}

export interface GameContextType {
  snake: Snake;
  food: Food;
  direction: Direction;
  score: number;
  highScore: number;
  gameState: GameState;
  setGameState: (state: GameState) => void;
  moveSnake: () => void;
  spawnFood: (snake: Snake) => Food;
  resetGame: () => void;
}
