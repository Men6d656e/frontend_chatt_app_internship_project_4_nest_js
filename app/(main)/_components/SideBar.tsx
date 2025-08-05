"use client";

import { disconnectSocket } from "@/utils/socket";
import { Button } from "@/components/ui/button";
import { API_BASE_URL } from "@/constant/api";
import { MainScreen, usemainScreenStore } from "@/store/main";
import { Loader } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

export interface UserType {
  username: string;
  _id: string;
  createdAt: Date;
  updatedAt: Date;
  email: string;
  password: string;
}

function SideBar() {
  const [allusers, setAllusers] = useState<UserType[] | null>(null);
  const [onlineUsers, setonlineUsers] = useState<string[]>([]);
  const clearAuthentication = usemainScreenStore(
    (state: MainScreen) => state.clearAuthentication
  );
  const clearOnlineUsers = usemainScreenStore(
    (state: MainScreen) => state.clearOnlineUsers
  );

  const onlineURS = usemainScreenStore((state) => state.onlineUsers);
  // console.log(onlineUsers);

  const currentUser = usemainScreenStore((state) => state.currentUser);
  const setCurrentUser = usemainScreenStore((state) => state.setCurrentUser);

  const router = useRouter();

  useEffect(() => {
    setonlineUsers(onlineURS);
  }, [onlineURS]);

  useEffect(() => {
    const getUsersAndLogedUser = async () => {
      const res = await fetch(`${API_BASE_URL}/api/main/sidebar`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
      });
      const response = await res.json();
      // console.log(response);
      if (response.success) {
        setAllusers(response.allusers);
        setCurrentUser(response.user);
      }
    };
    getUsersAndLogedUser();
  }, []);

  // logout function
  const logout = async () => {
    const res = await fetch(`${API_BASE_URL}/api/user/logout`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    });
    const response = await res.json();
    // console.log(response);
    if (response.success) {
      toast.success(response.message);
      clearAuthentication();
      clearOnlineUsers();
      disconnectSocket();
      router.push("/login");
    } else {
      toast.error(response.message);
    }
  };
  return (
    <div className="flex flex-col h-full relative">
      {/* logo */}
      <div
        className="bg-green-200 py-5 flex justify-center items-center font-black cursor-pointer"
        onClick={() => router.push("/main")}
      >
        CHATT
      </div>
      {/* you */}
      <div className="flex px-2 py-5 border-b items-center">
        <div className="mr-2 rounded-full bg-green-300 border border-green-700 h-8 w-8 flex justify-center items-center text-center  uppercase font-bold ">
          <span>{currentUser && currentUser.username.charAt(0)}</span>
        </div>
        <div className="capitalize font-semibold">
          {currentUser && currentUser.username} (You)
          <span className="text-sm font-light lowercase absolute right-5 bg-green-200 rounded-md px-2 py-1 ">
            {currentUser &&
            currentUser._id &&
            onlineUsers.includes(currentUser._id)
              ? "online"
              : "offline"}
          </span>
        </div>
      </div>
      {/* all users */}
      {allusers && allusers.length > 0 ? (
        <>
          {allusers.map((user, idx) => {
            const isOnline = onlineUsers.includes(user._id);
            return (
              <div
                className=" border-b-2 py-5 px-2 flex items-center cursor-pointer relative"
                key={idx}
                onClick={() => router.push(`/${user._id}`)}
              >
                <div className="mr-2 rounded-full bg-green-200 border border-green-800 h-8 w-8 flex justify-center items-center text-center  uppercase font-bold relative">
                  <span>{user.username.charAt(0)}</span>
                </div>
                <span className="text-sm font-light lowercase absolute right-5 px-2 py-1 bg-green-200 rounded-sm ">
                  {isOnline ? "online" : "offline"}
                </span>
                {isOnline ? (
                  <div className="absolute top-5 left-8 w-3 h-3 bg-blue-500 rounded-full border "></div>
                ) : (
                  ""
                )}
                <div className="capitalize font-semibold">{user?.username}</div>
              </div>
            );
          })}
        </>
      ) : (
        <>
          <div className="flex justify-center items-center h-full">
            <Loader className="animate-spin" />
          </div>
        </>
      )}
      <div className="p-5 w-full flex border-t-2 mt-auto">
        <Button
          className="w-full bg-green-500 font-black hover:bg-green-900"
          onClick={logout}
        >
          logout
        </Button>
      </div>
    </div>
  );
}

export default SideBar;
