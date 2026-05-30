"use client";

import React, { useEffect, useRef } from "react";

const StarfieldBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const stars: Array<{
      x: number;
      y: number;
      z: number;
      prevX: number;
      prevY: number;
      speed: number;
      color: string;
    }> = [];

    const centerX = () => canvas.width / 2;
    const centerY = () => canvas.height / 2;
    const maxDistance = 800;
    const numStars = 1200;

    const colorPalette = ["#ffffff", "#A6E1FA", "#E6CCFF", "#C1F0F6"];

    const createStars = () => {
      stars.length = 0;
      for (let i = 0; i < numStars; i++) {
        const dist = Math.random() * 1500;
        const angle = Math.random() * Math.PI * 2;
        stars.push({
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist,
          z: Math.random() * maxDistance + 100,
          prevX: 0,
          prevY: 0,
          speed: Math.random() * 1.2 + 0.6,
          color: colorPalette[Math.floor(Math.random() * colorPalette.length)],
        });
      }
    };

    createStars();

    let lastTime = performance.now();

    const animate = (currentTime: number) => {
      const deltaTime = (currentTime - lastTime) / 16.67; // Normalize to ~60fps
      lastTime = currentTime;

      ctx.fillStyle = "rgba(0, 0, 0, 0.5)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (const star of stars) {
        star.prevX = (star.x / star.z) * canvas.width + centerX();
        star.prevY = (star.y / star.z) * canvas.height + centerY();

        star.z -= 2.5 * star.speed * deltaTime * 0.5;

        if (star.z <= 0) {
          const dist = Math.random() * 1500;
          const angle = Math.random() * Math.PI * 2;
          star.x = Math.cos(angle) * dist;
          star.y = Math.sin(angle) * dist;
          star.z = maxDistance + 100;
        }

        const x = (star.x / star.z) * canvas.width + centerX();
        const y = (star.y / star.z) * canvas.height + centerY();

        const size = Math.max(0.4, (1 - star.z / maxDistance) * 3);
        const opacity = Math.max(0.2, 1 - star.z / maxDistance);

        // Trail
        const trailGradient = ctx.createLinearGradient(
          star.prevX,
          star.prevY,
          x,
          y
        );
        trailGradient.addColorStop(0, `rgba(255,255,255,0)`);
        trailGradient.addColorStop(
          1,
          `${star.color}${Math.floor(opacity * 255).toString(16)}`
        );

        ctx.strokeStyle = trailGradient;
        ctx.lineWidth = size * 1.2;
        ctx.beginPath();
        ctx.moveTo(star.prevX, star.prevY);
        ctx.lineTo(x, y);
        ctx.stroke();

        // Star core
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fillStyle = `${star.color}${Math.floor(opacity * 255).toString(16)}`;
        ctx.fill();

        // Soft glow
        if (size > 1.2) {
          const glow = ctx.createRadialGradient(x, y, 0, x, y, size * 8);
          glow.addColorStop(
            0,
            `${star.color}${Math.floor(opacity * 100).toString(16)}`
          );
          glow.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(x, y, size * 8, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      requestAnimationFrame(animate);
    };

    animate(performance.now());

    const handleResize = () => {
      resizeCanvas();
      createStars();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none"
    />
  );
};

export default StarfieldBackground;
