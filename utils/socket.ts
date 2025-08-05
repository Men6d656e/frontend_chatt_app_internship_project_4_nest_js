import { io, Socket } from "socket.io-client";

let socket: Socket | null = null;

export const getSocket = (): Socket => {
  if (!socket) {
    const BACKEND_URL =
      process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:1234";
    socket = io(BACKEND_URL, {
      withCredentials: true,
    });

    socket.on("connect", () => {
      // console.log("Connected to socket.IO backend from frontend", socket?.id);
    });

    socket.on("disconnect", (reason) => {
      // console.log("Disconnected from socket.IO backend from frontend", reason);
    });

    socket.on('connect_error', (error) => {
      // console.log('Socket.IO connection error:', error.message);
    });
  }
  return socket;
};

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};
