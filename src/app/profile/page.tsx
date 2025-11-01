import Image from "next/image";
import Link from "next/link";

export default function ProfilePage() {
  return (
    <div className="text-center mt-12">
      <Image src="/profile.jpg" alt="Profile" width={200} height={200} className="mx-auto rounded-full mb-4" />
      <h2 className="text-3xl font-bold text-yellow-400 mb-4">Player Profile</h2>
      <p className="text-gray-800 max-w-2xl mx-auto mb-8 leading-relaxed">
        Every player in Orb Battle leaves a legacy of light. Your profile captures your journey — how many battles you fought, 
        how many arenas you conquered, and how many glowing trails you’ve left behind. Stats here represent more than numbers; 
        they are memories of your encounters and victories. Customize your orb color, nickname, and identity to make your presence 
        unique in every match. Whether you play for fun or competition, this is your digital identity in the world of glowing chaos.
      </p>
      <div className="space-x-4">
        <Link href="/game" className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold">Rejoin Game</Link>
        <Link href="/" className="bg-blue-700 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold">Return Home</Link>
      </div>
    </div>
  );
}
