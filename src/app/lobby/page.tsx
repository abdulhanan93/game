"use client";
import Image from "next/image";
import Link from "next/link";
import RoomForm from "@/components/roomform";

export default function LobbyPage() {
  return (
    <div className="text-center mt-12">
      <Image src="/lobby.jpg" alt="Lobby" width={600} height={350} className="mx-auto rounded-lg mb-6" />
      <h2 className="text-3xl font-bold text-purple-400 mb-4">Join or Create a Battle Room</h2>
      <p className="text-gray-800 max-w-2xl mx-auto mb-8 leading-relaxed">
        The lobby is your first step into the chaos. Here, you can join existing rooms where other players are already battling 
        for dominance, or create your own private arena for friends. Each room can hold multiple orbs, each representing 
        a live player in real-time. Whether you want to practice alone or challenge others, the lobby connects everyone seamlessly. 
        Simply enter your name, choose a room, and step into the light. Your orb awaits its destiny in the arena.
      </p>
      <RoomForm />
      <div className="mt-6">
        <Link href="/" className="bg-white-700 hover:bg-white-800 px-6 py-3 rounded-lg font-semibold">Back to Home</Link>
      </div>
    </div>
  );
}
