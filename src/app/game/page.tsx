"use client";
import { useEffect, useRef } from "react";
import { io } from "socket.io-client";
import Link from "next/link";

const socket = io();

export default function GamePage() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let x = 300, y = 300;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#00FFFF";
      ctx.beginPath();
      ctx.arc(x, y, 20, 0, Math.PI * 2);
      ctx.fill();
      requestAnimationFrame(draw);
    };
    draw();

    window.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp") y -= 10;
      if (e.key === "ArrowDown") y += 10;
      if (e.key === "ArrowLeft") x -= 10;
      if (e.key === "ArrowRight") x += 10;
      socket.emit("playerMove", { x, y });
    });
  }, []);

  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold text-cyan-400 mb-4">The Arena Awaits</h2>
      <p className="text-gray-300 max-w-2xl mx-auto mb-6 leading-relaxed">
        Welcome to the battlefield where every move counts. As your orb glides through the arena, you’ll encounter 
        other glowing players, each trying to outmaneuver and outshine you. Precision, reflex, and timing determine 
        victory here. The more you play, the better you understand the rhythm of the light. Don’t hesitate to move fast, 
        strike smart, and keep your orb alive. Remember, every trail you leave behind is your mark on this glowing world.
      </p>
      <canvas ref={canvasRef} width={600} height={600} className="bg-gray-800 border border-gray-700 mx-auto mb-6" />
      <div className="space-x-4">
        <Link href="/lobby" className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-lg font-semibold">Back to Lobby</Link>
        <Link href="/profile" className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold">View Profile</Link>
      </div>
    </div>
  );
}
