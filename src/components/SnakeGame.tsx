import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Trophy, RotateCcw, Play } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

const GRID_SIZE = 20;
const INITIAL_SPEED = 150;
const MIN_SPEED = 60;
const SPEED_INCREMENT = 2;

type Point = { x: number; y: number };
type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>('RIGHT');
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [highScore, setHighScore] = useState(0);
  const [speed, setSpeed] = useState(INITIAL_SPEED);

  const moveSnake = useCallback(() => {
    if (!isPlaying || gameOver) return;

    setSnake((prevSnake) => {
      const head = { ...prevSnake[0] };

      switch (direction) {
        case 'UP': head.y -= 1; break;
        case 'DOWN': head.y += 1; break;
        case 'LEFT': head.x -= 1; break;
        case 'RIGHT': head.x += 1; break;
      }

      if (
        head.x < 0 || head.x >= GRID_SIZE ||
        head.y < 0 || head.y >= GRID_SIZE ||
        prevSnake.some((segment) => segment.x === head.x && segment.y === head.y)
      ) {
        setGameOver(true);
        setIsPlaying(false);
        return prevSnake;
      }

      const newSnake = [head, ...prevSnake];

      if (head.x === food.x && head.y === food.y) {
        setScore((s) => {
          const newScore = s + 10;
          if (newScore > highScore) setHighScore(newScore);
          return newScore;
        });
        setSpeed((prev) => Math.max(MIN_SPEED, prev - SPEED_INCREMENT));
        generateFood(newSnake);
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isPlaying, gameOver, highScore]);

  const generateFood = (currentSnake: Point[]) => {
    let newFood: Point;
    do {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
    } while (currentSnake.some((segment) => segment.x === newFood.x && segment.y === newFood.y));
    setFood(newFood);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': case 'w': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': case 's': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': case 'a': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': case 'd': if (direction !== 'LEFT') setDirection('RIGHT'); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    const gameLoop = setInterval(moveSnake, speed);
    return () => clearInterval(gameLoop);
  }, [moveSnake, speed]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = canvas.width / GRID_SIZE;

    ctx.fillStyle = '#010101';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = '#ff00ff22';
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * size, 0); ctx.lineTo(i * size, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * size); ctx.lineTo(canvas.width, i * size);
      ctx.stroke();
    }

    snake.forEach((segment, index) => {
      ctx.fillStyle = index === 0 ? '#00ffff' : '#ff00ff';
      ctx.shadowBlur = 10;
      ctx.shadowColor = ctx.fillStyle;
      ctx.fillRect(segment.x * size + 1, segment.y * size + 1, size - 2, size - 2);
    });

    ctx.fillStyle = '#ffff00';
    ctx.shadowBlur = 20;
    ctx.shadowColor = '#ffff00';
    ctx.fillRect(food.x * size + 4, food.y * size + 4, size - 8, size - 8);
    ctx.shadowBlur = 0;
  }, [snake, food]);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setDirection('RIGHT');
    setGameOver(false);
    setScore(0);
    setSpeed(INITIAL_SPEED);
    setIsPlaying(true);
  };

  return (
    <div className="flex flex-col items-center gap-8 p-4 bg-black/40 backdrop-blur-sm crt-glow">
      <div className="flex justify-between w-full max-w-[400px] mb-4">
        <div className="text-left">
          <p className="font-pixel text-[8px] text-cyan-500 mb-1">SCORE.LOG</p>
          <p className="font-digital text-4xl text-cyan-400 glitch-magenta">{score.toString().padStart(4, '0')}</p>
        </div>
        <div className="text-right">
          <p className="font-pixel text-[8px] text-magenta-500 mb-1">HIGH_DATA.LOG</p>
          <p className="font-digital text-3xl text-magenta-400 glitch-magenta">{highScore.toString().padStart(4, '0')}</p>
        </div>
      </div>

      <div className="relative border-4 border-magenta-500/50 shadow-[0_0_30px_rgba(255,0,255,0.2)]">
        <canvas ref={canvasRef} width={400} height={400} className="bg-black" />
        
        <AnimatePresence>
          {!isPlaying && (
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center bg-black/90 backdrop-blur-md"
            >
              <div className="text-center p-8 border-2 border-cyan-400 m-4 crt-glow">
                {gameOver ? (
                  <div className="space-y-6">
                    <h2 className="font-pixel text-4xl text-red-500 glitch-magenta">CORE_DUMP</h2>
                    <p className="font-mono text-[10px] text-red-400/60 uppercase">System Error 0xDEADBEEF: Snake hardware collision detected.</p>
                    <button onClick={resetGame} className="px-8 py-4 bg-magenta-500 text-black font-pixel text-sm hover:scale-110 active:scale-95 transition-all">
                      REBOOT_KERNEL
                    </button>
                  </div>
                ) : (
                  <div className="space-y-8">
                    <h2 className="font-pixel text-3xl text-cyan-400 glitch-magenta">INIT_SEQUENCE</h2>
                    <button onClick={() => setIsPlaying(true)} className="relative group p-6 bg-cyan-400 text-black rounded-none hover:bg-magenta-500 transition-colors">
                      <Play className="w-12 h-12 fill-current" />
                      <div className="absolute inset-0 border-4 border-white opacity-0 group-hover:opacity-100 animate-pulse"></div>
                    </button>
                    <p className="font-mono text-[8px] text-cyan-400/80 uppercase tracking-widest">AWAITING_INPUT_COMMANDS</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="grid grid-cols-2 gap-8 w-full max-w-[400px] font-mono text-[10px] text-cyan-500/50 uppercase">
        <div className="border-l-2 border-cyan-500 pl-4 py-2">
          &gt; WSAD_NAVIGATE<br />
          &gt; SPACE_HALT
        </div>
        <div className="border-r-2 border-magenta-500 pr-4 py-2 text-right">
          &gt; PARSE_SPEED: {Math.floor(1000/speed)}Hz<br />
          &gt; THREAD_ID: 0x992
        </div>
      </div>
    </div>
  );
}
