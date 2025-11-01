import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="text-center mt-12">
      <Image src="/ggg.jpg" alt="About" width={600} height={300} className="mx-auto rounded-lg mb-6" />
      <h2 className="text-3xl font-bold text-green-400 mb-4">About Orb Battle</h2>
      <p className="text-gray-800 max-w-2xl mx-auto mb-8 leading-relaxed">
        Orb Battle is a multiplayer web experience designed to demonstrate the power of real-time connectivity in modern web apps. 
        Built on Next.js 15, it uses WebSockets to sync players across browsers instantly. Each orb represents a player’s energy, 
        moving in harmony or chaos depending on your strategy. The beauty of the game lies in its simplicity — no guns, no 
        explosions, just pure light and movement. Every player brings a unique color, adding to the ever-changing glow of the arena. 
        It’s not just a game — it’s a living light show powered by human interaction.
      </p>
      <Link href="/" className="bg-gray-300 hover:bg-gray-300px-6 py-3 rounded-lg font-semibold">Back Home</Link>
    </div>
  );
}
