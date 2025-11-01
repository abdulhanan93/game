"use client";

import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:3001"); // ya tumhare server ka URL

export default function PlayerCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [position, setPosition] = useState({ x: 300, y: 300 });
  const bgRef = useRef<HTMLImageElement>(new Image());

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Load background image once
    const bg = bgRef.current;
    bg.src = "/arena.jpg"; // public folder me arena.jpg
    bg.onload = () => {
      // Start drawing loop only after image loaded
      const draw = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(bg, 0, 0, canvas.width, canvas.height);

        // Draw player orb
        ctx.fillStyle = "#00FFFF";
        ctx.beginPath();
        ctx.arc(position.x, position.y, 20, 0, Math.PI * 2);
        ctx.fill();

        requestAnimationFrame(draw);
      };

      draw();
    };

    // Listen to other players
    socket.on("updatePlayer", (data: any) => {
      if (data.id !== socket.id) {
        // yahan other players ka orb draw kar sakte ho
      }
    });
  }, [position]);

  const handleKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = 10;
    let { x, y } = position;

    switch (e.key) {
      case "ArrowUp":
        y -= step;
        break;
      case "ArrowDown":
        y += step;
        break;
      case "ArrowLeft":
        x -= step;
        break;
      case "ArrowRight":
        x += step;
        break;
    }

    setPosition({ x, y });
    socket.emit("playerMove", { x, y });
  };

  return (
    <div
      tabIndex={0}
      onKeyDown={handleKey}
      className="mx-auto outline-none w-fit"
    >
      <canvas ref={canvasRef} width={600} height={600} className="block" />
    </div>
  );
}
