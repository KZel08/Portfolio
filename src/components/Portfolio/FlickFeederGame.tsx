import React, { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw, Trophy } from 'lucide-react';

export const FlickFeederGame: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [score, setScore] = useState<number>(0);
  const [highScore, setHighScore] = useState<number>(0);
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'gameover'>('idle');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let target = { x: 300, y: 80, radius: 24, speed: 2, dir: 1 };
    let projectile = { x: 200, y: 260, radius: 10, vx: 0, vy: 0, active: false };
    let dragStart = { x: 0, y: 0, isDragging: false };
    let currentScore = score;

    const render = () => {
      // Warm theme canvas background
      ctx.fillStyle = '#F4F1E2'; // lucky-dice
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw subtle grid lines
      ctx.strokeStyle = '#D7D4B1'; // walking-vinnie
      ctx.lineWidth = 1;
      for (let i = 0; i < canvas.width; i += 40) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
        ctx.stroke();
      }
      for (let j = 0; j < canvas.height; j += 40) {
        ctx.beginPath();
        ctx.moveTo(0, j);
        ctx.lineTo(canvas.width, j);
        ctx.stroke();
      }

      // Update & Draw Target
      if (gameState === 'playing') {
        target.x += target.speed * target.dir;
        if (target.x + target.radius > canvas.width - 20 || target.x - target.radius < 20) {
          target.dir *= -1;
        }
      }

      // Draw Target (the-bay / mother-earth)
      ctx.fillStyle = '#FCE6B7';
      ctx.beginPath();
      ctx.arc(target.x, target.y, target.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#513229';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Target inner center
      ctx.fillStyle = '#513229';
      ctx.beginPath();
      ctx.arc(target.x, target.y, 8, 0, Math.PI * 2);
      ctx.fill();

      // Projectile update & draw
      if (projectile.active) {
        projectile.x += projectile.vx;
        projectile.y += projectile.vy;
        projectile.vy += 0.25; // gravity

        // Collision check with target
        const dist = Math.hypot(projectile.x - target.x, projectile.y - target.y);
        if (dist < target.radius + projectile.radius) {
          currentScore += 10;
          setScore(currentScore);
          setHighScore((prev) => Math.max(prev, currentScore));
          projectile.active = false;
          projectile.x = 200;
          projectile.y = 260;
          target.speed = Math.min(6, target.speed + 0.3); // Progressive difficulty
        }

        // Out of bounds check
        if (projectile.y > canvas.height || projectile.x < 0 || projectile.x > canvas.width) {
          projectile.active = false;
          projectile.x = 200;
          projectile.y = 260;
        }
      }

      // Draw Projectile (mother-earth)
      ctx.fillStyle = '#513229';
      ctx.beginPath();
      ctx.arc(projectile.x, projectile.y, projectile.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#D8EBF9';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Draw drag aiming line
      if (dragStart.isDragging) {
        ctx.beginPath();
        ctx.strokeStyle = '#513229';
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 4]);
        ctx.moveTo(projectile.x, projectile.y);
        ctx.lineTo(projectile.x - (dragStart.x - projectile.x), projectile.y - (dragStart.y - projectile.y));
        ctx.stroke();
        ctx.setLineDash([]);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      if (gameState !== 'playing' || projectile.active) return;
      const rect = canvas.getBoundingClientRect();
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      dragStart.x = clientX - rect.left;
      dragStart.y = clientY - rect.top;
      dragStart.isDragging = true;
    };

    const handlePointerUp = (e: MouseEvent | TouchEvent) => {
      if (!dragStart.isDragging) return;
      dragStart.isDragging = false;
      const rect = canvas.getBoundingClientRect();
      const clientX = 'changedTouches' in e ? e.changedTouches[0].clientX : (e as MouseEvent).clientX;
      const clientY = 'changedTouches' in e ? e.changedTouches[0].clientY : (e as MouseEvent).clientY;
      const endX = clientX - rect.left;
      const endY = clientY - rect.top;

      projectile.vx = (dragStart.x - endX) * 0.15;
      projectile.vy = (dragStart.y - endY) * 0.15;
      projectile.active = true;
    };

    canvas.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('mouseup', handlePointerUp);
    canvas.addEventListener('touchstart', handlePointerDown);
    window.addEventListener('touchend', handlePointerUp);

    return () => {
      cancelAnimationFrame(animationFrameId);
      canvas.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('mouseup', handlePointerUp);
      canvas.removeEventListener('touchstart', handlePointerDown);
      window.removeEventListener('touchend', handlePointerUp);
    };
  }, [gameState, score]);

  return (
    <div className="bg-[#D7D4B1]/30 border-2 border-[#513229]/30 rounded-xl p-5 my-6 shadow-sm text-center text-[#513229]">
      <div className="flex items-center justify-between pb-3 border-b border-[#513229]/20 mb-4">
        <div className="text-left">
          <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[#FCE6B7] text-[#513229] border border-[#513229]/20">
            Interactive Playable Demo
          </span>
          <h4 className="text-base font-bold text-[#513229]">Flick Feeder Arcade Game</h4>
        </div>
        <div className="flex items-center gap-3 font-mono text-xs">
          <div className="bg-[#F4F1E2] px-2.5 py-1 rounded border border-[#513229]/20 text-[#513229] font-bold">
            Score: <span className="text-[#513229]">{score}</span>
          </div>
          <div className="bg-[#F4F1E2] px-2.5 py-1 rounded border border-[#513229]/20 text-[#513229] flex items-center gap-1 font-bold">
            <Trophy size={13} className="text-[#513229]" />
            <span>{highScore}</span>
          </div>
        </div>
      </div>

      <div className="relative inline-block border-2 border-[#513229] rounded-xl overflow-hidden bg-[#F4F1E2] shadow-md">
        <canvas
          ref={canvasRef}
          width={400}
          height={320}
          className="cursor-crosshair max-w-full touch-none"
        />

        {gameState !== 'playing' && (
          <div className="absolute inset-0 bg-[#513229]/80 flex flex-col items-center justify-center gap-3 backdrop-blur-xs text-[#F4F1E2]">
            <h5 className="text-lg font-bold font-mono">Flick & Aim Mechanic</h5>
            <p className="text-xs text-[#F4F1E2]/85 max-w-xs">
              Drag backward from the projectile and release to launch towards the moving target.
            </p>
            <button
              onClick={() => {
                setGameState('playing');
                setScore(0);
              }}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#FCE6B7] hover:bg-[#ebd5a7] text-[#513229] font-bold text-xs transition-transform hover:scale-105 shadow-md cursor-pointer"
            >
              <Play size={14} fill="currentColor" /> Start Game
            </button>
          </div>
        )}
      </div>

      {gameState === 'playing' && (
        <div className="mt-3 flex items-center justify-center gap-2">
          <button
            onClick={() => { setScore(0); setGameState('playing'); }}
            className="flex items-center gap-1 px-3 py-1 text-xs text-[#513229] font-bold hover:underline"
          >
            <RotateCcw size={12} /> Reset Score
          </button>
        </div>
      )}
    </div>
  );
};
