import React, { useEffect, useRef } from 'react';

interface NeuralBackdropProps {
  isDark: boolean;
}

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

export const NeuralBackdrop: React.FC<NeuralBackdropProps> = ({ isDark }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationId = 0;
    let width = 0;
    let height = 0;
    let nodes: NodePoint[] = [];

    const initNodes = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(34, Math.max(16, Math.floor((width * height) / 36000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 1.6 + 1.4,
      }));
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const maxDist = 175;
      const lineColor = isDark ? '184, 173, 248' : '79, 70, 165';
      const dotColor = isDark ? 'rgba(196, 185, 250, 0.52)' : 'rgba(16, 35, 65, 0.28)';

      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        if (!prefersReducedMotion) {
          node.x += node.vx;
          node.y += node.vy;
          if (node.x < 0 || node.x > width) node.vx *= -1;
          if (node.y < 0 || node.y > height) node.vy *= -1;
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const other = nodes[j];
          const dx = node.x - other.x;
          const dy = node.y - other.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (isDark ? 0.22 : 0.14);
            ctx.strokeStyle = `rgba(${lineColor}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = dotColor;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationId = window.requestAnimationFrame(drawFrame);
      }
    };

    initNodes();
    drawFrame();

    const handleResize = () => {
      initNodes();
      if (prefersReducedMotion) drawFrame();
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationId) window.cancelAnimationFrame(animationId);
    };
  }, [isDark]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Subtle architectural radial glow in navy + soft lavender */}
      <div
        className="absolute -top-32 right-0 h-[480px] w-[520px] rounded-full opacity-45 dark:opacity-25 blur-3xl transition-opacity duration-500"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(167,157,240,0.34) 0%, rgba(11,25,44,0) 72%)'
            : 'radial-gradient(circle, rgba(196,185,250,0.55) 0%, rgba(250,251,253,0) 72%)',
        }}
      />
      <div
        className="absolute bottom-0 -left-24 h-[360px] w-[420px] rounded-full opacity-35 dark:opacity-20 blur-3xl"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(64,95,156,0.35) 0%, rgba(7,16,31,0) 70%)'
            : 'radial-gradient(circle, rgba(224,217,250,0.6) 0%, rgba(250,251,253,0) 70%)',
        }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
};
