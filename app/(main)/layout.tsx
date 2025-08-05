"use client";
import { disconnectSocket, getSocket } from "@/utils/socket";
import SideBar from "./_components/SideBar";
import { useEffect } from "react";
import { usemainScreenStore } from "@/store/main";
import { useShallow } from "zustand/react/shallow";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { isAuthenticated, currentUser, toggleOnlineStatus, setOnlineUsers } =
    usemainScreenStore(
      useShallow((state) => ({
        isAuthenticated: state.isAuthenticated,
        currentUser: state.currentUser,
        toggleOnlineStatus: state.toggleOnlineStatus,
        setOnlineUsers: state.setOnlineUsers,
      }))
    );

  const currentUserId = currentUser?._id;

  // console.log(isAuthenticated, currentUserId);

  useEffect(() => {
    if (isAuthenticated && currentUserId) {
      const socket = getSocket();

      socket.emit("go-online", currentUserId);

      socket.on("online-users-list", (onlineUserIds: string[]) => {
        // console.log("Initial online users received:", onlineUserIds);
        setOnlineUsers(onlineUserIds);
      });

      socket.on(
        "user-status-change",
        (data: { userId: string; isOnline: boolean }) => {
          // console.log(`User ${data.userId} is now ${data.isOnline ? "online" : "offline"}`);
          toggleOnlineStatus(data.userId, data.isOnline);
        }
      );

      return () => {
        socket.off("user-status-change");
        socket.off("online-users-list");
        disconnectSocket();
      };
    }
  }, [isAuthenticated, currentUserId, toggleOnlineStatus, setOnlineUsers]);

  return (
    <div className="flex min-h-screen">
      <div className="border-r-2 w-[300px]">
        <SideBar />
      </div>
      <div className="w-full "> {children}</div>
    </div>
  );
}
