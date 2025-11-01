"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RoomForm() {
  const [playerName, setPlayerName] = useState("");
  const [roomCode, setRoomCode] = useState("");
  const router = useRouter();

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!playerName.trim()) {
      alert("Please enter your player name before joining!");
      return;
    }
    router.push("/game");
  };

  return (
    <form
      onSubmit={handleJoin}
      className="bg-black-800 p-6 rounded-lg shadow-lg max-w-md mx-auto text-left"
    >
      <label className="block mb-2 text-gray-300 font-semibold">Player Name</label>
      <input
        type="text"
        value={playerName}
        onChange={(e) => setPlayerName(e.target.value)}
        placeholder="Enter your name"
        className="w-full px-4 py-2 rounded-md mb-4 bg-gray-700 text-white outline-none focus:ring-2 focus:ring-blue-500"
      />

      <label className="block mb-2 text-gray-300 font-semibold">Room Code (optional)</label>
      <input
        type="text"
        value={roomCode}
        onChange={(e) => setRoomCode(e.target.value)}
        placeholder="Enter or create a room"
        className="w-full px-4 py-2 rounded-md mb-6 bg-gray-700 text-white outline-none focus:ring-2 focus:ring-purple-500"
      />

      <div className="flex justify-center space-x-4">
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-md font-semibold"
        >
          Join Game
        </button>
        <button
          type="button"
          onClick={() => {
            alert("Room created successfully!");
          }}
          className="bg-purple-600 hover:bg-purple-700 px-5 py-2 rounded-md font-semibold"
        >
          Create Room
        </button>
      </div>
    </form>
  );
}
