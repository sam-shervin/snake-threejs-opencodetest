import { useState, useEffect, useCallback, useRef } from 'react';
import { Direction, GameState, Snake, Food, Point } from '../types/game';
import { GRID_SIZE, INITIAL_SPEED, SPEED_INCREMENT, MIN_SPEED } from '../utils/constants';

export const useGameLogic = () => {
  const [gameState, setGameState] = useState<GameState>('START');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [snake, setSnake] = useState<Snake>({
    body: [{ x: 10, z: 10 }, { x: 10, z: 11 }, { x: 10, z: 12 }],
  });
  const [food, setFood] = useState<Food>({ position: { x: 5, z: 5 } });
  const [direction, setDirection] = useState<Direction>('UP');
  const [speed, setSpeed] = useState(INITIAL_SPEED);

  const nextDirectionRef = useRef<Direction>('UP');
  const directionRef = useRef<Direction>('UP');
  const gameStateRef = useRef<GameState>('START');
  const snakeRef = useRef<Snake>(snake);
  const foodRef = useRef<Food>(food);
  const speedRef = useRef<number>(speed);
  const scoreRef = useRef<number>(0);
  const lastUpdateTimeRef = useRef<number>(0);

  useEffect(() => {
    snakeRef.current = snake;
    foodRef.current = food;
    directionRef.current = direction;
    gameStateRef.current = gameState;
    speedRef.current = speed;
    scoreRef.current = score;
  }, [snake, food, direction, gameState, speed, score]);

  const spawnFood = useCallback((currentSnakeBody: Point[]): Food => {
    let newFood: Point;
    let isColliding: boolean;
    do {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        z: Math.floor(Math.random() * GRID_SIZE),
      };
      isColliding = currentSnakeBody.some(
        (segment) => segment.x === newFood.x && segment.z === newFood.z
      );
    } while (isColliding);
    return { position: newFood };
  }, []);

  const resetGame = useCallback(() => {
    const initialSnake: Snake = {
      body: [{ x: 10, z: 10 }, { x: 10, z: 11 }, { x: 10, z: 12 }],
    };
    setSnake(initialSnake);
    setDirection('UP');
    nextDirectionRef.current = 'UP';
    directionRef.current = 'UP';
    setScore(0);
    setSpeed(INITIAL_SPEED);
    setGameState('PLAYING');
    setFood(spawnFood(initialSnake.body));
    lastUpdateTimeRef.current = 0;
  }, [spawnFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (directionRef.current !== 'DOWN') nextDirectionRef.current = 'UP';
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (directionRef.current !== 'UP') nextDirectionRef.current = 'DOWN';
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (directionRef.current !== 'RIGHT') nextDirectionRef.current = 'LEFT';
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (directionRef.current !== 'LEFT') nextDirectionRef.current = 'RIGHT';
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const tick = useCallback((currentTime: number) => {
    if (gameStateRef.current !== 'PLAYING') return;

    if (currentTime - lastUpdateTimeRef.current < speedRef.current) {
      return;
    }

    lastUpdateTimeRef.current = currentTime;

    const currentDirection = nextDirectionRef.current;
    directionRef.current = currentDirection;
    setDirection(currentDirection);

    const prevSnake = snakeRef.current;
    const head = prevSnake.body[0];
    const newHead: Point = { ...head };

    if (currentDirection === 'UP') newHead.z -= 1;
    else if (currentDirection === 'DOWN') newHead.z += 1;
    else if (currentDirection === 'LEFT') newHead.x -= 1;
    else if (currentDirection === 'RIGHT') newHead.x += 1;

    // Check collision with walls
    if (
      newHead.x < 0 ||
      newHead.x >= GRID_SIZE ||
      newHead.z < 0 ||
      newHead.z >= GRID_SIZE
    ) {
      setGameState('GAME_OVER');
      return;
    }

    // Check collision with self
    if (prevSnake.body.some((segment) => segment.x === newHead.x && segment.z === newHead.z)) {
      setGameState('GAME_OVER');
      return;
    }

    const isFood = newHead.x === foodRef.current.position.x && newHead.z === foodRef.current.position.z;
    const newBody = [newHead, ...prevSnake.body];

    if (isFood) {
      const newScore = scoreRef.current + 1;
      setScore(newScore);
      if (newScore > highScore) setHighScore(newScore);
      setSpeed((s) => Math.max(MIN_SPEED, s - SPEED_INCREMENT));
      setFood(spawnFood(newBody));
      setSnake({ body: newBody });
    } else {
      newBody.pop();
      setSnake({ body: newBody });
    }
  }, [highScore, spawnFood]);

  return {
    snake,
    food,
    direction,
    score,
    highScore,
    gameState,
    resetGame,
    tick,
  };
};
