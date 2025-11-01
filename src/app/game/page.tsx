"use client";
import PlayerCanvas from "@/components/playercanvas";
import Link from "next/link";


export default function GamePage() {
  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold text-cyan-400 mb-4">The Arena Awaits</h2>
      <p className="text-gray-800 max-w-2xl mx-auto mb-6 leading-relaxed">
        Welcome to the battlefield where every move counts. As your orb glides through the arena, you’ll encounter 
        other glowing players, each trying to outmaneuver and outshine you. Precision, reflex, and timing determine 
        victory here. The more you play, the better you understand the rhythm of the light. Don’t hesitate to move fast, 
        strike smart, and keep your orb alive. Remember, every trail you leave behind is your mark on this glowing world.
      </p>

      {/* 🧩 Importing the PlayerCanvas Component */}
      <PlayerCanvas />

      <div className="space-x-4 mt-6">
        <Link href="/lobby" className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-lg font-semibold">Back to Lobby</Link>
        <Link href="/profile" className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold">View Profile</Link>
      </div>
    </div>
  );
}
