export default function Footer() {
  return (
    <footer className="bg-white-900 border-t border-white-800 text-center py-6 mt-12">
      <p className="text-black-400 text-sm">
        © {new Date().getFullYear()} Orb Battle. All rights reserved.  
        Created with ❤️ using <span className="text-blue-400">Next.js 15</span> & <span className="text-cyan-400">Tailwind CSS</span>.
      </p>
      <p className="text-gray-800 text-xs mt-2">
        This game is a demo of real-time multiplayer web experiences powered by Socket.io.
      </p>
    </footer>
  );
}
