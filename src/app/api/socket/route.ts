import { NextRequest } from "next/server";
import { Server as SocketIOServer } from "socket.io";
import { Server as HttpServer } from "http";

let io: SocketIOServer | null = null;

// API Route for WebSocket Connection
export const GET = async (req: NextRequest) => {
  // If server already running, skip re-initialization
  if (!io) {
    const httpServer = new HttpServer();
    io = new SocketIOServer(httpServer, {
      cors: { origin: "*" },
    });

    io.on("connection", (socket) => {
      console.log("🟢 Player connected:", socket.id);

      // Send join message to all players
      socket.broadcast.emit("playerJoined", { id: socket.id });

      // Listen for player movement
      socket.on("playerMove", (data) => {
        // Broadcast updated position to others
        socket.broadcast.emit("updatePlayer", { id: socket.id, ...data });
      });

      // Handle disconnect
      socket.on("disconnect", () => {
        console.log("🔴 Player disconnected:", socket.id);
        socket.broadcast.emit("playerLeft", { id: socket.id });
      });
    });

    console.log("⚡ Socket.IO server started!");
  }

  return new Response("Socket server running.", { status: 200 });
};
