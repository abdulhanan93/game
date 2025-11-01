import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="text-center mt-16">
      <Image src="/logo32.jpeg" alt="Logo" width={300} height={300} className="mx-auto mb-6" />
      <h1 className="text-5xl font-bold mb-4 text-blue-400">Welcome to Orb Battle ⚔️</h1>
      <p className="text-black-300 leading-relaxed max-w-2xl mx-auto mb-8">
        Orb Battle is not just another multiplayer game—it’s a digital battlefield where energy meets motion. 
        Each orb represents a player with unique style, agility, and power. You can roam, dodge, and conquer territories 
        in real-time, competing with others around the globe. With each move, your orb leaves behind trails of light, 
        making the arena glow with chaos and beauty. Whether you’re here for fun or glory, the battle begins with a single click. 
        Prepare to light up the arena and show the world your skills.
      </p>
      <div className="space-x-4">
        <Link href="/lobby" className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold">Enter Lobby</Link>
        <Link href="/about" className="bg-blue-700 hover:bg-blue-800 px-6 py-3 rounded-lg font-semibold">Learn More</Link>
      </div>
    </div>
  );
}
